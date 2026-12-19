import * as T from 'three'
import { roads, distance } from './roads.js'

const cube = new T.BoxGeometry()
export function box(group, color, x, y, z, w, h, d) {
  const mesh = new T.Mesh(cube, new T.MeshStandardMaterial({ color, flatShading: true }))
  mesh.position.set(x, y, z)
  mesh.scale.set(w, h, d)
  mesh.castShadow = true
  group.add(mesh)
  return mesh
}
export function ring(group, color, radius) {
  const mesh = new T.Mesh(
    new T.RingGeometry(radius - 1.1, radius, 48),
    new T.MeshBasicMaterial({ color, side: T.DoubleSide })
  )
  mesh.rotation.x = -Math.PI / 2
  mesh.position.y = 0.16
  group.add(mesh)
  return mesh
}

export function crate(scene) {
  const g = new T.Group()
  box(g, 0xd66a2c, 0, 3, 0, 6, 6, 6)
  for (const y of [1, 5]) box(g, 0xffdba0, 0, y, 0, 6.2, 0.7, 6.2)
  box(g, 0x542f34, 0, 3, 0, 6.3, 1, 6.3)
  scene.add(g)
  return g
}

export class Supplies {
  constructor(scene) {
    this.items = roads.map((r, i) => {
      const repair = i % 2 === 0
      const color = repair ? 0x2def9a : 0x50cfff
      const group = new T.Group(),
        icon = new T.Group()
      group.position.copy(r.points[Math.floor(r.points.length * 0.5)])
      ring(group, color, 8)
      box(icon, color, 0, 0, 0, 6, 6, 2)
      if (repair) {
        box(icon, 0xffffff, 0, 0, 0, 4.6, 1.4, 2.2)
        box(icon, 0xffffff, 0, 0, 0, 1.4, 4.6, 2.2)
      } else {
        box(icon, 0x263953, 0, 0, 0, 3.8, 4, 2.2)
        box(icon, color, 0, 0, 0, 2.5, 2.8, 2.4)
        box(icon, 0xffffff, 0, 3, 0, 2, 1, 1.4)
      }
      group.add(icon)
      scene.add(group)
      return { group, icon, repair, road: r, time: 0 }
    })
    this.crates = roads
      .filter((_, i) => i % 3 === 0)
      .map((r) => {
        const g = crate(scene)
        const i = Math.floor(r.points.length * 0.7)
        const p = r.points[i],
          dir = r.points[i + 1].clone().sub(p).normalize()
        g.position.set(p.x + dir.z * (r.width - 5), 0, p.z - dir.x * (r.width - 5))
        return { group: g, time: 0 }
      })
  }
  reset() {
    for (const item of [...this.items, ...this.crates]) {
      item.time = 0
      item.group.visible = true
    }
  }
  update(dt, truck, hit) {
    const pos = truck.getPosition()
    for (const item of [...this.items, ...this.crates]) {
      const { group, icon, repair } = item
      if (item.time > 0) {
        item.time -= dt
        group.visible = item.time <= 0
        continue
      }
      if (icon) {
        icon.rotation.y += dt * 1.6
        icon.position.y = 5 + Math.sin(icon.rotation.y * 2)
        if (distance(pos, group.position) > 12) continue
        if (repair ? truck.health >= 100 : truck.powerLevel > 98) continue
        const before = repair ? truck.health : truck.powerLevel
        if (repair) truck.repair(40)
        else truck.setPowerLevel(32)
        hit(
          group.position,
          (repair ? 'Repaired  +' : 'Battery  +') +
            Math.round((repair ? truck.health : truck.powerLevel) - before),
          0
        )
      } else {
        if (distance(pos, group.position) > 7 || Math.abs(truck.velocity) < 0.18) continue
        truck.velocity *= 0.84
        hit(group.position, 'Salvage  +15', 15)
      }
      item.time = icon ? 32 : 55
      group.visible = false
    }
  }
}
