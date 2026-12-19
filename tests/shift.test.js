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
