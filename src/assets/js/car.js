import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OBS_SIZE, CELL_SIZE, gaugeCluster } from "../..";
import { CachedGridCollision } from './grid';
import {light} from "./scene";

const loader = new GLTFLoader();

export class Car {
  constructor(grid = null, options = {}) {
    // Car parameters with defaults
    this.grid = grid;
    this.params = {
      maxSpeed: options.maxSpeed || 1.0,
      acceleration: options.acceleration || 0.005,
      deceleration: options.deceleration || 0.01,
      friction: options.friction || 0.005,
      maxSteering: options.maxSteering || 0.4,
      steeringSpeed: options.steeringSpeed || 1.0,
      wheelbase: options.wheelbase || 8.0,
      maxPowerLevel : options.maxPowerLevel || 10
    };
    
    // Car state
    this.speed = 0;
    this.velocity = 0;
    this.steering = 0;
    this.rateOfChange = 1;
    this.powerLevel = this.params.maxPowerLevel;
    this.canMove = true;
    this.carBuild = false;
    this.health = 100;
    this.systems = [false, false, false, false];
    this.triggered = new Set();
    
    // Input state
    this.input = {
      forward: false,
      backward: false,
      left: false,
      right: false
    };

    this.colors = {
      White: 0xE8E8E8,
      Orange: 0xC37858,
      Grey:   0xDDD9CE,
      Grey2: 0xB5B2A9,
      Black: 0x2A1F2E,
      Blue: 0xB6BEDE
    };
    this.materialCache = {};
    
    // Create the car group and meshes
    this.group = new THREE.Group();
    this.lookAt = new THREE.Group();
    this.group.add(this.lookAt);
    this.lookAt.position.set(0,0,-2);
    this._buildCar();
    
    // Set initial position if provided
    if (options.position) {
      this.group.position.copy(options.position);
    }
    
    // Set initial rotation if provided
    if (options.rotation !== undefined) {
      this.group.rotation.y = options.rotation;
    }

    
    if(grid) this.collisionChecker = new CachedGridCollision(grid, CELL_SIZE, OBS_SIZE);
  }

  getMaterial(name) {
    if (!this.materialCache[name]) {
        this.materialCache[name] = new THREE.MeshStandardMaterial({
            color: this.colors[name],
            metalness: 0.1,
            roughness: 0.5,
            flatShading: true
        });
    }
    return this.materialCache[name];
  }
  
  _buildCar() {
    // Car body

    loader.load('/assets/models/Body.glb',
      (gltf) => {
        const model = gltf.scene;
        const clone = model.clone(true);
        // Loop through the models, find the body, find the wheels, so on
        const bodyParent = new THREE.Group();
        bodyParent.add(clone);
        clone.rotation.y = Math.PI / -2;
        this.body = bodyParent;

        clone.traverse((child) => {
          if (child.isMesh) {
              //child.layers.set(0); // only meshes
              child.castShadow  = true;
              child.receiveShadow = true;

              if(child.material.name === "Body")
              {
                child.material = this.getMaterial("White");
              }
              else if(child.material.name === "Tint" ||child.material.name === "Glass")
              {
                child.material = this.getMaterial("Orange");
              }
          }
        });
        
        this.group.add(bodyParent);
        
      },
        undefined,
        (error) => 
        {
            console.error(error);
        }
    );

    loader.load('/assets/models/Cab.glb',
      (gltf) => {
        const model = gltf.scene;
        const clone = model.clone(true);
        // Loop through the models, find the body, find the wheels, so on
        const cabParent = new THREE.Group();
        cabParent.add(clone);
        clone.rotation.y = Math.PI / -2;
        this.cabin = cabParent;

        clone.traverse((child) => {
          if (child.isMesh) {
              //child.layers.set(0); // only meshes
              child.castShadow  = true;
              child.receiveShadow = true;

              if(child.material.name === "Body")
              {
                child.material = this.getMaterial("Whtie");
              }
              else if(child.material.name === "Tint" ||child.material.name === "Glass")
              {
                child.material = this.getMaterial("Orange");
              }
          }
        });

        
        this.group.add(cabParent);
        
      },
        undefined,
        (error) => 
        {
            console.error(error);
        }
    );

    loader.load('/assets/models/Wheel.glb',
      (gltf) => {
        const model = gltf.scene;
        //const clone = model.clone(true);
        // Loop through the models, find the body, find the wheels, so on
        console.log("Wheels Loaded");

        this.wheels = {
          fl: model.clone(true),
          fr: model.clone(true),
          rl: model.clone(true),
          rr: model.clone(true),
        };
    
    
      // Position wheels
      const wheelOffset = 0.15;
      const axleDistance = 0.2;
      const wheelHeight = 0.1;
      
      this.wheels.fl.position.set(-wheelOffset, wheelHeight, -axleDistance - 0.05);
      this.wheels.fr.position.set(wheelOffset, wheelHeight, -axleDistance - 0.05);
      this.wheels.rl.position.set(-wheelOffset, wheelHeight, axleDistance);
      this.wheels.rr.position.set(wheelOffset, wheelHeight, axleDistance);
        
      // Rotate wheels to face forward
      Object.values(this.wheels).forEach(wheel => {
        wheel.rotation.y = Math.PI / -2;
        wheel.castShadow = true;
        wheel.traverse((child) => {
          if (child.isMesh) {
              //child.layers.set(0); // only meshes
              child.castShadow  = true;
              
              if(child.material.name === "Black")
              {
                child.material = this.getMaterial("Black");
              }
              else if(child.material.name === "Grey")
              {
                child.material = this.getMaterial("Blue");
              }
          }
        });
        this.group.add(wheel);
      });

      this.wheels.rr.rotation.y = Math.PI / 2;
        
      },
        undefined,
        (error) => 
        {
            console.error(error);
        }
    );



    this.group.scale.set(20,20,20);

    this.carBuild = true;
  }

  
  
  
  // Update car physics and movement
  update(deltaTime) {
    const dt = Math.min(deltaTime, 0.1);
    if(!this.carBuild || !this.body || !this.wheels) return;
    // Handle acceleration
    if (this.input.forward && (this.powerLevel > 0) && this.canMove) {
      this.velocity += this.params.acceleration * dt * 60;
      if (this.velocity > this.params.maxSpeed) {
        this.velocity = this.params.maxSpeed;
      }
    } else if (this.input.backward && (this.powerLevel > 0) && this.canMove) {
      this.velocity -= this.params.deceleration * dt * 60;
      if (this.velocity < -this.params.maxSpeed * 0.5) {
        this.velocity = -this.params.maxSpeed * 0.5;
      }
    } else {
      // Apply friction
      if (this.velocity > 0) {
        this.velocity -= this.params.friction * dt * 60;
        if (this.velocity < 0) this.velocity = 0;
      } else if (this.velocity < 0) {
        this.velocity += this.params.friction * dt * 60;
        if (this.velocity > 0) this.velocity = 0;
      }
    }

    
    // Handle steering
    if (this.input.left) {
      this.steering += this.params.steeringSpeed * dt * this.rateOfChange;
      if (this.steering > this.params.maxSteering) {
        this.steering = this.params.maxSteering;
      }
      gaugeCluster.setNumber("turnSignals", 1);
    } else if (this.input.right) {
      this.steering -= this.params.steeringSpeed * dt * this.rateOfChange;
      if (this.steering < -this.params.maxSteering) {
        this.steering = -this.params.maxSteering;
      }
      gaugeCluster.setNumber("turnSignals", 2);
    } else {
      // Return to center
      if (Math.abs(this.steering) < 0.01) {
        this.steering = 0;
        //this.params.maxSteering -= this.rateOfChange * dt * 2;
      } else {
        this.steering *= 0.85;
      }
      gaugeCluster.setNumber("turnSignals", 0);
    }
    
    if(this.wheels.fl && this.wheels.fr)
    {
      // Visual wheel steering (front wheels only)
      this.wheels.fl.rotation.y = this.steering + (Math.PI / -2);
      this.wheels.fr.rotation.y = this.steering + (Math.PI /2);

    }
    
    // Move the car
    if (Math.abs(this.velocity) > 0.001) {
      // Calculate turning (Ackermann steering)
      const angularVelocity = (this.velocity / this.params.wheelbase) * Math.tan(this.steering) * dt * 60;
      this.group.rotation.y += angularVelocity;
      
      // Move forward in the direction the car is facing
      const forward = new THREE.Vector3(
        -Math.sin(this.group.rotation.y),
        0,
        -Math.cos(this.group.rotation.y)
      );

      /*
      const vehicleRadius = 1.5;
      const moveStep = this.velocity * dt * 60;
      const nextPosition = this.group.position.clone().addScaledVector(forward, moveStep);

      let allowedMove = moveStep;
      for (let i = 0; i < this.grid.length; i++) {
          for (let j = 0; j < this.grid[i].length; j++) {
              const block = this.grid[i][j];
              if (!block.drivable) {
                console.log("Checking if collision should happen");
                  const halfSize = 9 / 2;
                  const obstacleMinX = block.position.x - halfSize;
                  const obstacleMaxX = block.position.x + halfSize;
                  const obstacleMinZ = block.position.z - halfSize;
                  const obstacleMaxZ = block.position.z + halfSize;

                  const closestX = Math.max(obstacleMinX, Math.min(nextPosition.x, obstacleMaxX));
                  const closestZ = Math.max(obstacleMinZ, Math.min(nextPosition.z, obstacleMaxZ));

                  const distX = nextPosition.x - closestX;
                  const distZ = nextPosition.z - closestZ;
                  const distSq = distX*distX + distZ*distZ;

                  if (distSq < vehicleRadius*vehicleRadius) {
                      // Reduce allowed movement to stop at obstacle
                      allowedMove = 0;
                      this.handleCollision();
                      break;
                  }
              }
          }
          if (allowedMove === 0) { this.handleCollision(); break};
      }
      
      this.group.position.addScaledVector(forward, allowedMove);
      */

      //const forward = new THREE.Vector3();
      //this.group.getWorldDirection(forward);
      
      const moveStep = this.velocity * dt * 60;
      const nextPosition = this.group.position.clone().addScaledVector(forward, moveStep);
      
      const vehicleRadius = 1.5; // Adjust based on your vehicle size
      
      // Ultra-fast collision check - only checks ~9-30 blocks instead of 10,000!
      const result = this.collisionChecker.checkCollision(nextPosition, vehicleRadius);
      
      if (result.collision) {
          this.handleCollision();
          //return; // Don't move
      }
      
      // No collision - move normally
      this.group.position.addScaledVector(forward, moveStep);
      
      // Rotate wheels based on speed
      const wheelRotation = this.velocity * dt * 60 * 2;
      //this.wheels.fl.rotation.x += wheelRotation;
      //this.wheels.fr.rotation.x += wheelRotation;
      this.wheels.rl.rotation.x += wheelRotation;
      this.wheels.rr.rotation.x += wheelRotation;
      
      // Body tilt
      /*
      this.body.rotation.z = -this.steering * this.velocity * 0.5;
      this.cabin.rotation.z = -this.steering * this.velocity * 0.5
      this.cabin.rotation.x = this.velocity * 0.05;
      */

    // Desired target rotations
      const targetBodyZ = -this.steering * this.velocity * 0.5;
      const targetCabinZ = -this.steering * this.velocity * 0.5;
      const targetCabinX = this.velocity * 0.05;

      // Damping factor (smaller = slower fade, closer to 1 = faster)
      const damping = 0.05;

      // Smoothly interpolate to target rotations
      this.body.rotation.z += (targetBodyZ - this.body.rotation.z) * damping;
      this.cabin.rotation.z += (targetCabinZ - this.cabin.rotation.z) * damping;
      this.cabin.rotation.x += (targetCabinX - this.cabin.rotation.x) * damping;
    } else {
      // Smooth out tilting when stopped
      this.body.rotation.x *= 0.1;
      this.body.rotation.z *= 0.1;
      this.cabin.rotation.x *= -0.1;
      this.cabin.rotation.z *= -0.1;
    }

    this.speed = this.velocity;

    // ---- keep the light at the same height, but follow X/Z ----
    light.position.set(this.group.position.x + 200, 100, this.group.position.z + 200);

    // ---- ensure the light is looking downwards (optional) ----
    light.target.position.set(this.group.position.x, 0, this.group.position.z);
    light.target.updateMatrixWorld();   // required if you move target manually
  }
  
  // Set input state
  setInput(input) {
    this.input = { ...this.input, ...input };
  }
  
  // Get current position
  getPosition() {
    return this.group.position.clone();
  }
  getLookAt()
  {
    const worldPos = new THREE.Vector3();
    return this.lookAt.getWorldPosition(worldPos);
  }
  
  // Set position
  setPosition(x, y, z) {
    this.group.position.set(x, y, z);
  }
  
  // Get current rotation
  getRotation() {
    return this.group.rotation.y;
  }

  getFullRotation()
  {
    return this.group.rotation;
  }
  
  // Set rotation
  setRotation(angle) {
    this.group.rotation.y = angle;
  }
  
  // Get velocity
  getVelocity() {
    return this.velocity;
  }
  getPowerLevel()
  {
    return this.powerLevel;
  }
  
  // Get steering angle
  getSteeringAngle() {
    return this.steering;
  }
  
  // Update car parameters
  updateParams(newParams) {
    this.params = { ...this.params, ...newParams };
  }

  resetVehicle()
  {
    console.log("Reset Vehicle Called");
    // Reset everything to base stats
    this.powerLevel = this.params.maxPowerLevel;
    console.log("PowerLevel " + this.powerLevel);
    this.setRotation(0);
    this.health = 100;
    this.triggered.clear();

    for(let i = 0; i < this.systems.length; i++)
    {
      this.systems[i] = false;
      this.setGaugeCluster(i);
    }
  }

  getMaxSpeed()
  {
    return this.params.maxSpeed;
  }
  
  // Get the Three.js group to add to scene
  getMesh() {
    return this.group;
  }

  handleCollision(collisionInfo = null)
  {
    if(!this.canMove) return;
    if(this.canMove) setTimeout(() => { this.canMove = true; }, 500);   // 2 s delay
    this.canMove = false;
    //this.health -= Math.abs(this.velocity * 50) / 4;
    const thresholds = [75, 50, 25, 0];

    const decrement = Math.floor(Math.random() * 25) + 1;
    this.health -= decrement;
    if (this.health < 0) this.health = 0;            // clamp to zero

    // Check each threshold that hasn't fired yet
    thresholds.forEach((t, idx) => {
      if (!this.triggered.has(idx) && this.health <= t) {
        this.triggered.add(idx);              // mark as fired

        const flagIdx = this.pickRandomFalseIndex();
        if (flagIdx !== null) 
        {
          this.systems[flagIdx] = true;

          this.setGaugeCluster(flagIdx);
        }
      }
    });

    if(this.velocity > 0)
    {
      this.velocity = -0.5;
    }
    else
    {
      this.velocity = 0.5;
    }


    //this.velocity = collisionInfo ? Math.normalize(collisionInfo.direction) * 0.5 : -0.5;

    // When a collision is detected, trigger canMove to be false, stopping player input from making the car move forward or backward
    // Set a timer to count down, so then it can reenable the bool
    // adjust the car in the opposite direction it was moving?
  }

  pickRandomFalseIndex() {
    const freeIndexes = [];
    this.systems.forEach((v, i) => { if (!v) freeIndexes.push(i); });

    // should never happen – but guard anyway
    if (freeIndexes.length === 0) return null;

    const randomIdx = Math.floor(Math.random() * freeIndexes.length);
    return freeIndexes[randomIdx];
  }

  resetCanMove()
  {
    console.log("Can move Reset");
    this.canMove = true;
  }
  
  // Dispose of resources
  dispose() {
    this.group.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) child.material.dispose();
    });
  }

  setGaugeCluster(flagIdx)
  {
    let boolValue = "";
    switch(flagIdx)
    {
      case 0:
        boolValue = "checkEngine";
      break;
      case 1:
        boolValue = "acceleration";
      break;
      case 2:
        boolValue = "deceleration";
      break;
      case 3:
        boolValue = "steering";
      break;
    }
    console.log(boolValue + " " + this.systems[flagIdx] + " " + flagIdx);
    gaugeCluster.setBoolean(boolValue, this.systems[flagIdx]);
  }
}

export default Car;

function toVector(dir) {
    return new THREE.Vector3(dir.x, 0, dir.z).normalize();
}