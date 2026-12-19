import test from 'node:test'
import assert from 'node:assert/strict'
import { Group, Vector3 } from 'three'
import { sites, navigate, distance, route, roads, routesTo } from '../src/assets/js/roads.js'
import { Traffic, lane } from '../src/assets/js/npcVehicle.js'
import { Dispatch } from '../src/assets/js/delivery.js'
import { Supplies } from '../src/assets/js/pickup.js'
import { Car } from '../src/assets/js/car.js'

class Truck extends Car {
  _buildCar() {}
}
function truck() {
  return new Truck({ setBoolean() {}, setNumber() {} })
}

test('every job and service stop has a continuous route from each street', () => {
  const supplies = new Supplies(new Group())
  for (const road of roads) {
    const p = road.points[12]
    for (const goal of sites) {
      const path = navigate(p, goal.id)
      assert.ok(distance(path.at(-1), goal.p) < 0.01)
      assert.ok(path.every((q, i) => distance(q, path[i - 1] || p) < 4.1))
    }
    for (const service of ['repair', 'charge']) {
      const plan = route(p, { goal: 0 }, supplies, service)
      assert.equal(plan.item.repair, service === 'repair')
      assert.ok(distance(plan.path.at(-1), plan.item.group.position) < 0.01)
      assert.ok(plan.path.every((q, i) => distance(q, plan.path[i - 1] || p) < 4.1))
    }
  }
})
test('congestion changes the preferred bridge and lanes stay separated', () => {
  assert.equal(routesTo(6).next[5].to, 6)
  assert.notEqual(routesTo(6, (r) => (r.a === 5 && r.b === 6 ? 1000 : 0)).next[5].to, 6)
  for (const r of roads) {
    const lanes = [r.a, r.b].map((id) =>
      lane(
        sites[id].exits.find((e) => e.road === r),
        r.length / 2
      )
    )
    assert.ok(distance(...lanes) > 12)
  }
})
test('traffic yields, takes damage, gets towed and resets', () => {
  const t = truck(),
    traffic = new Traffic(new Group())
  traffic.models = [new Group(), new Group()]
  traffic.populate(1, t.getPosition())
  const c = traffic.cars[0]
  t.group.position.copy(lane(c.exit, c.s + 17))
  traffic.update(0.1, t, () => assert.fail())
  assert.ok(c.speed < 14)
  t.group.position.copy(c.group.position)
  t.velocity = 1
  c.speed = 0
  traffic.update(0.1, t, () => {})
  assert.equal(c.hp, 0)
  assert.ok(t.health < 100)
  t.group.position.set(-500, 0, -500)
  for (let i = 0; i < 80; i++) traffic.update(0.1, t, () => {})
  assert.equal(c.hp, 60)
  traffic.reset()
  assert.equal(traffic.cars.length + traffic.locks.size, 0)
})
test('all six jobs run in sequence, survey needs a stop, speed gates demolition', () => {
  const t = truck(),
    d = new Dispatch()
  for (let i = 0; i < 30 && d.completed < 6; i++) {
    t.group.position.copy(sites[d.goal].p)
    t.velocity = d.smash ? 0 : 1
    if (d.smash || d.survey) assert.equal(d.update(0.1, t), undefined)
    t.velocity = d.survey ? 0 : 0.6
    assert.ok(d.update(2, t))
  }
  assert.equal(d.completed, 6)
  assert.equal(d.streak, 6)
  d.reset()
  assert.equal(d.completed + d.step + d.index, 0)
})
test('failed deadlines and broken glass end only that job', () => {
  for (const index of [2, 4]) {
    const d = new Dispatch(),
      t = truck()
    d.index = index
    d.begin(9)
    t.group.position.copy(sites[d.goal].p)
    d.update(0.1, t)
    t.packageHealth = 40
    assert.equal(d.update(99, t).reward, 0)
    assert.equal(d.index, index + 1)
    assert.equal(d.completed, 0)
  }
})
test('repairs restore impaired systems, pickups have cooldowns and crates break once', () => {
  const t = truck(),
    supplies = new Supplies(new Group())
  t.health = 78
  t.handleCollision(1)
  assert.ok(t.systems.some(Boolean))
  const [kit, battery] = supplies.items
  t.group.position.copy(kit.group.position)
  supplies.update(0.1, t, () => {})
  assert.equal(t.health, 100)
  assert.deepEqual(t.params, t.paramsInit)
  assert.equal(t.systems.some(Boolean), false)
  assert.equal(kit.group.visible, false)
  t.powerLevel = 30
  t.group.position.copy(battery.group.position)
  supplies.update(0.1, t, () => {})
  assert.equal(t.powerLevel, 62)
  t.group.position.copy(supplies.crates[0].group.position)
  t.velocity = 0.6
  let points = 0
  for (let i = 0; i < 2; i++) supplies.update(0.1, t, (_, text, value) => (points += value))
  assert.equal(points, 15)
  supplies.reset()
  assert.ok([...supplies.items, ...supplies.crates].every((i) => i.group.visible))
})

import { Pursuit } from '../src/assets/js/pursuit.js'
import { terrain, lots, obstructed } from '../src/assets/js/terrain.js'

test('two-way bends have a shared tangent and no turn pad', () => {
  for (const s of sites.filter((s) => s.exits.length === 2)) {
    const [a, b] = s.exits.map((exit) => exit.points[1].clone().sub(s.p).normalize())
    assert.ok(a.dot(b) < -0.97, s.name)
  }
})
test('grass slows a moving truck without damage and roads restore acceleration', () => {
  const t = truck()
  Object.assign(t, {
    carBuild: true,
    body: new Group(),
    cabin: new Group(),
    wheels: { rl: new Group(), rr: new Group() },
  })
  t.group.position.set(380, 0, 500)
  t.velocity = 1
  t.setInput({ forward: true })
  for (let i = 0; i < 60; i++) t.update(1 / 60)
  assert.ok(t.offroad && t.velocity > 0.4 && t.velocity < 0.5)
  assert.ok(t.group.position.z < 470)
  assert.equal(t.health, 100)
  t.group.position.set(250, 0, 500)
  for (let i = 0; i < 60; i++) t.update(1 / 60)
  assert.ok(!t.offroad && t.velocity > 0.7)
  assert.equal(terrain({ x: 460, z: 225 }), 'water')
  assert.equal(terrain({ x: 460, z: 540 }), 'road')
})
function scenario() {
  const traffic = new Traffic(new Group()),
    t = truck()
  traffic.models = [new Group(), new Group()]
  t.group.position.set(250, 0, 500)
  traffic.populate(2, t.group.position)
  const unit = traffic.cars[1]
  unit.group.position.set(250, 0, 420)
  const chase = new Pursuit(traffic)
  return { traffic, t, unit, chase }
}
test('cover blocks witnesses, repeated damage triggers a chase, six seconds unseen pays out', () => {
  const { t, unit, chase } = scenario()
  const p = t.group.position
  lots.push({ x: 250, z: 460 })
  try {
    assert.ok(obstructed(unit.group.position, p))
    chase.report(p, 'car')
    assert.equal(chase.level, 0)
    chase.report(p, 'car')
    assert.equal(chase.level, 1)
  } finally {
    lots.pop()
  }
  p.set(820, 0, 600)
  let points = 0
  for (let i = 0; i < 61; i++) chase.update(0.1, t, (_, value) => (points += value))
  assert.equal(points, 75)
  assert.equal(chase.level, 0)
  assert.ok(!unit.chasing)
})
test('witnessed damage triggers a ram and a stationary player gets fined', () => {
  const { t, unit, chase } = scenario()
  chase.report(t.group.position, 'tree')
  assert.ok(unit.chasing)
  let points = 0
  for (let i = 0; i < 80; i++) chase.update(0.1, t, (_, value) => (points += value))
  assert.ok(t.health < 100)
  assert.equal(points, -100)
  assert.equal(chase.level, 0)
})
test('a head-on counter hit disables a pursuing patrol and calls backup', () => {
  const { traffic, t, unit, chase } = scenario()
  traffic.populate(8, t.group.position)
  unit.group.position.copy(t.group.position)
  unit.group.position.z -= 8
  t.velocity = 1
  chase.report(t.group.position, 'car')
  chase.update(0.05, t, () => {})
  assert.equal(unit.hp, 0)
  assert.ok(unit.tow > 0 && !unit.chasing)
  assert.ok(traffic.cars[7].chasing)
})
