import { nearest } from './roads.js'

// Registered when the city is built. Keep the footprints shared with police sight lines.
export const lots = []
export const trees = []
export function obstructed(a, b) {
  const n = Math.ceil(Math.hypot(a.x - b.x, a.z - b.z) / 10)
  for (let i = 0; i <= n; i++) {
    const t = i / Math.max(1, n),
      x = a.x + (b.x - a.x) * t,
      z = a.z + (b.z - a.z) * t
    if (lots.some((q) => Math.abs(x - q.x) < 24 && Math.abs(z - q.z) < 24)) return true
  }
  return false
}
export function terrain(p) {
  const { road, d } = nearest(p)
  if (d <= road.width) return 'road'
  if (p.x < -82 || p.x > 982 || p.z < -77 || p.z > 977 || (p.x > 412 && p.x < 508)) return 'water'
  if (lots.some((q) => Math.abs(p.x - q.x) < 25 && Math.abs(p.z - q.z) < 25)) return 'building'
  return 'grass'
}

export function topple(pos) {
  const tree = trees.find((t) => !t.down && Math.hypot(t.x - pos.x, t.z - pos.z) < 5)
  if (!tree) return false
  tree.down = true
  for (const part of tree.parts) {
    part.mesh.setMatrixAt(part.index, part.matrix.clone().setPosition(tree.x, -50, tree.z))
    part.mesh.instanceMatrix.needsUpdate = true
  }
  return true
}
export function restoreTrees() {
  for (const t of trees) {
    if (!t.down) continue
    for (const part of t.parts) {
      part.mesh.setMatrixAt(part.index, part.matrix)
      part.mesh.instanceMatrix.needsUpdate = true
    }
    t.down = false
  }
}
