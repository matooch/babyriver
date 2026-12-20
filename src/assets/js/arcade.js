import * as T from 'three'
import { roads, distance } from './roads.js'
import { terrain } from './terrain.js'
import { box, ring } from './pickup.js'

const colors = { coin: 0xffc626, boost: 0xff673a, shield: 0x41ecff, magnet: 0xdc6bff }
export class Arcade {
  constructor(scene) {
    this.items = []
    const coin = new T.CylinderGeometry(2.4, 2.4, 0.85, 12).rotateX(Math.PI / 2)
    const gold = new T.MeshStandardMaterial({ color: 0xffc029, emissive: 0x9e4b00, flatShading: true })
    for (const road of roads) {
      const type = ['magnet', 'shield', 'boost', 'boost'][road.id % 4]
      const pack = new T.Group(),
        icon = new T.Group()
      ring(pack, colors[type], 7)
      const block = (x, y, w, h, angle = 0, color = colors[type]) => {
        const part = box(icon, color, x, y, 0, w, h, 1.8)
        part.rotation.z = angle
        part.material.emissive.setHex(color).multiplyScalar(0.45)
      }
      if (type === 'boost') {
        for (const y of [-1.6, 1.6])
          for (const side of [-1, 1]) block(side * 1.6, y, 4.6, 1.7, -side * 0.56)
      } else if (type === 'magnet') {
        block(0, -2.5, 6.6, 2)
        for (const s of [-1, 1]) {
          block(s * 2.35, 0.2, 2, 4.8)
          block(s * 2.35, 3, 2, 1.3, 0, 0xffffff)
        }
      } else {
        const shield = new T.Mesh(
          new T.IcosahedronGeometry(3.9),
          new T.MeshStandardMaterial({ color: colors[type], emissive: 0x105799, flatShading: true })
        )
        icon.add(shield)
      }
      pack.position.copy(road.points[Math.floor(road.points.length * 0.24)])
      pack.add(icon)
      scene.add(pack)
      this.items.push({ type, group: pack, icon })
      for (let j = 0; j < 4; j++) {
        const i = Math.floor(road.points.length * 0.76) + (j - 1) * 3
        const p = road.points[i],
          dir = road.points[i + 1].clone().sub(p).normalize()
        const g = new T.Group(),
          token = new T.Mesh(coin, gold)
        const stamp = box(token, 0xfff3a5, 0, 0, 0, 0.8, 2.9, 1)
        stamp.material.emissive.setHex(0xffbb33)
        g.add(token)
        g.position.set(p.x - dir.z * 4, 0, p.z + dir.x * 4)
        scene.add(g)
        this.items.push({ group: g, icon: token, type: 'coin', origin: g.position.clone() })
      }
    }
    // Reuse the road coin geometry and materials for the temporary pickups.
    const token = this.items.find((item) => item.type === 'coin').icon
    this.drops = Array.from({ length: 20 }, () => {
      const mesh = token.clone()
      scene.add(mesh)
      return { mesh, velocity: new T.Vector3() }
    })
    this.reset()
  }
  get speedBonus() {
    return Math.min(this.coins, 20) * 2
  }
  reset() {
    this.coins = 0
    this.collected = 0
    this.cursor = 0
    for (const drop of this.drops) drop.mesh.visible = false
    for (const item of this.items) {
      item.time = 0
      item.group.visible = true
      if (item.origin) item.group.position.copy(item.origin)
    }
  }
  spill(truck) {
    if (truck.shield || !this.coins) return 0
    const lost = this.coins
    this.coins = 0
    const count = Math.min(lost, this.drops.length)
    for (let i = 0; i < count; i++) {
      const drop = this.drops[this.cursor++ % this.drops.length]
      const angle = truck.getRotation() + (2 * Math.PI * i) / count
      const speed = 26 + (i % 3) * 7
      drop.velocity.set(-Math.sin(angle) * speed, 18 + (i % 2) * 5, -Math.cos(angle) * speed)
      drop.mesh.position.copy(truck.group.position)
      drop.mesh.position.y = 4
      drop.mesh.visible = true
      drop.age = 0
    }
    return lost
  }
  updateDrops(dt, truck, collect) {
    const p = truck.group.position
    for (const drop of this.drops) {
      const { mesh, velocity } = drop
      if (!mesh.visible) continue
      drop.age += dt
      if (drop.age >= 6) {
        mesh.visible = false
        continue
      }
      mesh.rotation.y += dt * 6
      const q = mesh.position
      velocity.y -= dt * 55
      q.addScaledVector(velocity, dt)
      const ground = terrain(q)
      if (ground === 'building' || ground === 'water') {
        q.addScaledVector(velocity, -dt)
        velocity.x *= -1
        velocity.z *= -1
      }
      velocity.x *= Math.exp(-1.6 * dt)
      velocity.z *= Math.exp(-1.6 * dt)
      if (q.y < 3) {
        q.y = 3
        velocity.y *= -0.45
      }
      if (drop.age < 0.7) continue
      if (truck.magnet && distance(q, p) < 62) q.lerp(p, Math.min(1, dt * 9))
      if (distance(q, p) > 9) continue
      mesh.visible = false
      this.coins++
      collect(q, '', 0, colors.coin)
    }
  }
  update(dt, truck, collect) {
    this.updateDrops(dt, truck, collect)
    const p = truck.group.position
    for (const item of this.items) {
      const { group, type, icon } = item
      if (item.time > 0) {
        item.time -= dt
        if (item.time <= 0) {
          if (item.origin) group.position.copy(item.origin)
          group.visible = true
        }
        continue
      }
      const d = distance(group.position, p)
      group.visible = d < 260
      if (!group.visible) continue
      const coin = type === 'coin'
      icon.rotation.y += dt * (coin ? 3 : 1.6)
      icon.position.y = (coin ? 3.5 : 5) + Math.sin(icon.rotation.y * 2) * 0.7
      if (coin && truck.magnet && d < 62) group.position.lerp(p, Math.min(1, dt * 9))
      if (distance(p, group.position) > (coin ? 9 : 11)) continue
      group.visible = false
      item.time = coin ? 28 : 40
      let message = ''
      if (coin) {
        this.coins++
        this.collected++
        if (this.collected % 10 === 0) {
          truck.setPowerLevel(15)
          message = '10 coins · Battery +15%'
        }
      } else {
        truck[type] = { boost: 5, shield: 8, magnet: 12 }[type]
        message = { boost: 'Turbo · Hit the gas!', shield: 'Shield online', magnet: 'Coin magnet' }[type]
      }
      collect(group.position, message, coin ? 5 : 0, colors[type])
    }
  }
}

// Reuse a single instanced mesh for overlapping impact bursts and tire trails.
export class Particles {
  constructor(scene) {
    this.mesh = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshBasicMaterial(), 320)
    this.mesh.frustumCulled = false
    scene.add(this.mesh)
    this.particles = Array.from({ length: 320 }, () => ({
      p: new T.Vector3(),
      v: new T.Vector3(),
      life: 0,
    }))
    this.matrix = new T.Matrix4()
    this.color = new T.Color()
    this.reset()
  }
  reset() {
    this.cursor = this.mesh.count = 0
    for (const o of this.particles) o.life = 0
  }
  emit(p, color, count = 24, trail = false) {
    for (let i = 0; i < count; i++) {
      const o = this.particles[this.cursor++ % this.particles.length]
      o.p.copy(p)
      o.p.y = trail ? 1 : 4
      o.v
        .set(Math.random() - 0.5, Math.random() * 0.8, Math.random() - 0.5)
        .multiplyScalar(trail ? 9 : 36)
      o.color = color
      o.life = o.duration = (0.5 + Math.random() * 0.45) * (trail ? 0.45 : 1)
      o.size = trail ? 1.6 : 0.4 + Math.random()
      o.gravity = trail ? 5 : 52
    }
  }
  update(dt, truck) {
    if ((truck.boost || truck.offroad) && Math.abs(truck.velocity) > 0.15) {
      const a = truck.getRotation()
      for (const side of [-3, 3]) {
        const p = truck.getPosition()
        p.x += Math.sin(a) * 6 + Math.cos(a) * side
        p.z += Math.cos(a) * 6 - Math.sin(a) * side
        this.emit(
          p,
          truck.boost ? (Math.random() < 0.5 ? 0xff542e : 0xffdd59) : 0xceb783,
          Math.ceil(dt * 65),
          true
        )
      }
    }
    let i = 0
    for (const o of this.particles) {
      if (o.life <= 0) continue
      o.life -= dt
      o.v.y -= o.gravity * dt
      o.p.addScaledVector(o.v, dt)
      if (o.life <= 0 || o.p.y < 0) continue
      const size = (o.size * o.life) / o.duration
      this.mesh.setMatrixAt(i, this.matrix.makeScale(size, size * 1.4, size).setPosition(o.p))
      this.mesh.setColorAt(i++, this.color.setHex(o.color))
    }
    this.mesh.count = i
    this.mesh.instanceMatrix.needsUpdate = true
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true
  }
}
