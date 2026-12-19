import { CatmullRomCurve3, Vector3, QuadraticBezierCurve3 } from 'three'

// Junction IDs are shared by dispatch, traffic and navigation.
export const sites = [
  ['Orchard', 80, 105],
  ['Observatory', 290, 65],
  ['Shipyard', 620, 105],
  ['Beacon', 850, 60],
  ['Old Town', 120, 335],
  ['Market', 250, 300],
  ['Foundry', 585, 350],
  ['Circuit', 855, 315],
  ['Gardens', 65, 560],
  ['Depot', 250, 560],
  ['Exchange', 645, 550],
  ['Marina', 825, 615],
  ['Fairground', 125, 810],
  ['West Pier', 340, 790],
  ['East Pier', 570, 820],
  ['Airfield', 860, 840],
].map(([name, x, z], id) => ({ name, id, p: new Vector3(x, 0, z), exits: [] }))
export const roads = []
function link(a, b, width, ...bends) {
  const curve = new CatmullRomCurve3([
    sites[a].p,
    ...bends.map(([x, z]) => new Vector3(x, 0, z)),
    sites[b].p,
  ])
  const length = curve.getLength()
  const points = curve.getSpacedPoints(Math.ceil(length / 4))
  const road = { a, b, width, length, points, id: roads.length }
  roads.push(road)
  sites[a].exits.push({ to: b, road, points })
  sites[b].exits.push({ to: a, road, points: [...points].reverse() })
}
link(0, 1, 18, [155, 35])
link(1, 2, 21, [395, 125], [520, 125])
link(2, 3, 17, [755, 45])
link(4, 5, 21)
link(5, 6, 16, [421, 325], [505, 325])
link(6, 7, 21, [700, 280])
link(8, 9, 18)
link(9, 10, 22, [400, 540], [520, 540])
link(10, 11, 18)
link(12, 13, 19, [230, 855])
link(14, 15, 21)
link(0, 4, 19, [50, 210])
link(4, 8, 16, [55, 430])
link(8, 12, 22, [30, 700])
link(1, 5, 20, [296, 185])
link(5, 9, 21)
link(9, 13, 17, [310, 655])
link(2, 6, 16, [560, 225])
link(6, 10, 19)
link(10, 14, 20, [565, 700])
link(3, 7, 21, [915, 180])
link(7, 11, 17, [905, 445])
link(11, 15, 19, [900, 740])
link(4, 1, 15)
link(8, 5, 15, [125, 425])
link(12, 9, 15)
link(6, 11, 15)
link(10, 15, 16)

// Blend both approaches to a bend into one continuous arc. Preserve the same
// sample references in both directions for routing and lane following.
for (const site of sites) {
  if (site.exits.length !== 2) continue
  const [a, b] = site.exits
  const n = 12
  const arc = new QuadraticBezierCurve3(a.points[n], site.p.clone(), b.points[n])
  for (let i = 0; i < n; i++) {
    a.points[i].copy(arc.getPoint(0.5 - i / (2 * n)))
    b.points[i].copy(arc.getPoint(0.5 + i / (2 * n)))
  }
  site.p.copy(a.points[0])
}
for (const road of roads) {
  road.length = road.points.reduce((sum, p, i, pts) => (i ? sum + p.distanceTo(pts[i - 1]) : 0), 0)
}

export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export function nearest(p) {
  let best = Infinity,
    road,
    index
  for (const r of roads)
    for (let i = 0; i < r.points.length; i++) {
      const q = r.points[i],
        d = (q.x - p.x) ** 2 + (q.z - p.z) ** 2
      if (d < best) {
        best = d
        road = r
        index = i
      }
    }
  return { road, index, d: Math.sqrt(best) }
}

// Reverse Dijkstra. Optional per-street delays let drivers avoid congested links.
export function routesTo(goal, delay = () => 0) {
  const costs = sites.map(() => Infinity),
    next = [],
    open = new Set(sites.map((s) => s.id))
  costs[goal] = 0
  while (open.size) {
    const id = [...open].reduce((a, b) => (costs[a] < costs[b] ? a : b))
    open.delete(id)
    for (const { to, road } of sites[id].exits) {
      const cost = costs[id] + road.length + delay(road)
      if (cost < costs[to]) {
        costs[to] = cost
        next[to] = sites[to].exits.find((e) => e.to === id)
      }
    }
  }
  return { costs, next }
}

export function navigate(pos, goal) {
  const { road: r, index: i } = nearest(pos)
  const { costs, next } = routesTo(goal)
  const offset = (i * r.length) / (r.points.length - 1)
  const reverse = costs[r.a] + offset < costs[r.b] + r.length - offset
  let id = reverse ? r.a : r.b
  const path = reverse ? r.points.slice(0, i + 1).reverse() : r.points.slice(i)
  while (id !== goal) {
    const exit = next[id]
    path.push(...exit.points.slice(1))
    id = exit.to
  }
  return path
}

const length = (path) => path.reduce((sum, p, i) => (i ? sum + distance(path[i - 1], p) : 0), 0)

export function route(pos, job, supplies, service) {
  if (service) {
    let best
    for (const item of supplies.items) {
      if (item.time > 0 || item.repair !== (service === 'repair')) continue
      const r = item.road,
        mid = Math.floor(r.points.length / 2)
      for (const end of [r.a, r.b]) {
        const path = navigate(pos, end)
        const half = end === r.a ? r.points.slice(0, mid + 1) : r.points.slice(mid).reverse()
        // If already on this street, trim the trip back to its endpoint.
        const join = half.findLastIndex((p) => path.includes(p))
        const result =
          join >= 0
            ? path.slice(0, path.indexOf(half[join])).concat(half.slice(join))
            : path.concat(half)
        const meters = length(result)
        if (!best || meters < best.meters) best = { path: result, meters, item }
      }
    }
    if (best) return best
  }
  const path = navigate(pos, job.goal)
  return { path, meters: length(path) }
}
