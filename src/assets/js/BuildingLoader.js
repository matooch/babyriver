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
  const disc = new THREE.CylinderGeometry(1, 1, 1, 32)
  function add(color, x, y, z, w, h, d, angle = 0, geometry = cube) {
    const key = color + geometry.uuid
    if (!batches.has(key)) batches.set(key, { geometry, color, matrices: [] })
    batches
      .get(key)
      .matrices.push(
        new THREE.Matrix4().makeRotationY(angle).scale(new THREE.Vector3(w, h, d)).setPosition(x, y, z)
      )
  }
  const asphalt = 0x465161,
    cream = 0xffedcc
  add(0x429aaa, 450, -4, 450, 2500, 2, 2500)
  for (const x of [165, 755]) add(0x98b482, x, -2, 450, 500, 3, 1060)
  for (let i = 0; i < 130; i++)
    add(0x85d5cc, 425 + ((i * 37) % 70), -2.95, ((i * 83) % 1100) - 100, 1, 0.1, 3 + (i % 11))
  for (const { points, width: w } of roads) {
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i],
        x = (a.x + b.x) / 2,
        z = (a.z + b.z) / 2
      const angle = Math.atan2(b.x - a.x, b.z - a.z)
      const span = Math.min(i, points.length - i)
      add(asphalt, x, -0.25, z, w * 2, 0.5, 7, angle)
      add(0xcbbca3, x, -0.85, z, 2 * w + 5, 1.5, 8, angle)
      if (span < 7) continue
      if (i % 4 < 2) add(cream, x, 0.04, z, 0.52, 0.06, 4, angle)
      for (const sign of [-1, 1]) {
        const side = (w - 1.6) * sign
        const sx = x + Math.cos(angle) * side,
          sz = z - Math.sin(angle) * side
        add(cream, sx, 0.04, sz, 0.38, 0.06, 4.7, angle)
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
  for (const { p } of sites) add(asphalt, p.x, -0.245, p.z, 22, 0.5, 22, 0, disc)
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
          add(0x75524b, tx, 2, tz, 1.5, 6, 1.5)
          add(i % 3 === 0 ? 0xe59148 : 0x39796b, tx, 8, tz, 5, 10 + random() * 8, 5, 0, tree)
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
  for (const { geometry, color, matrices } of batches.values()) {
    const mesh = new THREE.InstancedMesh(
      geometry,
      new THREE.MeshStandardMaterial({ color, flatShading: true }),
      matrices.length
    )
    matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix))
    mesh.receiveShadow = true
    mesh.castShadow = geometry === tree
    scene.add(mesh)
  }
}
