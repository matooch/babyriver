import { OBS_SIZE, CELL_SIZE } from "../..";
import { GridBlock } from "./pathfinding";

export function initializeGrid(grid, placeable)
{
    // Populate grid
    for (let x = 0; x < CELL_SIZE; x++) 
    {
        grid[x] = [];
        for (let y = 0; y < CELL_SIZE; y++) {
    
            // Example logic: cells ending in 0,1,9 are obstacles
            const _x = x % 10;
            const _y = y % 10;
            const drivable = ((_x === 0 || _x === 1 || _x === 2 || _x === 8 || _x === 9) ||( _y === 0 || _y === 1 || _y === 2 || _y === 8 || _y === 9));
            const placeable = (_x === 0 ) || (_y === 0 );
    
            // Calculate world position of cell center
            const position = {
                x: x * OBS_SIZE - (CELL_SIZE / 2),
                y: 0, // height of obstacle/cell center
                z: y * OBS_SIZE - (CELL_SIZE / 2)
            };
            grid[x][y] = new GridBlock(position, drivable, false, placeable);
            
        }
    }
    
    for(let x = 0; x < grid.length; x++)
    {
        for(let y = 0; y < grid[x].length; y++)
        {
            if(grid[x][y].placeable)
            {
                placeable.push(grid[x][y]);
            }
        }
    }

}

/**
 * Hierarchical Grid Collision Detection
 * Instead of checking all 10,000 cells, only check nearby cells
 */

class HierarchicalGridCollision {
    constructor(grid, cellSize, obsSize) {
        this.grid = grid;
        this.cellSize = cellSize;
        this.obsSize = obsSize;
        this.blockSize = 10; // 10x10 cells per block
    }

    // Convert world position to grid coordinates
    worldToGrid(worldX, worldZ) {
        const gridX = Math.floor((worldX + (this.cellSize / 2)) / this.obsSize);
        const gridZ = Math.floor((worldZ + (this.cellSize / 2)) / this.obsSize);
        return { x: gridX, z: gridZ };
    }

    // Get the larger 10x10 block coordinates
    getBlockCoordinates(gridX, gridZ) {
        return {
            x: Math.floor(gridX / this.blockSize),
            z: Math.floor(gridZ / this.blockSize)
        };
    }

    // Get all grid cells within a radius around a position
    getNearbyGridCells(worldPos, radius) {
        const center = this.worldToGrid(worldPos.x, worldPos.z);
        
        // Calculate how many grid cells the radius covers
        const cellRadius = Math.ceil(radius / this.obsSize) + 1;
        
        const nearbyCells = [];
        
        for (let dx = -cellRadius; dx <= cellRadius; dx++) {
            for (let dz = -cellRadius; dz <= cellRadius; dz++) {
                const gridX = center.x + dx;
                const gridZ = center.z + dz;
                
                // Check bounds
                if (gridX >= 0 && gridX < this.cellSize && 
                    gridZ >= 0 && gridZ < this.cellSize) {
                    nearbyCells.push({ x: gridX, z: gridZ });
                }
            }
        }
        
        return nearbyCells;
    }

    // Get nearby non-drivable blocks for collision checking
    getNearbyObstacles(worldPos, radius) {
        const nearbyCells = this.getNearbyGridCells(worldPos, radius);
        const obstacles = [];
        
        for (const cell of nearbyCells) {
            const block = this.grid[cell.x]?.[cell.z];
            if (block && !block.drivable) {
                obstacles.push(block);
            }
        }
        
        return obstacles;
    }

    // Fast collision check with nearby obstacles
    checkCollision(nextPosition, vehicleRadius) {
        // Only get obstacles within vehicle radius + some margin
        const checkRadius = vehicleRadius + this.obsSize;
        const nearbyObstacles = this.getNearbyObstacles(nextPosition, checkRadius);
        
        const halfSize = this.obsSize / 2;
        
        for (const block of nearbyObstacles) {
            const obstacleMinX = block.position.x - halfSize;
            const obstacleMaxX = block.position.x + halfSize;
            const obstacleMinZ = block.position.z - halfSize;
            const obstacleMaxZ = block.position.z + halfSize;
            
            const closestX = Math.max(obstacleMinX, Math.min(nextPosition.x, obstacleMaxX));
            const closestZ = Math.max(obstacleMinZ, Math.min(nextPosition.z, obstacleMaxZ));
            
            const distX = nextPosition.x - closestX;
            const distZ = nextPosition.z - closestZ;
            const distSq = distX * distX + distZ * distZ;
            
            if (distSq < vehicleRadius * vehicleRadius) {
                return {
                    collision: true,
                    block: block
                };
            }
        }
        
        return { collision: false };
    }

    // Alternative: Check collision with block-level optimization
    checkCollisionBlockLevel(nextPosition, vehicleRadius) {
        const gridPos = this.worldToGrid(nextPosition.x, nextPosition.z);
        const blockPos = this.getBlockCoordinates(gridPos.x, gridPos.z);
        
        // Check current block and adjacent blocks (3x3 blocks)
        const blocksToCheck = [];
        for (let dx = -1; dx <= 1; dx++) {
            for (let dz = -1; dz <= 1; dz++) {
                const blockX = blockPos.x + dx;
                const blockZ = blockPos.z + dz;
                
                // Get all cells in this block
                const startX = blockX * this.blockSize;
                const startZ = blockZ * this.blockSize;
                
                for (let x = 0; x < this.blockSize; x++) {
                    for (let z = 0; z < this.blockSize; z++) {
                        const gridX = startX + x;
                        const gridZ = startZ + z;
                        
                        if (gridX >= 0 && gridX < this.cellSize && 
                            gridZ >= 0 && gridZ < this.cellSize) {
                            const block = this.grid[gridX][gridZ];
                            if (block && !block.drivable) {
                                blocksToCheck.push(block);
                            }
                        }
                    }
                }
            }
        }
        
        // Now check collision with only these blocks
        const halfSize = this.obsSize / 2;
        
        for (const block of blocksToCheck) {
            const obstacleMinX = block.position.x - halfSize;
            const obstacleMaxX = block.position.x + halfSize;
            const obstacleMinZ = block.position.z - halfSize;
            const obstacleMaxZ = block.position.z + halfSize;
            
            const closestX = Math.max(obstacleMinX, Math.min(nextPosition.x, obstacleMaxX));
            const closestZ = Math.max(obstacleMinZ, Math.min(nextPosition.z, obstacleMaxZ));
            
            const distX = nextPosition.x - closestX;
            const distZ = nextPosition.z - closestZ;
            const distSq = distX * distX + distZ * distZ;
            
            if (distSq < vehicleRadius * vehicleRadius) {
                return {
                    collision: true,
                    block: block
                };
            }
        }
        
        return { collision: false };
    }
}

// Pre-computed obstacle cache for even better performance
class CachedGridCollision {
    constructor(grid, cellSize, obsSize) {
        this.grid = grid;
        this.cellSize = cellSize;
        this.obsSize = obsSize;
        this.blockSize = 10;
        
        // Pre-compute obstacle map by blocks
        this.obstacleBlocks = this.buildObstacleCache();
    }

    worldToGrid(worldX, worldZ) {
        const gridX = Math.floor((worldX + (this.cellSize / 2)) / this.obsSize);
        const gridZ = Math.floor((worldZ + (this.cellSize / 2)) / this.obsSize);
        return { x: gridX, z: gridZ };
    }

    getBlockCoordinates(gridX, gridZ) {
        return {
            x: Math.floor(gridX / this.blockSize),
            z: Math.floor(gridZ / this.blockSize)
        };
    }

    // Pre-build obstacle cache organized by blocks
    buildObstacleCache() {
        const cache = new Map();
        
        for (let x = 0; x < this.cellSize; x++) {
            for (let z = 0; z < this.cellSize; z++) {
                const block = this.grid[x][z];
                if (block && !block.drivable) {
                    const blockCoord = this.getBlockCoordinates(x, z);
                    const key = `${blockCoord.x},${blockCoord.z}`;
                    
                    if (!cache.has(key)) {
                        cache.set(key, []);
                    }
                    cache.get(key).push(block);
                }
            }
        }
        
        return cache;
    }

    // Ultra-fast collision check using pre-cached obstacles
    checkCollision(nextPosition, vehicleRadius) {
        const gridPos = this.worldToGrid(nextPosition.x, nextPosition.z);
        const blockPos = this.getBlockCoordinates(gridPos.x, gridPos.z);
        
        const halfSize = this.obsSize / 2;
        
        // Check current block and 8 surrounding blocks
        for (let dx = -1; dx <= 1; dx++) {
            for (let dz = -1; dz <= 1; dz++) {
                const key = `${blockPos.x + dx},${blockPos.z + dz}`;
                const obstacles = this.obstacleBlocks.get(key);
                
                if (!obstacles) continue;
                
                for (const block of obstacles) {
                    const obstacleMinX = block.position.x - halfSize;
                    const obstacleMaxX = block.position.x + halfSize;
                    const obstacleMinZ = block.position.z - halfSize;
                    const obstacleMaxZ = block.position.z + halfSize;
                    
                    const closestX = Math.max(obstacleMinX, Math.min(nextPosition.x, obstacleMaxX));
                    const closestZ = Math.max(obstacleMinZ, Math.min(nextPosition.z, obstacleMaxZ));
                    
                    const distX = nextPosition.x - closestX;
                    const distZ = nextPosition.z - closestZ;
                    const distSq = distX * distX + distZ * distZ;
                    
                    if (distSq < vehicleRadius * vehicleRadius) {
                        return {
                            collision: true,
                            block: block
                        };
                    }
                }
            }
        }
        
        return { collision: false };
    }
}

// Usage in your vehicle update:
/*
// Initialize once (outside vehicle class)
import { CELL_SIZE, OBS_SIZE } from '../..';

const collisionChecker = new CachedGridCollision(grid, CELL_SIZE, OBS_SIZE);
// OR
// const collisionChecker = new HierarchicalGridCollision(grid, CELL_SIZE, OBS_SIZE);

// In your vehicle update method:
update(deltaTime) {
    const forward = new THREE.Vector3();
    this.group.getWorldDirection(forward);
    
    const moveStep = this.speed * deltaTime;
    const nextPosition = this.group.position.clone().addScaledVector(forward, moveStep);
    
    const vehicleRadius = 5; // Adjust based on your vehicle size
    
    // Ultra-fast collision check - only checks ~9-30 blocks instead of 10,000!
    const result = collisionChecker.checkCollision(nextPosition, vehicleRadius);
    
    if (result.collision) {
        this.handleCollision();
        return; // Don't move
    }
    
    // No collision - move normally
    this.group.position.addScaledVector(forward, moveStep);
}
*/

export { HierarchicalGridCollision, CachedGridCollision };



