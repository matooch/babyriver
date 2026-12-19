import { equipPatrol } from './pursuit.js'
import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { sites, roads, routesTo, distance } from './roads.js'

const paint = [0xe57042, 0x68bbbd, 0xffbb33, 0x7584cc, 0xf4ebda]
const loader = new GLTFLoader()
const choose = (items) => items[Math.floor(Math.random() * items.length)]

// The signed offset fades at junctions where a single driver holds the crossing.
export function lane(exit, s) {
  const pts = exit.points,
    length = exit.road.length
  const t = Math.min(1, Math.max(0, s / length)) * (pts.length - 1)
  const i = Math.min(pts.length - 2, Math.floor(t))
  const a = pts[i],
    b = pts[i + 1],
    p = a.clone().lerp(b, t - i)
  const shift = (Math.min(1, s / 24, (length - s) / 24) * exit.road.width * 0.43) / a.distanceTo(b)
  p.x -= (b.z - a.z) * shift
  p.z += (b.x - a.x) * shift
  return p
}

export class Traffic {
  constructor(scene) {
    this.scene = scene
    this.cars = []
    this.locks = new Map()
  }
  async load() {
    this.models = await Promise.all(
      ['Pickup', 'PassengerCar'].map(async (name) => {
        const model = (await loader.loadAsync('assets/models/' + name + '.glb')).scene
        model.rotation.y = -Math.PI / 2
        model.scale.setScalar(8)
        return model
      })
    )
  }
  reset() {
    this.locks.clear()
    for (const c of this.cars) {
      c.group.traverse((o) => {
        if (o.isMesh) o.material.dispose()
      })
      this.scene.remove(c.group)
    }
    this.cars = []
  }
  populate(count, player) {
    while (this.cars.length < count) {
      const id = this.cars.length
      const group = new T.Group(),
        model = this.models[id % 2].clone()
      const patrol = [1, 7, 13].includes(id)
      model.traverse((o) => {
        if (!o.isMesh) return
        o.castShadow = true
        o.material = new T.MeshStandardMaterial({
          color:
            {
              White: patrol ? 0x15243c : paint[id % 5],
              Grey: 0xbbbaba,
              Orange: 0x493648,
              Black: 0x232433,
            }[o.material.name] ?? 0xf6e5cb,
        })
      })
      group.add(model)
      const c = { id, group, model, cruise: 18 + ((id * 7) % 16) }
      if (patrol) equipPatrol(c)
      this.scene.add(group)
      this.spawn(c, player)
      this.cars.push(c)
    }
  }
  spawn(c, player, nearby = false) {
    const choices = roads
      .flatMap((r) =>
        [0.32, 0.68].map((f) => {
          const exit = sites[f < 0.5 ? r.a : r.b].exits.find((e) => e.road === r)
          const s = r.length * f,
            p = lane(exit, s)
          return { exit, s, p }
        })
      )
      .filter(
        ({ p }) =>
          distance(p, player) > 70 &&
          this.cars.every((o) => o === c || distance(o.group.position, p) > 30)
      )
    if (!choices.length) {
      c.tow = 1
      c.group.visible = false
      return
    }
    const { exit, s, p } = nearby
      ? choices.sort((a, b) => distance(a.p, player) - distance(b.p, player))[0]
      : choose(choices)
    Object.assign(c, {
      exit,
      s,
      from: exit.road.a === exit.to ? exit.road.b : exit.road.a,
      speed: 14,
      goal: exit.to,
      hp: 60,
      tow: 0,
      stun: 0,
      wait: 0,
    })
    c.group.position.copy(p)
    c.group.visible = true
    c.model.rotation.z = 0
    c.model.scale.y = 8
  }
  depart(c) {
    const id = c.exit.to
    if (c.goal === id) c.goal = choose(sites.filter((site) => site.id !== id && site.id !== c.from)).id
    const delays = new Map()
    for (const o of this.cars) {
      if (!o.exit || o === c) continue
      const r = o.exit.road
      delays.set(r, (delays.get(r) || 0) + (o.tow ? 450 : 35))
    }
    const { next } = routesTo(c.goal, (r) => delays.get(r) || 0)
    c.from = id
    c.exit = next[id]
    c.s = 0
  }
  update(dt, truck, impact) {
    const player = truck.getPosition()
    for (const c of this.cars) {
      if (c.patrol)
        c.lamps.forEach((lamp, i) => {
          const lit = c.chasing && Math.floor(performance.now() / 210) % 2 === i
          lamp.material.emissive.setHex(lit ? (i ? 0x227aff : 0xff2244) : 0)
          lamp.material.emissiveIntensity = lit ? 4 : 0
        })
      if (c.chasing) continue
      if (c.tow > 0) {
        c.tow -= dt
        if (c.tow <= 0) this.spawn(c, player)
        continue
      }
      const p = c.group.position,
        gap = c.exit.road.length - c.s,
        junction = c.exit.to
      const dir = lane(c.exit, Math.min(c.s + 6, c.exit.road.length))
        .sub(p)
        .normalize()
      let target = Math.min(c.cruise, c.exit.road.width * 1.6) * (c.hp < 40 ? 0.65 : 1)
      if (gap < 36) {
        const owner = this.locks.get(junction)
        if (!owner) this.locks.set(junction, c)
        else if (owner !== c) target = Math.min(target, Math.max(0, (gap - 19) * 2))
        target = Math.min(target, 15)
      }
      // Slow behind the truck or a queue. Only the leading car proceeds.
      for (const other of [truck, ...this.cars]) {
        if (other === c || other.tow) continue
        const q = other === truck ? player : other.group.position
        const x = q.x - p.x,
          z = q.z - p.z,
          ahead = x * dir.x + z * dir.z
        if (ahead > 0 && ahead < 40 && Math.abs(x * dir.z - z * dir.x) < 7)
          target = Math.min(target, Math.max(0, (ahead - 15) * 1.6))
      }
      c.stun = Math.max(0, c.stun - dt)
      if (distance(player, p) < 9 && !c.stun && truck.canMove) {
        const v = truck.getVelocity() * 60,
          yaw = truck.getRotation()
        const force = Math.hypot(
          -Math.sin(yaw) * v - dir.x * c.speed,
          -Math.cos(yaw) * v - dir.z * c.speed
        )
        if (force > 6) {
          c.hp = Math.max(0, c.hp - Math.round(force * 1.35))
          c.stun = 1.2
          c.speed = 0
          c.model.scale.y = 5 + (3 * c.hp) / 60
          c.model.rotation.z = c.hp ? -0.09 : -0.48
          truck.handleCollision(force / 60)
          if (!c.hp) {
            c.tow = 7
            for (const [key, owner] of this.locks) if (owner === c) this.locks.delete(key)
          }
          impact(p, c.hp, c.patrol, Math.abs(v))
          continue
        }
      }
      if (c.stun) continue
      c.speed += T.MathUtils.clamp(target - c.speed, -55 * dt, 12 * dt)
      c.wait = c.speed < 1 ? c.wait + dt : 0
      if (c.wait > 9) {
        for (const [key, owner] of this.locks) if (owner === c) this.locks.delete(key)
        this.spawn(c, player)
        continue
      }
      c.s += c.speed * dt
      if (c.s >= c.exit.road.length) this.depart(c)
      if (c.s > 18 && this.locks.get(c.from) === c) this.locks.delete(c.from)
      const next = lane(c.exit, c.s)
      if (next.distanceToSquared(p) > 0.00001) {
        const angle = Math.atan2(next.x - p.x, next.z - p.z)
        const diff = angle - c.group.rotation.y
        c.group.rotation.y += Math.atan2(Math.sin(diff), Math.cos(diff)) * Math.min(1, dt * 12)
      }
      p.copy(next)
    }
  }
}
