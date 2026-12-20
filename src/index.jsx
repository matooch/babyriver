import { Arcade, Particles } from './assets/js/arcade'
import { Pursuit } from './assets/js/pursuit'
import { topple, restoreTrees, obstructed } from './assets/js/terrain'
import * as T from 'three'
import { sceneInit, scene, renderer, camera, light } from './assets/js/scene'
import { LoadCity } from './assets/js/BuildingLoader'
import { Car } from './assets/js/car'
import { RiveElement } from './assets/js/riveElement'
import { Dispatch } from './assets/js/delivery'
import { Traffic } from './assets/js/npcVehicle'
import { Supplies, box, crate, ring } from './assets/js/pickup'
import { sites, route } from './assets/js/roads'
import { drawMap, updateHud } from './assets/js/hud'

const ui = (id) => document.getElementById(id)
sceneInit()
const gauge = new RiveElement('assets/rive/grid_runner_gauge.riv', 'riveCluster')
const truck = new Car(gauge, {
  position: sites[9].p,
  acceleration: 0.009,
  deceleration: 0.017,
  friction: 0.009,
  maxSteering: 0.55,
  wheelbase: 7,
})
const traffic = new Traffic(scene),
  supplies = new Supplies(scene),
  job = new Dispatch()
const pursuit = new Pursuit(traffic)
const target = new T.Group()
ring(target, 0xffac3a, 16)
const pointer = new T.Mesh(new T.ConeGeometry(4, 7, 5), new T.MeshBasicMaterial({ color: 0xffbd4e }))
pointer.rotation.x = Math.PI
target.add(pointer)
const barriers = [crate(scene), crate(scene), crate(scene)]
const trail = Array.from({ length: 14 }, () => box(scene, 0xffbd49, 0, 0, 0, 1.3, 0.15, 3))
const arcade = new Arcade(scene),
  fx = new Particles(scene)
const bubble = new T.Mesh(
  new T.IcosahedronGeometry(9, 1),
  new T.MeshBasicMaterial({ color: 0x65eaff, wireframe: true, transparent: true, opacity: 0.27 })
)
bubble.visible = false
scene.add(bubble)
scene.add(truck.group, target)
let best = 0
try {
  best = Number(localStorage.getItem('riverShiftBest')) || 0
} catch {}
let score,
  nav,
  service,
  playing = false,
  elapsed = 0,
  hudTimer = 0,
  noticeTime = 0
function notice(text) {
  ui('toast').textContent = text
  noticeTime = 2
}
function burst(p, text, points = 0, color = 0xffad43) {
  score += points
  if (text) notice(text)
  fx.emit(p, color, text ? 26 : 10)
}
truck.onShield = () => burst(truck.getPosition(), 'Shield absorbed hit', 0, 0x52dfff)
let lostCoins = 0
truck.onDamage = (damage) => {
  lostCoins += arcade.spill(truck)
  if (damage) burst(truck.getPosition(), 'Hull −' + damage)
}
function reset() {
  truck.resetVehicle()
  truck.group.position.copy(sites[9].p)
  release()
  lostCoins = score = elapsed = hudTimer = noticeTime = 0
  service = null
  job.reset()
  pursuit.reset()
  restoreTrees()
  traffic.reset()
  traffic.populate(21, truck.getPosition())
  supplies.reset()
  ui('gameOverScreen').classList.remove('visible')
  arcade.reset()
  fx.reset()
  bubble.visible = false
  follow(1)
}
function follow(dt) {
  const p = truck.getPosition(),
    yaw = truck.getRotation()
  const forward = new T.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw))
  const offset = p.clone().addScaledVector(forward, -53)
  // Rise above building lots when a shortcut runs behind a building.
  if (obstructed(p, offset)) {
    offset.lerp(p, 0.76)
    offset.y = 67
  } else offset.y = 42
  light.position.set(p.x + 200, 100, p.z + 200)
  light.target.position.copy(p)
  camera.position.lerp(offset, 1 - Math.exp(-11 * dt))
  // Shorten the look-ahead as the camera rises so the truck stays in frame.
  const overhead = T.MathUtils.smoothstep(camera.position.y, 42, 67)
  const lookAhead = T.MathUtils.lerp(38, 17, overhead)
  camera.lookAt(p.addScaledVector(forward, lookAhead))
}
function refresh() {
  nav = route(truck.getPosition(), job, supplies, service)
  if (!nav.item) service = null
  updateHud(gauge, job, truck, nav, score, service)
  drawMap(truck, traffic, supplies, nav, job.goal, arcade)
  ui('score').textContent = score + ' pts · ' + arcade.coins + ' coins'
  const effects = ['boost', 'shield', 'magnet']
    .filter((k) => truck[k])
    .map((k) => k + ' ' + Math.ceil(truck[k]) + 's')
  if (arcade.speedBonus) effects.unshift('Speed +' + arcade.speedBonus + '%')
  ui('effects').textContent = effects.join(' · ')
  const alert = ui('heat')
  alert.textContent = pursuit.label || (truck.offroad ? 'Off road · Slow terrain' : '')
  alert.className = pursuit.level ? (pursuit.lost ? 'evading' : 'wanted') : ''
  siren(pursuit.level && !pursuit.lost && playing)
  target.position.copy(sites[job.goal].p)
  barriers.forEach((g, i) => {
    g.visible = job.smash
    g.position.copy(target.position)
    g.position.x += (i - 1) * 6.5
  })
  trail.forEach((dot, i) => {
    const j = i * 3 + 3,
      p = nav.path[j],
      q = nav.path[j + 1]
    dot.visible = !!q
    if (q) {
      dot.position.set(p.x, 0.17, p.z)
      dot.rotation.y = Math.atan2(q.x - p.x, q.z - p.z)
    }
  })
}
function update(dt) {
  elapsed += dt
  truck.update(dt, arcade.speedBonus)
  truck.powerLevel = Math.max(0, truck.powerLevel - Math.abs(truck.velocity) * dt * 1.65)
  if (truck.offroad && Math.abs(truck.velocity) > 0.01 && topple(truck.group.position)) {
    truck.velocity *= 0.76
    lostCoins += arcade.spill(truck)
    burst(truck.group.position, 'Tree down')
    pursuit.report(truck.group.position, 'tree')
  }
  traffic.update(dt, truck, (p, hp, patrol, speed) => {
    burst(p, hp ? 'Impact · car ' + hp + '/60' : 'Vehicle disabled')
    if (speed > 8) pursuit.report(truck.group.position, patrol ? 'patrol' : 'car')
  })
  pursuit.update(dt, truck, (text, delta) => {
    score = Math.max(0, score + delta)
    notice(text)
  })
  if (!truck.health || !truck.powerLevel) {
    playing = false
    ui('gameOverScreen').classList.add('visible')
    best = Math.max(best, score)
    try {
      localStorage.setItem('riverShiftBest', String(best))
    } catch {}
    ui('finalScore').textContent = score + ' points · ' + job.completed + ' jobs · Best ' + best
    ui('endGameCause').textContent = truck.health ? 'Battery depleted' : 'Truck wrecked'
    refresh()
    return
  }
  arcade.update(dt, truck, burst)
  supplies.update(dt, truck, (p, text, points) => {
    burst(p, text, points, points ? 0xff9842 : text.startsWith('Repair') ? 0x49ff94 : 0x34cbff)
    if (
      nav.item?.group.position === p ||
      (service === 'repair' && truck.health === 100) ||
      (service === 'charge' && truck.powerLevel > 98)
    )
      service = null
    hudTimer = 0
  })
  const event = job.update(dt, truck)
  if (event) {
    if (event.smash) burst(target.position, event.message)
    else {
      notice(event.message)
      if (event.reward)
        for (const color of [0xffba24, 0x83ffdc, 0xfc6376]) fx.emit(truck.getPosition(), color)
    }
    score += event.reward || 0
    traffic.populate(Math.min(38, 21 + Math.floor(job.completed / 2) * 3), truck.getPosition())
    hudTimer = 0
  }
  if (lostCoins) {
    notice('Dropped ' + lostCoins + (lostCoins === 1 ? ' coin' : ' coins') + ' · Grab them back!')
    lostCoins = hudTimer = 0
  }
  noticeTime -= dt
  if (noticeTime <= 0) ui('toast').textContent = ''
  fx.update(dt, truck)
  bubble.visible = truck.shield > 0
  bubble.position.copy(truck.group.position)
  bubble.position.y = 3
  bubble.rotation.y += dt
  pointer.position.y = 15 + Math.sin(elapsed * 3) * 2
  follow(dt)
  hudTimer -= dt
  if (hudTimer <= 0) {
    refresh()
    hudTimer = 0.1
  }
}
const keys = new Set()
function input() {
  truck.setInput({
    forward: keys.has('w'),
    backward: keys.has('s'),
    left: keys.has('a'),
    right: keys.has('d'),
  })
}
function release() {
  keys.clear()
  input()
}
window.addEventListener('blur', release)
document.addEventListener('visibilitychange', release)
for (const type of ['keydown', 'keyup'])
  window.addEventListener(type, (e) => {
    const key =
      { ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd' }[e.key] || e.key.toLowerCase()
    if (!['w', 'a', 's', 'd'].includes(key)) return
    e.preventDefault()
    if (type === 'keydown') keys.add(key)
    else keys.delete(key)
    input()
  })
for (const key of 'wasd') {
  const button = ui('btn' + key.toUpperCase())
  button.onpointerdown = (e) => {
    button.setPointerCapture(e.pointerId)
    keys.add(key)
    input()
  }
  button.onlostpointercapture = () => {
    keys.delete(key)
    input()
  }
}
for (const id of ['repair', 'charge'])
  ui(id).onclick = () => {
    service = service === id ? null : id
    hudTimer = 0
  }
let audio, volume
traffic.onHorn = (c) => {
  if (c.mood === 2) notice('Move it!')
  const pos = c.group.position.clone()
  fx.emit(pos, c.mood === 2 ? 0xff4433 : 0xffbc43, c.mood === 2 ? 12 : 5)
  if (!audio || ui('sound').checked || document.hidden) return
  for (const delay of c.mood === 2 ? [0, 0.25] : [0]) {
    const t = audio.currentTime + delay
    for (const freq of [330, 415]) {
      const horn = audio.createOscillator(),
        gain = audio.createGain()
      horn.frequency.value = freq
      horn.type = 'triangle'
      gain.gain.setValueAtTime(0.043, t)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.23)
      horn.connect(gain).connect(audio.destination)
      horn.start(t)
      horn.stop(t + 0.25)
    }
  }
}
function siren(on) {
  if (!audio) return
  volume.gain.setTargetAtTime(
    on && !document.hidden && !ui('sound').checked ? 0.032 : 0,
    audio.currentTime,
    0.12
  )
}
document.addEventListener('visibilitychange', () => siren(false))
ui('start-game').onclick = () => {
  if (window.AudioContext) {
    audio = new AudioContext()
    const tone = audio.createOscillator(),
      wave = audio.createOscillator(),
      depth = audio.createGain()
    volume = audio.createGain()
    volume.gain.value = 0
    tone.frequency.value = 690
    wave.frequency.value = 1.1
    depth.gain.value = 205
    wave.connect(depth).connect(tone.frequency)
    tone.connect(volume).connect(audio.destination)
    wave.start()
    tone.start()
  }

  ui('introPanel').classList.add('hidden')
  playing = true
}
document.querySelectorAll('.restartButton').forEach(
  (button) =>
    (button.onclick = () => {
      release()
      reset()
      ui('toast').textContent = ''
      playing = true
    })
)
let last = 0
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000)
  last = now
  if (playing && !document.hidden) {
    update(dt)
    renderer.render(scene, camera)
  }
  requestAnimationFrame(frame)
}
async function boot() {
  await Promise.all([LoadCity(scene), traffic.load(), truck.ready])
  reset()
  refresh()
  renderer.render(scene, camera)
  ui('loadingScreen').classList.add('hidden')
  requestAnimationFrame(frame)
}
boot().catch((error) => {
  console.error(error)
  ui('loadingScreen').textContent = 'City failed to load. Reload to try again.'
})
