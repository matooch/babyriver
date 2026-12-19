import { lots as footprints, trees } from './terrain.js'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { sites, roads, nearest } from './roads.js'

const loader = new GLTFLoader()

const colors = {
  Orange: 0xc37858,
  Grey: 0xddd9ce,
  'Grey 2': 0xb5b2a9,
}

const materialCache = {}
function getMaterial(name) {
  if (!materialCache[name]) {
    materialCache[name] = new THREE.MeshStandardMaterial({
      color: colors[name],
      metalness: 0.1,
      roughness: 0.5,
      flatShading: true,
    })
  }
  return materialCache[name]
}

const BUILDING_PATHS = [
  'assets/models/Block_01.glb',
  'assets/models/Block_02.glb',
  'assets/models/Block_03.glb',
  'assets/models/Block_04.glb',
  'assets/models/Block_05.glb',
  'assets/models/Block_06.glb',
]

/* ================= HELPERS ================= */

function loadGLB(path) {
  return new Promise((resolve, reject) => {
    loader.load(path, (gltf) => resolve(gltf.scene), undefined, reject)
  })
}

/**
 * Turns a GLB into merged geometries per material
 */
function buildPrototype(scene) {
  const byMaterial = {}

  scene.updateWorldMatrix(true, true)

  scene.traverse((child) => {
    if (!child.isMesh) return

    const name = child.material.name
    if (!colors[name]) return

    const geom = child.geometry.clone()
    geom.applyMatrix4(child.matrixWorld)

    byMaterial[name] ??= []
    byMaterial[name].push(geom)
  })

  return Object.entries(byMaterial).map(([name, geometries]) => ({
    geometry: BufferGeometryUtils.mergeGeometries(geometries, false),
    material: getMaterial(name),
  }))
}

/**
 * Creates instanced meshes from a prototype
 */
function createInstancedMeshes(proto, max, parent) {
  return proto.map((p) => {
    const mesh = new THREE.InstancedMesh(p.geometry, p.material, max)
    parent.add(mesh)
    return mesh
  })
}

// Batch the road surfaces, markings and scenery by material.
export async function LoadCity(scene) {
  const batches = new Map()
  const cube = new THREE.BoxGeometry(),
    tree = new THREE.ConeGeometry(1, 1, 7)
  footprints.length = trees.length = 0
  function add(color, x, y, z, w, h, d, angle = 0, geometry = cube) {
    const key = color + geometry.uuid
    if (!batches.has(key)) batches.set(key, { geometry, color, matrices: [] })
    const batch = batches.get(key)
    batch.matrices.push(
      new THREE.Matrix4().makeRotationY(angle).scale(new THREE.Vector3(w, h, d)).setPosition(x, y, z)
    )
    const index = batch.matrices.length - 1
    return {
      get mesh() {
        return batch.mesh
      },
      index,
      matrix: batch.matrices[index],
    }
  }
  const asphalt = 0x465161,
    cream = 0xffedcc
  add(0x429aaa, 450, -4, 450, 2500, 2, 2500)
  for (const x of [165, 755]) add(0x98b482, x, -2, 450, 500, 3, 1060)
  for (let i = 0; i < 130; i++)
    add(0x85d5cc, 425 + ((i * 37) % 70), -2.95, ((i * 83) % 1100) - 100, 1, 0.1, 3 + (i % 11))
  // Continuous strips share vertices along each edge. Clip paint where
  // another street joins, including the inside of shallow forks.
  const surfaces = new Map()
  function strip(color, a, b, left, right, y) {
    if (!surfaces.has(color)) surfaces.set(color, [])
    const vs = surfaces.get(color)
    const emit = (q, s) => vs.push(q.p.x + q.n.x * s, y, q.p.z + q.n.z * s)
    emit(a, left[0])
    emit(b, left[1])
    emit(a, right[0])
    emit(a, right[0])
    emit(b, left[1])
    emit(b, right[1])
  }
  for (const road of roads) {
    const { points, width: w } = road
    const frames = points.map((p, i) => {
      const dir = points[Math.min(points.length - 1, i + 1)]
        .clone()
        .sub(points[Math.max(0, i - 1)])
        .normalize()
      const end = i < points.length / 2 ? sites[road.a] : sites[road.b]
      const k = Math.min(i, points.length - 1 - i)
      if (k === 0 && end.exits.length === 2) {
        const opposite = end.exits.find((exit) => exit.road !== road).points[1]
        if (i === 0) dir.subVectors(points[1], opposite).normalize()
        else dir.subVectors(opposite, points[i - 1]).normalize()
      }
      const width =
        end.exits.length === 2
          ? w + (end.exits.reduce((v, e) => v + e.road.width / 2, 0) - w) * Math.max(0, 1 - k / 10)
          : w
      return {
        p,
        n: new THREE.Vector3(dir.z, 0, -dir.x),
        width,
        junction: end.exits.length > 2 && k < 7,
      }
    })
    for (let i = 1; i < points.length; i++) {
      const a = frames[i - 1],
        b = frames[i],
        x = (a.p.x + b.p.x) / 2,
        z = (a.p.z + b.p.z) / 2
      const angle = Math.atan2(b.p.x - a.p.x, b.p.z - a.p.z)
      const edge = (sign, offset) => [sign * (a.width + offset), sign * (b.width + offset)]
      strip(asphalt, a, b, edge(-1, 0), edge(1, 0), 0)
      strip(0xcbbca3, a, b, edge(-1, 2), edge(1, 2), -0.09)
      if (a.junction || b.junction) continue
      if (i % 4 < 2) strip(cream, a, b, [-0.26, -0.26], [0.26, 0.26], 0.055)
      for (const sign of [-1, 1]) {
        const side = (w - 1.6) * sign
        const sx = x + Math.cos(angle) * side,
          sz = z - Math.sin(angle) * side
        const cross = roads.some(
          (r) =>
            r !== road && r.points.some((q) => (q.x - sx) ** 2 + (q.z - sz) ** 2 < (r.width + 1) ** 2)
        )
        if (!cross || i < 7 || i > points.length - 7)
          strip(cream, a, b, edge(sign, -1.6 - 0.19 * sign), edge(sign, -1.6 + 0.19 * sign), 0.055)
        if (x > 396 && x < 525) {
          add(0xf99751, sx, 2, sz, 1, 0.9, 4.3, angle)
          if (i % 3 === 0) add(cream, sx, 1, sz, 1, 2, 1, angle)
          const accent = z < 200 ? 0xe96843 : z < 450 ? 0x25929d : 0xf8ae3f
          if (Math.abs(x - 418) < 2 || Math.abs(x - 502) < 2) {
            add(accent, sx, 10, sz, 2, 22, 2, angle)
            add(cream, sx, 21, sz, 2.1, 1, 2.1, angle)
          }
          if (x > 418 && x < 502 && i % 2 === 0) {
            const h = 5 + 14 * ((x - 460) / 42) ** 2
            add(accent, sx, h / 2, sz, 0.55, h, 0.55, angle)
            add(accent, sx, h, sz, 0.85, 0.85, 8.2, angle)
          }
        }
      }
    }
  }
  const disc = new THREE.CylinderGeometry(1, 1, 1, 48)
  for (const { p, exits } of sites)
    if (exits.length > 2) {
      const radius = Math.max(...exits.map((e) => e.road.width))
      add(asphalt, p.x, -0.245, p.z, radius, 0.5, radius, 0, disc)
    }
  for (const [color, vertices] of surfaces) {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    g.computeVertexNormals()
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide }))
    mesh.receiveShadow = true
    scene.add(mesh)
  }
  const protos = await Promise.all(BUILDING_PATHS.map(async (url) => buildPrototype(await loadGLB(url))))
  // Stable lots keep landmarks in the same place across shifts.
  let seed = 93
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const lots = protos.map(() => [])
  for (let x = -55; x < 990; x += 61)
    for (let z = -55; z < 990; z += 61) {
      if (x > 387 && x < 543) continue
      const { road, d } = nearest({ x, z })
      if (d > road.width + 34 && (x > 500 || random() > 0.32)) {
        footprints.push({ x, z })
        const type = Math.floor(random() * 6)
        lots[type].push(
          new THREE.Matrix4().makeScale(7, x > 500 ? 10 + random() * 9 : 8, 7).setPosition(x, 0, z)
        )
        add(0xdec8a8, x, -0.45, z, 55, 0.8, 55)
      } else {
        for (let i = 0; i < 6; i++) {
          const tx = x + random() * 50 - 25,
            tz = z + random() * 50 - 25
          const near = nearest({ x: tx, z: tz })
          if (near.d < near.road.width + 7) continue
          const trunk = add(0x75524b, tx, 2, tz, 1.5, 6, 1.5)
          const crown = add(
            i % 3 === 0 ? 0xe59148 : 0x39796b,
            tx,
            8,
            tz,
            5,
            10 + random() * 8,
            5,
            0,
            tree
          )
          trees.push({ x: tx, z: tz, parts: [trunk, crown] })
        }
      }
    }
  protos.forEach((proto, i) => {
    if (!lots[i].length) return
    for (const m of createInstancedMeshes(proto, lots[i].length, scene)) {
      lots[i].forEach((matrix, j) => m.setMatrixAt(j, matrix))
      m.castShadow = m.receiveShadow = true
    }
  })
  for (const batch of batches.values()) {
    const { geometry, color, matrices } = batch
    const mesh = new THREE.InstancedMesh(
      geometry,
      new THREE.MeshStandardMaterial({ color, flatShading: true }),
      matrices.length
    )
    batch.mesh = mesh
    matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix))
    mesh.receiveShadow = true
    mesh.castShadow = geometry === tree
    scene.add(mesh)
  }
}
