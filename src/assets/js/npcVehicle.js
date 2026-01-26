import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';


const vehiclePath = [
    "assets/models/Pickup.glb",
    "assets/models/PassengerCar.glb"
];

function getPath()
{
    const type = Math.floor(Math.random() * vehiclePath.length);
    return vehiclePath[type];
}

const loader = new GLTFLoader();

const colors = {
    White: 0xE8E8E8,
    Orange: 0xC37858,
    Grey:   0xDDD9CE,
    Black: 0x2A1F2E,
    "Grey 2": 0xB5B2A9
};

const materialCache = {};
function getMaterial(name) {
    if (!materialCache[name]) {
        materialCache[name] = new THREE.MeshStandardMaterial({
            color: colors[name],
            metalness: 0.1,
            roughness: 0.5,
            flatShading: true
        });
    }
    return materialCache[name];
}

class NPCVehicle {
    constructor(scene, startPos, targetPos, path, speed = 2) {
        this.scene = scene;
        this.path = path;
        this.speed = speed;
        this.currentWaypointIndex = 0;
        this.isReversing = false; // true when going back to start
        this.position = new THREE.Vector3(startPos.x, startPos.y, startPos.z);
        this.carBuilt = false;

        loader.load(
            getPath(),
            (gltf) => {
                const model = gltf.scene;

                const clone = model.clone(true);
                clone.traverse(child => {
                    if(child.isMesh)
                    {
                        child.material = getMaterial(child.material.name);
                        child.castShadow = true;
                        child.receiveShadow = true;
                    }
                })

                this.mesh = clone;
                this.group.add(this.mesh);
                this.mesh.rotation.y = Math.PI / -2;
                this.mesh.position.set(-4.7, 0, 0);
                this.mesh.scale.set(8,8,8);


                this.carBuilt = true;
            }
        )

        this.group = new THREE.Group();
        
        // Set initial position
        if (path && path.length > 0) {
            this.group.position.set(
                path[0].worldPos.x,
                1, // height above ground
                path[0].worldPos.z
            );
        }
        
        this.scene.add(this.group);
        
        // Store start and target for looping
        this.startPos = startPos;
        this.targetPos = targetPos;
    }

    // Update vehicle position along path
    update(deltaTime) {
        if (!this.path || this.path.length < 2) return;

        // Get current and next waypoint
        const currentWaypoint = this.path[this.currentWaypointIndex];
        const nextWaypointIndex = this.currentWaypointIndex + 1;
        
        if (nextWaypointIndex >= this.path.length) {
            // Reached end of path - reverse direction
            this.isReversing = !this.isReversing;
            this.currentWaypointIndex = this.path.length - 2;
            return;
        }

        const nextWaypoint = this.path[nextWaypointIndex];

        // Calculate direction to next waypoint
        const dx = nextWaypoint.worldPos.x - this.group.position.x;
        const dz = nextWaypoint.worldPos.z - this.group.position.z;
        const distance = Math.sqrt(dx * dx + dz * dz);

        // Check if we've reached the next waypoint
        if (distance < 1) {
            if (this.isReversing) {
                this.currentWaypointIndex--;
                if (this.currentWaypointIndex < 0) {
                    // Back at start - go forward again
                    this.isReversing = false;
                    this.currentWaypointIndex = 0;
                }
            } else {
                this.currentWaypointIndex++;
            }
            return;
        }

        // Move toward next waypoint
        const moveDistance = this.speed * deltaTime;
        const normalizedDx = dx / distance;
        const normalizedDz = dz / distance;

        this.group.position.x += normalizedDx * moveDistance;
        this.group.position.z += normalizedDz * moveDistance;

        // Rotate to face direction of movement
        const targetRotation = Math.atan2(dx, dz);
        this.group.rotation.y = targetRotation;

        this.position = {x: this.group.position.x, y: this.group.position.y, z: this.group.position.z};
        //console.log(this.group.name + " Pos: " + this.posiiton.x + " " + this.posiiton.z);
    }

    getPosition() 
    {
        const pos = new THREE.Vector3();          // temp vector – no allocations each frame!
        if(this.mesh) this.mesh.getWorldPosition(pos);          // world‑space position of mesh origin (center)
        return { x: pos.x, y: pos.y, z: pos.z };
    }

    // Remove vehicle from scene
    dispose() {
        this.scene.remove(this.group);
        this.scene.remove(this.mesh);
        //this.mesh.geometry.dispose();
        //this.mesh.material.dispose();
    }
}

class NPCVehicleManager {
    constructor(scene, pathfinder, grid, cellSize, obsSize) {
        this.scene = scene;
        this.pathfinder = pathfinder;
        this.grid = grid;
        this.cellSize = cellSize;
        this.obsSize = obsSize;
        this.vehicles = [];
    }

getRandomDrivablePosition(positionToCheck = null, minDistance = 5) {
    const maxAttempts = 100;
    let attempts = 0;

    // Helper: squared distance (avoids the Math.sqrt call)
    const sqDist = (a, b) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2;

    while (attempts < maxAttempts) {
        // NOTE: `this.grid` is a 2‑D array.  
        // The original code used `cellSize`, which is usually the *size* of a cell,
        // not the number of cells.  To keep things simple we use the actual grid
        // dimensions here; adjust if your data layout differs.
        const x = Math.floor(Math.random() * this.grid.length);
        const z = Math.floor(Math.random() * this.grid[0].length);

        const cell = this.grid[x]?.[z];
        if (cell && cell.placeable) {
            // If a positionToCheck was supplied, enforce the distance rule.
            if (
                positionToCheck &&
                sqDist(cell.position, positionToCheck) < minDistance ** 2
            ) {
                attempts++;
                continue;   // Too close – try another random cell.
            }

            // Found a suitable drivable spot.
            return { x: cell.position.x, y: -0.5, z: cell.position.z };
        }
        attempts++;
    }

    // Fallback: could not find any suitable position after many tries
    return { x: 0, y: 0, z: 0 };
}

    // Spawn a single NPC vehicle with a random destination
    spawnVehicle(speed = 2) {
        const startPos = this.getRandomDrivablePosition();
        const targetPos = this.getRandomDrivablePosition(startPos, 25);

        // Calculate initial direction (random)
        const angle = Math.random() * Math.PI * 2;
        const initialVelocity = {
            x: Math.cos(angle),
            y: 0,
            z: Math.sin(angle)
        };

        // Find path using A* with velocity awareness
        const path = this.pathfinder.findPath(startPos, targetPos, initialVelocity);

        if (!path || path.length < 2) {
            console.warn("Could not find path for NPC vehicle");
            return null;
        }

        // Create the NPC vehicle
        const vehicle = new NPCVehicle(this.scene, startPos, targetPos, path, speed);
        this.vehicles.push(vehicle);
        
        return vehicle;
    }

    // Spawn multiple NPC vehicles
    spawnVehicles(count, speed = 2) {
        for (let i = 0; i < count; i++) {
            this.spawnVehicle(speed);
        }
    }

    // Update all NPC vehicles
    update(deltaTime) {
        this.vehicles.forEach(vehicle => {
            vehicle.update(deltaTime);
        });
    }

    // Remove all NPC vehicles
    clearVehicles() {
        this.vehicles.forEach(vehicle => {
            vehicle.dispose();
        });
        this.vehicles = [];
    }

    // Remove a specific vehicle
    removeVehicle(vehicle) {
        const index = this.vehicles.indexOf(vehicle);
        if (index > -1) {
            vehicle.dispose();
            this.vehicles.splice(index, 1);
        }
    }
}

// Usage Example:
/*
import { AStarPathfinder } from './pathfinding.js';

// Setup pathfinder
const pathfinder = new AStarPathfinder(grid, CELL_SIZE, OBS_SIZE, {
    turnPenalty: 0.5,
    reversePenalty: 3.0,
    forwardBonus: 0.3
});

// Create NPC manager
const npcManager = new NPCVehicleManager(scene, pathfinder, grid, CELL_SIZE, OBS_SIZE);

// Spawn 10 NPC vehicles with speed of 3 units/second
npcManager.spawnVehicles(10, 3);

// In your animation loop
let lastTime = Date.now();

function animate() {
    requestAnimationFrame(animate);
    
    const currentTime = Date.now();
    const deltaTime = (currentTime - lastTime) / 1000; // Convert to seconds
    lastTime = currentTime;
    
    // Update all NPCs
    npcManager.update(deltaTime);
    
    renderer.render(scene, camera);
}

animate();

// To add more vehicles later:
npcManager.spawnVehicle(2.5); // Add one vehicle with speed 2.5

// To clear all NPCs:
// npcManager.clearVehicles();
*/

export { NPCVehicle, NPCVehicleManager };