import { Vector3, MathUtils } from 'three'
import { distance, nearest, navigate } from './roads.js'
import { terrain, obstructed } from './terrain.js'
import { box } from './pickup.js'

export function equipPatrol(c) {
  c.patrol = true
  box(c.group, 0x151d34, 0, 5.55, 0, 4, 0.45, 1.3)
  c.lamps = [-1, 1].map((side) =>
    box(c.group, side < 0 ? 0xff2244 : 0x227aff, side, 6, 0, 1.9, 0.65, 1.2)
  )
  for (const side of [-1, 1]) box(c.group, 0xffffff, side * 2.52, 2.1, 0, 0.25, 2.4, 4.6)
}

function clearDrive(a, b) {
  if (obstructed(a, b)) return false
  if (Math.max(a.x, b.x) < 412 || Math.min(a.x, b.x) > 508) return true
  const n = Math.ceil(distance(a, b) / 5)
  for (let i = 1; i <= n; i++) if (terrain(a.clone().lerp(b, i / n)) === 'water') return false
  return true
}

// Approach via either end of the target street, including when a bridge is needed.
function intercept(p, goal) {
  if (clearDrive(p, goal)) return goal
  const { road, index } = nearest(goal)
  const paths = [road.a, road.b].map((id, i) => {
    const start = navigate(p, id)
    const end = i ? road.points.slice(index).reverse() : road.points.slice(0, index + 1)
    const join = end.findLastIndex((q) => start.includes(q))
    return join < 0
      ? start.concat(end)
      : start.slice(0, start.indexOf(end[join])).concat(end.slice(join))
  })
  const path = paths.sort((a, b) => a.length - b.length)[0]
  return (
    path
      .slice(0, 12)
      .reverse()
      .find((q) => clearDrive(p, q)) || path[0]
  )
}

export class Pursuit {
  constructor(traffic) {
    this.traffic = traffic
    this.reset()
  }
  reset() {
    this.heat = this.level = this.lost = this.pinned = this.quiet = this.grace = this.time = 0
    this.lastSeen = new Vector3()
    this.reason = ''
  }
  get units() {
    return this.traffic.cars.filter((c) => c.patrol && !c.tow)
  }
  report(p, kind) {
    if (this.grace) return
    const available = this.units
    const witness = available.find(
      (c) => distance(c.group.position, p) < 125 && !obstructed(c.group.position, p)
    )
    const seen = !!witness || kind === 'patrol'
    this.quiet = 0
    this.heat = Math.min(
      300,
      Math.max(seen ? 100 : 0, this.heat + { tree: 35, car: 55, patrol: 100 }[kind])
    )
    this.reason = seen ? 'Spotted' : kind === 'tree' ? 'Property damage' : 'Reckless driving'
    this.level = Math.floor(this.heat / 100)
    if (!this.level) return
    this.lost = 0
    this.lastSeen.copy(p)
    const sorted = available.sort(
      (a, b) => distance(a.group.position, p) - distance(b.group.position, p)
    )
    for (const c of sorted) {
      if (available.filter((o) => o.chasing).length >= this.level) break
      if (c.chasing) continue
      // Send distant backup from a nearby street outside the immediate play area.
      if (distance(c.group.position, p) > 150) this.traffic.spawn(c, p, true)
      if (c.tow) continue
      this.join(c)
    }
  }
  join(c) {
    for (const [id, owner] of this.traffic.locks) if (owner === c) this.traffic.locks.delete(id)
    Object.assign(c, { chasing: true, plan: 0, ramCooldown: 0, boost: 0, pass: null, wait: 0 })
  }
  finish(p) {
    for (const c of this.units)
      if (c.chasing) {
        c.chasing = false
        this.traffic.spawn(c, p)
      }
    this.reset()
    this.grace = 4
  }
  update(dt, truck, notify) {
    this.time += dt
    this.grace = Math.max(0, this.grace - dt)
    this.quiet += dt
    if (!this.level) {
      if (this.quiet > 7) this.heat = Math.max(0, this.heat - 6 * dt)
      return
    }
    const p = truck.getPosition(),
      units = this.units
    // Dispatch level sets the minimum, not a cap on eyewitnesses.
    let seen = false
    for (const unit of units) {
      if (distance(unit.group.position, p) >= 135 || obstructed(unit.group.position, p)) continue
      seen = true
      if (!unit.chasing) {
        this.join(unit)
        notify('Another patrol joined!', 0)
      }
    }
    this.lost = seen ? 0 : this.lost + dt
    if (seen) this.lastSeen.copy(p)
    if (this.lost >= 6) {
      const bonus = this.level * 75
      this.finish(p)
      notify('Escaped  +' + bonus, bonus)
      return
    }
    let close = false
    for (const c of units) {
      if (!c.chasing) continue
      const pos = c.group.position,
        gap = distance(pos, p)
      if (gap < 16) close = true
      c.stun = Math.max(0, c.stun - dt)
      c.ramCooldown = Math.max(0, c.ramCooldown - dt)
      if (c.stun) continue
      if (
        gap < 10 &&
        !c.ramCooldown &&
        truck.canMove &&
        (c.speed > 10 || Math.abs(truck.velocity) > 0.25)
      ) {
        const incoming = truck.velocity
        truck.handleCollision(0.52 + 0.08 * this.level)
        // Keep some momentum so a rear hit doesn't trap the driver.
        truck.velocity = incoming * 0.55
        c.speed = 0
        c.stun = 1.3
        c.ramCooldown = 3
        const closing =
          (incoming *
            ((p.x - pos.x) * Math.sin(truck.getRotation()) +
              (p.z - pos.z) * Math.cos(truck.getRotation()))) /
          Math.max(1, gap)
        if (closing > 0.25) {
          c.hp = Math.max(0, c.hp - Math.round(70 * closing))
          c.model.scale.y = 5 + c.hp / 20
          if (!c.hp) {
            c.chasing = false
            c.tow = 9
            c.model.rotation.z = -0.48
          }
          this.report(p, 'patrol')
          notify(c.hp ? 'Patrol hit · Backup called' : 'Patrol disabled', 0)
        } else notify('Police ram · Move!', 0)
        continue
      }
      if (gap < 10 && c.ramCooldown) continue
      c.plan -= dt
      if (c.plan <= 0) {
        c.plan = 0.19
        const lead = seen ? Math.min(0.55, gap / 120) * truck.velocity * 60 : 0
        const aim = this.lastSeen
          .clone()
          .addScaledVector(
            new Vector3(-Math.sin(truck.getRotation()), 0, -Math.cos(truck.getRotation())),
            lead
          )
        c.aim = intercept(pos, terrain(aim) === 'road' ? aim : this.lastSeen)
        if (seen && gap > 25 && gap < 68 && !c.ramCooldown && c.boost <= -2.6) c.boost = 0.95
      }
      c.boost -= dt
      const dir = c.aim.clone().sub(pos)
      const yaw = Math.atan2(dir.x, dir.z)
      const turn = yaw - c.group.rotation.y
      c.group.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 8)
      const desired = terrain(pos) === 'grass' ? 24 : c.boost > 0 ? 75 : 46 + this.level * 3
      c.speed += MathUtils.clamp(desired - c.speed, -65 * dt, 35 * dt)
      const step = pos
        .clone()
        .addScaledVector(dir.clone().normalize(), Math.min(dir.length(), c.speed * dt))
      if (['road', 'grass'].includes(terrain(step))) pos.copy(step)
      else c.plan = 0
    }
    this.pinned = close && Math.abs(truck.velocity) < 0.11 ? this.pinned + dt : 0
    if (this.pinned >= 4) {
      this.finish(p)
      notify('Busted · 100 point fine', -100)
    }
  }
  get label() {
    if (!this.level) return this.heat ? this.reason + ' · Heat ' + Math.ceil(this.heat) + '%' : ''
    const status =
      this.pinned > 0.4
        ? 'Drive! Busted in ' + Math.ceil(4 - this.pinned)
        : this.lost
        ? 'Out of sight · ' + Math.ceil(6 - this.lost) + 's'
        : 'Break sight for 6s'
    return (
      '★'.repeat(this.level) + ' · ' + this.units.filter((c) => c.chasing).length + ' PD · ' + status
    )
  }
}
