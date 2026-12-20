import { roads, sites } from './roads.js'

const canvas = document.getElementById('miniMapCanvas')
const ctx = canvas.getContext('2d')
const byId = (id) => document.getElementById(id)
export function updateHud(gauge, job, truck, nav, score, service) {
  const sec = Math.ceil(job.remaining || 0)
  const time = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0')
  gauge.setString('timeRemaining', time)
  for (const [key, value] of Object.entries({
    speed: Math.abs(truck.velocity) * 50,
    batteryPercentage: truck.powerLevel,
    odemeter: truck.distance,
    vehicleStatus: truck.health,
    deliveryStatus: truck.packageHealth,
  }))
    gauge.setNumber(key, Math.round(value))
  const p = truck.getPosition(),
    q = nav.path[Math.min(13, nav.path.length - 1)]
  const diff = Math.atan2(p.x - q.x, p.z - q.z) - truck.getRotation()
  const turn = Math.atan2(Math.sin(diff), Math.cos(diff))
  const instruction =
    Math.abs(turn) > 2.35
      ? 'Turn around'
      : Math.abs(turn) < 0.38
      ? 'Straight'
      : turn > 0
      ? 'Left'
      : 'Right'
  gauge.setString('directions', instruction + ' ' + Math.round(nav.meters) + ' m')
  gauge.setNumber('directionArrow', instruction === 'Straight' ? 1 : turn > 0 ? 3 : 2)
  byId('job').textContent = service
    ? 'Service detour'
    : job.job.name +
      '  /  ' +
      (job.step + 1) +
      ' of ' +
      job.job.steps.length +
      ' · ' +
      (job.job.pay + Math.min(job.streak, 5) * 20) +
      ' pts'
  byId('objectiveText').textContent = service
    ? service === 'repair'
      ? 'Collect green repair kit'
      : 'Collect blue battery'
    : job.objective
  byId('details').textContent =
    instruction +
    ' ' +
    Math.round(nav.meters) +
    ' m' +
    (sec ? '  /  ' + time : '') +
    (job.fragile ? '  /  ' + truck.packageHealth + '%' : '')
  byId('repair').textContent = (service === 'repair' ? 'Cancel' : '✚') + ' ' + truck.health + '%'
  byId('charge').textContent =
    (service === 'charge' ? 'Cancel' : 'ϟ') + ' ' + Math.round(truck.powerLevel) + '%'
  byId('repair').disabled = truck.health >= 100
  byId('charge').disabled = truck.powerLevel > 98
}

export function drawMap(truck, traffic, supplies, nav, goal, arcade) {
  const p = truck.getPosition()
  ctx.fillStyle = '#243338'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.save()
  ctx.translate(canvas.width / 2, canvas.height * 0.61)
  ctx.scale(0.68, 0.68)
  ctx.rotate(truck.getRotation())
  ctx.translate(-p.x, -p.z)
  ctx.fillStyle = '#255a71'
  ctx.fillRect(415, -500, 90, 2000)
  ctx.lineJoin = ctx.lineCap = 'round'
  function line(points, color, width) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.beginPath()
    for (const v of points) ctx.lineTo(v.x, v.z)
    ctx.stroke()
  }
  for (const r of roads) line(r.points, '#617177', r.width * 2)
  line(nav.path, '#ffb25d', 6)
  for (const c of traffic.cars) {
    const q = c.group.position
    ctx.fillStyle = c.tow ? '#e6534c' : '#d7c6bb'
    if (!c.group.visible) continue
    if (c.patrol && !c.tow) {
      ctx.fillStyle = 'white'
      ctx.fillRect(q.x - 11, q.z - 7, 22, 14)
      ctx.fillStyle = '#ff3855'
      ctx.fillRect(q.x - 9, q.z - 5, 9, 10)
      ctx.fillStyle = '#3175ff'
      ctx.fillRect(q.x, q.z - 5, 9, 10)
      if (c.chasing) {
        ctx.strokeStyle = '#ff5360'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.arc(q.x, q.z, 17, 0, Math.PI * 2)
        ctx.stroke()
      }
    } else ctx.fillRect(q.x - 4, q.z - 4, 8, 8)
  }
  for (const { group, repair } of supplies.items) {
    if (!group.visible) continue
    const { x, z } = group.position
    ctx.fillStyle = repair ? '#40ffab' : '#68d8ff'
    ctx.fillRect(x - 9, z - 3, 18, 6)
    if (repair) ctx.fillRect(x - 3, z - 9, 6, 18)
  }
  for (const { group, type, time } of arcade.items) {
    if (time > 0) continue
    ctx.fillStyle = { coin: '#ffdf4f', boost: '#ff6837', magnet: '#e694ff', shield: '#5eeeff' }[type]
    const size = type === 'coin' ? 2.8 : 6
    ctx.beginPath()
    ctx.arc(group.position.x, group.position.z, size, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.strokeStyle = '#ffaf4b'
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.arc(sites[goal].p.x, sites[goal].p.z, 14, 0, Math.PI * 2)
  ctx.stroke()
  ctx.restore()
  ctx.save()
  ctx.translate(canvas.width / 2, canvas.height * 0.61)
  ctx.fillStyle = 'white'
  ctx.beginPath()
  ctx.moveTo(0, -12)
  ctx.lineTo(9, 10)
  ctx.lineTo(0, 6)
  ctx.lineTo(-9, 10)
  ctx.fill()
  ctx.restore()
}
