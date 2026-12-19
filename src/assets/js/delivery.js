import { sites, routesTo, distance } from './roads.js'

const contracts = [
  { name: 'Market run', steps: ['Collect the parcel', 'Deliver the parcel'], pay: 100 },
  { name: 'Road crew', steps: ['Ram the striped crates', 'Ram the striped crates'], pay: 150 },
  { name: 'Cold chain', steps: ['Load ice packs', 'Rush to the clinic'], pay: 180 },
  { name: 'Signal survey', steps: ['Park to scan', 'Park to scan'], pay: 160 },
  { name: 'Glassworks', steps: ['Load glass', 'Keep cargo above 50%'], pay: 200 },
  { name: 'Night mail', steps: ['Load the mail', 'First drop', 'Final drop'], pay: 240 },
]
export class Dispatch {
  constructor() {
    this.reset()
  }
  reset() {
    this.completed = 0
    this.index = 0
    this.streak = 0
    this.begin(9, true)
  }
  begin(from, first = false) {
    this.job = contracts[this.index % contracts.length]
    this.step = 0
    this.remaining = null
    this.stopped = 0
    this.goal = first ? 5 : this.pick(from)
  }
  pick(from) {
    const { costs } = routesTo(from)
    const options = sites.filter((s) => costs[s.id] > 185 && costs[s.id] < 650)
    return options[Math.floor(Math.random() * options.length)].id
  }
  get smash() {
    return this.job.name === 'Road crew'
  }
  get survey() {
    return this.job.name === 'Signal survey'
  }
  get fragile() {
    return this.job.name === 'Glassworks' && this.step > 0
  }
  get objective() {
    const action =
      this.survey && this.stopped > 0
        ? 'Scanning ' + Math.ceil(this.stopped * 50) + '%'
        : this.job.steps[this.step]
    return action + ' · ' + sites[this.goal].name
  }
  update(dt, truck) {
    const speed = Math.abs(truck.velocity)
    if (this.remaining !== null) {
      this.remaining -= dt
      if (this.remaining <= 0) return this.finish(truck, 'Time expired')
    }
    if (this.fragile && truck.packageHealth <= 50) return this.finish(truck, 'Glass shattered')
    if (distance(truck.getPosition(), sites[this.goal].p) > (this.smash ? 10 : 17)) {
      this.stopped = 0
      return
    }
    if (this.survey) {
      this.stopped = speed < 0.08 ? this.stopped + dt : 0
      if (this.stopped < 2) return
      this.stopped = 0
    }
    if (this.smash && speed < 0.2) return
    if (++this.step === this.job.steps.length) return this.finish(truck)
    if (!this.survey && !this.smash) truck.packageHealth = 100
    const last = this.goal
    this.goal = this.pick(last)
    if (this.job.name === 'Cold chain') this.remaining = 18 + routesTo(this.goal).costs[last] / 26
    return {
      message: this.smash
        ? 'Road cleared'
        : this.survey
        ? 'Signal locked'
        : this.step === 1
        ? 'Cargo loaded'
        : 'Mail delivered',
      smash: this.smash,
    }
  }
  finish(truck, failure) {
    const smash = this.smash
    truck.packageHealth = 0
    this.streak = failure ? 0 : this.streak + 1
    const reward = failure ? 0 : this.job.pay + Math.min(5, this.streak - 1) * 20
    if (!failure) this.completed++
    this.index++
    this.begin(this.goal)
    return { message: failure || 'Job complete  +' + reward, reward, smash }
  }
}
