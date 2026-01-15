/**
 * Optimized Vehicle Collision Detection System
 * Designed for 100+ vehicles with minimal performance impact
 */

class VehicleCollisionManager {
    constructor(gridSize = 50) {
        this.gridSize = gridSize; // Size of each spatial grid cell
        this.spatialGrid = new Map(); // Spatial partitioning grid
        this.vehicles = new Map(); // vehicleId -> vehicle data
        this.playerVehicle = null;
    }

    // Register the player vehicle
    setPlayerVehicle(vehicle, radius = 5) {
        this.playerVehicle = {
            id: 'player',
            position: vehicle.getPosition(),
            radius: radius,
            object: vehicle
        };
    }

    // Add an NPC vehicle to the system
    addVehicle(id, vehicle, radius = 4) {
        this.vehicles.set(id, {
            id: id,
            position: vehicle.getPosition(),
            radius: radius,
            object: vehicle
        });
    }

    // Remove a vehicle from the system
    removeVehicle(id) {
        this.vehicles.delete(id);
    }

    // Get grid cell coordinates for a position
    getGridCell(x, z) {
        return {
            x: Math.floor(x / this.gridSize),
            z: Math.floor(z / this.gridSize)
        };
    }

    // Get grid key from cell coordinates
    getGridKey(cellX, cellZ) {
        return `${cellX},${cellZ}`;
    }

    // Update spatial grid with all vehicle positions
    updateSpatialGrid() {
        // Clear previous grid
        this.spatialGrid.clear();

        // Add all NPC vehicles to grid
        for (const [id, vehicle] of this.vehicles) {
            const cell = this.getGridCell(vehicle.object.getPosition().x, vehicle.object.getPosition().z);
            const key = this.getGridKey(cell.x, cell.z);
            
            if (!this.spatialGrid.has(key)) {
                this.spatialGrid.set(key, []);
            }
            this.spatialGrid.get(key).push(vehicle);
        }
    }

    // Get nearby vehicles from spatial grid (only check adjacent cells)
    getNearbyVehicles(position) {
        const cell = this.getGridCell(position.x, position.z);
        const nearby = [];

        // Check 3x3 grid around the position
        for (let dx = -1; dx <= 1; dx++) {
            for (let dz = -1; dz <= 1; dz++) {
                const key = this.getGridKey(cell.x + dx, cell.z + dz);
                const cellVehicles = this.spatialGrid.get(key);
                
                if (cellVehicles) {
                    nearby.push(...cellVehicles);
                }
            }
        }

        return nearby;
    }

    // Fast circle-circle collision check
    checkCollision(pos1, radius1, pos2, radius2) {
        const dx = pos2.x - pos1.x;
        const dz = pos2.z - pos1.z;
        const distanceSquared = dx * dx + dz * dz;
        const minDistance = radius1 + radius2;
        const minDistanceSquared = minDistance * minDistance;

        return distanceSquared < minDistanceSquared;
    }

    // Check if player collides with any NPC vehicles
    checkPlayerCollisions() {
        if (!this.playerVehicle){ console.log("No Vehicle"); return null;}

        // Update spatial grid
        this.updateSpatialGrid();

        // Get only nearby vehicles
        const nearbyVehicles = this.getNearbyVehicles(this.playerVehicle.object.getPosition());
        //console.log(this.playerVehicle.object.getPosition());
        // Check collisions only with nearby vehicles
        for (const vehicle of nearbyVehicles) {
            if (this.checkCollision(
                this.playerVehicle.object.getPosition(),
                this.playerVehicle.radius,
                vehicle.object.getPosition(),
                vehicle.radius
            )) {
                return {
                    type: 'player-npc',
                    player: this.playerVehicle,
                    npc: vehicle
                };
            }
        }

        return null;
    }

    // Check all vehicle-to-vehicle collisions (for NPC-NPC collisions)
    checkAllCollisions() {
        this.updateSpatialGrid();
        const collisions = [];

        // Check player collisions
        const playerCollision = this.checkPlayerCollisions();
        if (playerCollision) {
            collisions.push(playerCollision);
        }

        // Check NPC-NPC collisions
        for (const [id, vehicle] of this.vehicles) {
            const nearbyVehicles = this.getNearbyVehicles(vehicle.object.getPosition());
            for (const otherVehicle of nearbyVehicles) {
                // Don't check vehicle against itself
                if (vehicle.id === otherVehicle.id) continue;
                
                // Avoid duplicate collision pairs
                if (vehicle.id > otherVehicle.id) continue;

                if (this.checkCollision(
                    vehicle.object.getPosition(),
                    vehicle.radius,
                    otherVehicle.object.getPosition(),
                    otherVehicle.radius
                )) {
                    collisions.push({
                        type: 'npc-npc',
                        vehicle1: vehicle,
                        vehicle2: otherVehicle
                    });
                }
            }
        }

        return collisions;
    }

    // Simple version: just check if player hit anything
    isPlayerColliding() {
        return this.checkPlayerCollisions() !== null;
    }

    // Get collision info with details
    getPlayerCollisionInfo() {
        const collision = this.checkPlayerCollisions();
        if (!collision) return null;

        const dx = collision.npc.object.position.x - collision.player.object.getPosition().x;
        const dz = collision.npc.object.position.z - collision.player.object.getPosition().z;
        const distance = Math.sqrt(dx * dx + dz * dz);
        const overlap = (collision.player.radius + collision.npc.radius) - distance;

        return {
            npcId: collision.npc.id,
            npcVehicle: collision.npc.object,
            distance: distance,
            overlap: overlap,
            direction: {
                x: dx / distance,
                z: dz / distance
            }
        };
    }

    // Clear all vehicles
    clear() {
        this.vehicles.clear();
        this.spatialGrid.clear();
        this.playerVehicle = null;
    }
}

// Usage Example:
/*
// Initialize collision manager
const collisionManager = new VehicleCollisionManager(50); // 50 unit grid cells

// Set up player vehicle
collisionManager.setPlayerVehicle(playerVehicle, 5); // radius = 5

// Add NPC vehicles
npcVehicles.forEach((vehicle, index) => {
    collisionManager.addVehicle(`npc_${index}`, vehicle, 5);
});

// In your animation/update loop
function animate() {
    requestAnimationFrame(animate);
    
    // Update vehicle positions...
    
    // Check for collisions (very fast even with 100+ vehicles)
    if (collisionManager.isPlayerColliding()) {
        console.log("Player hit something!");
        
        // Get detailed collision info
        const collisionInfo = collisionManager.getPlayerCollisionInfo();
        if (collisionInfo) {
            console.log(`Hit vehicle ${collisionInfo.npcId}`);
            console.log(`Overlap: ${collisionInfo.overlap.toFixed(2)} units`);
            
            // Handle collision (play sound, show effect, etc.)
            handleCollision(collisionInfo);
        }
    }
    
    renderer.render(scene, camera);
}

// Optional: Check all collisions including NPC-NPC
function checkAllVehicleCollisions() {
    const allCollisions = collisionManager.checkAllCollisions();
    
    allCollisions.forEach(collision => {
        if (collision.type === 'player-npc') {
            console.log("Player hit NPC:", collision.npc.id);
        } else if (collision.type === 'npc-npc') {
            console.log("NPC collision:", collision.vehicle1.id, "vs", collision.vehicle2.id);
        }
    });
}

// Remove vehicle when destroyed
collisionManager.removeVehicle('npc_5');
*/

// Alternative: Simple distance-based collision without spatial grid
// Use this if you have fewer vehicles (< 20-30)
class SimpleCollisionDetector {
    static checkPlayerCollision(playerPos, playerRadius, vehicles, vehicleRadius = 5) {
        for (const vehicle of vehicles) {
            const dx = vehicle.object.getPosition().x - playerPos.x;
            const dz = vehicle.object.getPosition().z - playerPos.z;
            const distanceSquared = dx * dx + dz * dz;
            const minDistance = playerRadius + vehicleRadius;
            
            if (distanceSquared < minDistance * minDistance) {
                return {
                    vehicle: vehicle,
                    distance: Math.sqrt(distanceSquared)
                };
            }
        }
        return null;
    }
}

// Simple usage:
/*
const collision = SimpleCollisionDetector.checkPlayerCollision(
    playerVehicle.position,
    5, // player radius
    npcVehicles,
    5  // npc radius
);

if (collision) {
    console.log("Hit vehicle at distance:", collision.distance);
}
*/

export { VehicleCollisionManager, SimpleCollisionDetector };