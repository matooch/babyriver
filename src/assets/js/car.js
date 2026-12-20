import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'

import { terrain } from './terrain.js'

const loader = new GLTFLoader()

export class Car {
  constructor(gauge, options = {}) {
    // Car parameters with defaults
    this.gauge = gauge
    this.params = {
      maxSpeed: options.maxSpeed || 1.0,
      acceleration: options.acceleration || 0.005,
      deceleration: options.deceleration || 0.01,
      friction: options.friction || 0.005,
      maxSteering: options.maxSteering || 0.4,
      steeringSpeed: options.steeringSpeed || 1.0,
      wheelbase: options.wheelbase || 8.0,
      maxPowerLevel: options.maxPowerLevel || 100,
    }

    this.paramsInit = { ...this.params }

    // Car state
    this.speed = 0
    this.velocity = 0
    this.steering = 0
    this.distance = 0
    this.rateOfChange = 1
    this.powerLevel = this.params.maxPowerLevel
    this.canMove = true
    this.carBuild = false
    this.boost = this.shield = this.magnet = 0
    this.health = 100
    this.packageHealth = 0
    this.systems = [false, false, false, false]
    this.triggered = new Set()

    // Input state
    this.input = {
      forward: false,
      backward: false,
      left: false,
      right: false,
    }

    this.colors = {
      White: 0xe8e8e8,
      Orange: 0xc37858,
      Red: 0xd42231,
      Grey2: 0xb5b2a9,
      Black: 0x2a1f2e,
      Blue: 0xb6bede,
    }
    this.materialCache = {}

    // Create the car group and meshes
    this.group = new THREE.Group()
    this.lookAt = new THREE.Group()
    this.group.add(this.lookAt)
    this.lookAt.position.set(0, 0, -2)
    this.ready = this._buildCar()

    // Set initial position if provided
    if (options.position) {
      this.group.position.copy(options.position)
    }

    // Set initial rotation if provided
    if (options.rotation !== undefined) {
      this.group.rotation.y = options.rotation
    }
  }

  getMaterial(name) {
    if (!this.materialCache[name]) {
      this.materialCache[name] = new THREE.MeshStandardMaterial({
        color: this.colors[name],
        metalness: 0.1,
        roughness: 0.5,
        flatShading: true,
      })
    }
    return this.materialCache[name]
  }

  async _buildCar() {
    const [body, cab, wheel] = await Promise.all(
      ['Body', 'Cab', 'Wheel'].map((name) => loader.loadAsync('assets/models/' + name + '.glb'))
    )
    // Car body

    {
      const model = body.scene
      const clone = model.clone(true)
      // Loop through the models, find the body, find the wheels, so on
      const bodyParent = new THREE.Group()
      bodyParent.add(clone)
      clone.rotation.y = Math.PI / -2
      this.body = bodyParent

      clone.traverse((child) => {
        if (child.isMesh) {
          //child.layers.set(0); // only meshes
          child.castShadow = true
          child.receiveShadow = true

          if (child.material.name === 'Body') {
            child.material = this.getMaterial('White')
          } else if (child.material.name === 'Tint' || child.material.name === 'Glass') {
            child.material = this.getMaterial('Orange')
          }
        }
      })

      this.group.add(bodyParent)
    }

    {
      const model = cab.scene
      const clone = model.clone(true)
      // Loop through the models, find the body, find the wheels, so on
      const cabParent = new THREE.Group()
      cabParent.add(clone)
      clone.rotation.y = Math.PI / -2
      this.cabin = cabParent

      clone.traverse((child) => {
        if (child.isMesh) {
          //child.layers.set(0); // only meshes
          child.castShadow = true
          child.receiveShadow = true

          if (child.material.name === 'Body') {
            child.material = this.getMaterial('White')
          } else if (child.material.name === 'Tint' || child.material.name === 'Glass') {
            child.material = this.getMaterial('Orange')
          }
        }
      })

      this.group.add(cabParent)
    }

    {
      const model = wheel.scene
      //const clone = model.clone(true);
      // Loop through the models, find the body, find the wheels, so on

      this.wheels = {
        fl: model.clone(true),
        fr: model.clone(true),
        rl: model.clone(true),
        rr: model.clone(true),
      }

      // Position wheels
      const wheelOffset = 0.15
      const axleDistance = 0.2
      const wheelHeight = 0.1

      this.wheels.fl.position.set(-wheelOffset, wheelHeight, -axleDistance - 0.05)
      this.wheels.fr.position.set(wheelOffset, wheelHeight, -axleDistance - 0.05)
      this.wheels.rl.position.set(-wheelOffset, wheelHeight, axleDistance)
      this.wheels.rr.position.set(wheelOffset, wheelHeight, axleDistance)

      // Rotate wheels to face forward
      Object.values(this.wheels).forEach((wheel) => {
        wheel.rotation.y = Math.PI / -2
        wheel.castShadow = true
        wheel.traverse((child) => {
          if (child.isMesh) {
            //child.layers.set(0); // only meshes
            child.castShadow = true

            if (child.material.name === 'Black') {
              child.material = this.getMaterial('Black')
            } else if (child.material.name === 'Grey') {
              child.material = this.getMaterial('Blue')
            }
          }
        })
        this.group.add(wheel)
      })

      this.wheels.rr.rotation.y = Math.PI / 2
    }

    this.group.scale.set(20, 20, 20)

    this.carBuild = true
  }

  // Update car physics and movement
  update(deltaTime, speedBonus = 0) {
    const dt = Math.min(deltaTime, 0.1)
    if (!this.carBuild || !this.body || !this.cabin || !this.wheels) return
    this.cooldown = Math.max(0, (this.cooldown || 0) - dt)
    this.canMove = !this.cooldown
    for (const key of ['boost', 'shield', 'magnet']) this[key] = Math.max(0, this[key] - dt)
    const cap = this.params.maxSpeed * (1 + speedBonus / 100) * (this.boost ? 1.6 : 1)
    if (this.velocity > cap) this.velocity = Math.max(cap, this.velocity - dt * 1.8)
    // Handle acceleration
    if (this.input.forward && this.powerLevel > 0 && this.canMove) {
      if (this.velocity < cap)
        this.velocity = Math.min(
          cap,
          this.velocity + this.params.acceleration * dt * 60 * (this.boost ? 3 : 1)
        )
    } else if (this.input.backward && this.powerLevel > 0 && this.canMove) {
      this.velocity -= this.params.deceleration * dt * 60
      if (this.velocity < -this.params.maxSpeed * 0.5) {
        this.velocity = -this.params.maxSpeed * 0.5
      }
    } else {
      // Apply friction
      if (this.velocity > 0) {
        this.velocity -= this.params.friction * dt * 60
        if (this.velocity < 0) this.velocity = 0
      } else if (this.velocity < 0) {
        this.velocity += this.params.friction * dt * 60
        if (this.velocity > 0) this.velocity = 0
      }
    }

    // Handle steering
    if (this.input.left) {
      this.steering += this.params.steeringSpeed * dt * this.rateOfChange
      if (this.steering > this.params.maxSteering) {
        this.steering = this.params.maxSteering
      }
      this.gauge.setNumber('turnSignals', 1)
    } else if (this.input.right) {
      this.steering -= this.params.steeringSpeed * dt * this.rateOfChange
      if (this.steering < -this.params.maxSteering) {
        this.steering = -this.params.maxSteering
      }
      this.gauge.setNumber('turnSignals', 2)
    } else {
      // Return to center
      if (Math.abs(this.steering) < 0.01) {
        this.steering = 0
        //this.params.maxSteering -= this.rateOfChange * dt * 2;
      } else {
        this.steering *= Math.pow(0.85, dt * 60)
      }
      this.gauge.setNumber('turnSignals', 0)
    }

    if (this.wheels.fl && this.wheels.fr) {
      // Visual wheel steering (front wheels only)
      this.wheels.fl.rotation.y = this.steering + Math.PI / -2
      this.wheels.fr.rotation.y = this.steering + Math.PI / 2
    }

    // Move the car
    if (Math.abs(this.velocity) > 0.001) {
      // Calculate turning (Ackermann steering)
      const angularVelocity = (this.velocity / this.params.wheelbase) * Math.tan(this.steering) * dt * 60
      this.group.rotation.y += angularVelocity

      // Move forward in the direction the car is facing
      const forward = new THREE.Vector3(
        -Math.sin(this.group.rotation.y),
        0,
        -Math.cos(this.group.rotation.y)
      )

      const moveStep = this.velocity * dt * 60
      const nextPosition = this.group.position.clone().addScaledVector(forward, moveStep)

      const ground = terrain(nextPosition)
      if (ground === 'water' || ground === 'building') {
        this.handleCollision(Math.abs(this.velocity), true)
        return
      }
      this.offroad = ground === 'grass'
      if (this.offroad) {
        const limit = this.params.maxSpeed * (this.velocity > 0 ? 0.48 : 0.35)
        const speed = Math.abs(this.velocity)
        if (speed > limit) this.velocity = Math.sign(this.velocity) * Math.max(limit, speed - dt * 1.65)
      }
      // No collision - move normally
      this.group.position.copy(nextPosition)

      this.distance += Math.abs(moveStep) / 1000

      // Rotate wheels based on speed
      const wheelRotation = this.velocity * dt * 60 * 2
      //this.wheels.fl.rotation.x += wheelRotation;
      //this.wheels.fr.rotation.x += wheelRotation;
      this.wheels.rl.rotation.x += wheelRotation
      this.wheels.rr.rotation.x += wheelRotation

      // Desired target rotations
      const targetBodyZ = -this.steering * this.velocity * 0.5
      const targetCabinZ = -this.steering * this.velocity * 0.5
      const targetCabinX = this.velocity * 0.05

      // Damping factor (smaller = slower fade, closer to 1 = faster)
      const damping = 0.05

      // Smoothly interpolate to target rotations
      this.body.rotation.z += (targetBodyZ - this.body.rotation.z) * damping
      this.cabin.rotation.z += (targetCabinZ - this.cabin.rotation.z) * damping
      this.cabin.rotation.x += (targetCabinX - this.cabin.rotation.x) * damping
    } else {
      // Smooth out tilting when stopped
      this.body.rotation.x *= 0.1
      this.body.rotation.z *= 0.1
      this.cabin.rotation.x *= -0.1
      this.cabin.rotation.z *= -0.1
    }

    this.speed = this.velocity
  }

  // Set input state
  setInput(input) {
    this.input = { ...this.input, ...input }
  }

  // Get current position
  getPosition() {
    return this.group.position.clone()
  }
  getLookAt() {
    const worldPos = new THREE.Vector3()
    return this.lookAt.getWorldPosition(worldPos)
  }

  // Set position
  setPosition(x, y, z) {
    this.group.position.set(x, y, z)
  }

  // Get current rotation
  getRotation() {
    return this.group.rotation.y
  }

  getFullRotation() {
    return this.group.rotation
  }

  // Set rotation
  setRotation(angle) {
    this.group.rotation.y = angle
  }

  // Get velocity
  getVelocity() {
    return this.velocity
  }
  getPowerLevel() {
    return this.powerLevel
  }
  setPowerLevel(value) {
    this.powerLevel += value
    if (this.powerLevel > this.params.maxPowerLevel) {
      this.powerLevel = this.params.maxPowerLevel
    }
  }

  // Get steering angle
  getSteeringAngle() {
    return this.steering
  }

  // Update car parameters
  updateParams(newParams) {
    this.params = { ...this.params, ...newParams }
  }

  resetVehicle() {
    // Reset everything to base stats
    this.powerLevel = this.params.maxPowerLevel
    this.offroad = false
    this.setRotation(0)
    this.boost = this.shield = this.magnet = 0
    this.health = 100
    this.velocity = 0
    this.steering = this.packageHealth = this.distance = this.cooldown = 0
    this.canMove = true
    this.repair(100)
  }

  repair(amount) {
    this.health = Math.min(100, this.health + amount)
    this.triggered.clear()
    this.params = { ...this.paramsInit }
    for (let i = 0; i < 4; i++) {
      this.systems[i] = false
      this.setGaugeCluster(i)
    }
  }

  getMaxSpeed() {
    return this.params.maxSpeed
  }

  // Get the Three.js group to add to scene
  getMesh() {
    return this.group
  }

  handleCollision(force = Math.abs(this.velocity), solid = false) {
    if (!this.canMove) {
      this.velocity = 0
      return
    }
    this.cooldown = 0.38
    this.canMove = false
    if (this.shield) {
      this.onShield?.()
      if (solid) this.velocity *= -0.4
      return
    }
    this.velocity = -Math.sign(this.velocity) * Math.min(0.32, Math.abs(this.velocity) * 0.6)
    const damage = Math.min(24, Math.round(force * 17))
    this.health = Math.max(0, this.health - damage)
    this.packageHealth = Math.max(0, this.packageHealth - damage * 2)
    this.onDamage?.(damage)
    const thresholds = [75, 50, 25, 0]
    thresholds.forEach((value, i) => {
      if (this.health > value || this.triggered.has(i)) return
      this.triggered.add(i)
      const idx = this.pickRandomFalseIndex()
      this.systems[idx] = true
      const key = ['maxSpeed', 'acceleration', 'deceleration', 'maxSteering'][idx]
      this.params[key] *= 0.75
      this.setGaugeCluster(idx)
    })
  }

  pickRandomFalseIndex() {
    const freeIndexes = []
    this.systems.forEach((v, i) => {
      if (!v) freeIndexes.push(i)
    })

    // should never happen – but guard anyway
    if (freeIndexes.length === 0) return null

    const randomIdx = Math.floor(Math.random() * freeIndexes.length)
    return freeIndexes[randomIdx]
  }

  resetCanMove() {
    this.canMove = true
  }

  // Dispose of resources
  dispose() {
    this.group.traverse((child) => {
      if (child.geometry) child.geometry.dispose()
      if (child.material) child.material.dispose()
    })
  }

  setGaugeCluster(flagIdx) {
    let boolValue = ''
    switch (flagIdx) {
      case 0:
        boolValue = 'checkEngine'
        break
      case 1:
        boolValue = 'acceleration'
        break
      case 2:
        boolValue = 'deceleration'
        break
      case 3:
        boolValue = 'steering'
        break
    }
    this.gauge.setBoolean(boolValue, this.systems[flagIdx])
  }
}

export default Car
