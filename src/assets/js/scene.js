import * as T from 'three'
export const scene = new T.Scene()
export const light = new T.DirectionalLight(0xffe6c9, 2.4)
const canvas = document.getElementById('gameCanvas')
export const renderer = new T.WebGLRenderer({ canvas, antialias: true })
export const camera = new T.PerspectiveCamera(42, 2, 0.5, 850)
export function sceneInit() {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65))
  renderer.shadowMap.enabled = !matchMedia('(pointer:coarse)').matches
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.toneMapping = T.ACESFilmicToneMapping
  const bg = new T.TextureLoader().load('assets/images/skybox-2.jpg')
  bg.colorSpace = T.SRGBColorSpace
  bg.mapping = T.EquirectangularReflectionMapping
  scene.background = bg
  scene.fog = new T.Fog(0xffd5ae, 170, 490)
  scene.add(new T.HemisphereLight(0xfff4e3, 0xe2c5bc, 1.85), light, light.target, camera)
  light.castShadow = true
  light.shadow.bias = -0.0002
  light.shadow.mapSize.set(2048, 2048)
  Object.assign(light.shadow.camera, {
    left: -145,
    right: 145,
    top: 145,
    bottom: -145,
    near: 1,
    far: 560,
  })
  light.shadow.camera.updateProjectionMatrix()
  new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }).observe(canvas)
}
