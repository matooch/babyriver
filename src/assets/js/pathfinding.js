export class GridBlock {
    constructor(position, drivable, active = false, placeable = false) {
        this.position = position; // THREE.Vector3 or {x, y, z}
        this.drivable = drivable; // true if vehicle can drive here
        this.active = active;
        this.placeable = placeable;
    }
}

class PathNode {
    constructor(x, y, parent = null) {
        this.x = x;
        this.y = y;
        this.parent = parent;
        this.g = 0; // cost from start
        this.h = 0; // heuristic cost to goal
        this.f = 0; // total cost (g + h)
    }
}

export class AStarPathfinder {
    constructor(grid, cellSize, obsSize) {
        this.grid = grid;
        this.cellSize = cellSize;
        this.obsSize = obsSize;
    }

    // Convert Three.js world position (x, z) to grid coordinates
    worldToGrid(worldPos) {
        const gridX = Math.floor((worldPos.x + (this.cellSize / 2)) / this.obsSize);
        const gridZ = Math.floor((worldPos.z + (this.cellSize / 2)) / this.obsSize);
        return { x: gridX, y: gridZ };
    }


    // Convert grid coordinates to Three.js world position (x, z plane)
    gridToWorld(gridX, gridZ) {
        return {
            x: this.grid[gridX][gridZ].position.x, //gridX * this.obsSize - (this.cellSize * this.obsSize / 2),
            y: 0, // Y is vertical in Three.js, so keep at ground level
            z: this.grid[gridX][gridZ].position.z, //gridZ * this.obsSize - (this.cellSize * this.obsSize / 2)
        };
    }

    // Check if grid coordinates are valid and drivable
    isValid(x, y) {
        return x >= 0 && x < this.cellSize && 
               y >= 0 && y < this.cellSize && 
               this.grid[x] && this.grid[x][y] && 
               this.grid[x][y].placeable;
    }

    // Calculate Manhattan distance heuristic
    heuristic(x1, y1, x2, y2) {
        return Math.abs(x1 - x2) + Math.abs(y1 - y2);
    }

    // Get 8-directional neighbors (including diagonals)
    getNeighbors(x, y) {
        const neighbors = [];
        const directions = [
            { dx: -1, dy: 0, cost: 1 },   // left
            { dx: 1, dy: 0, cost: 1 },    // right
            { dx: 0, dy: -1, cost: 1 },   // up
            { dx: 0, dy: 1, cost: 1 },    // down
            { dx: -1, dy: -1, cost: 1.414 }, // diagonal up-left
            { dx: 1, dy: -1, cost: 1.414 },  // diagonal up-right
            { dx: -1, dy: 1, cost: 1.414 },  // diagonal down-left
            { dx: 1, dy: 1, cost: 1.414 }    // diagonal down-right
        ];

        for (const dir of directions) {
            const nx = x + dir.dx;
            const ny = y + dir.dy;
            
            if (this.isValid(nx, ny)) {
                // For diagonal moves, check if both adjacent cells are drivable
                // to prevent cutting corners through obstacles
                if (dir.cost > 1) {
                    const adjacentValid = this.isValid(x + dir.dx, y) && 
                                        this.isValid(x, y + dir.dy);
                    if (!adjacentValid) continue;
                }
                neighbors.push({ x: nx, y: ny, cost: dir.cost });
            }
        }
        return neighbors;
    }

    // Main A* pathfinding algorithm
    findPath(startWorldPos, goalWorldPos) {
        const start = this.findStartPosition(startWorldPos);
        const goal = this.worldToGrid(goalWorldPos);

        // Validate start and goal positions
        if (!this.isValid(start.x, start.y)) {
            console.error("Start position is not drivable:", start);
            return null;
        }
        if (!this.isValid(goal.x, goal.y)) {
            console.error("Goal position is not drivable:", goal);
            return null;
        }

        const openSet = [];
        const closedSet = new Set();
        const startNode = new PathNode(start.x, start.y);
        startNode.h = this.heuristic(start.x, start.y, goal.x, goal.y);
        startNode.f = startNode.h;
        openSet.push(startNode);

        // Keep track of best cost to reach each node
        const gScore = {};
        gScore[`${start.x},${start.y}`] = 0;

        while (openSet.length > 0) {
            // Find node with lowest f score
            openSet.sort((a, b) => a.f - b.f);
            const current = openSet.shift();

            // Check if we reached the goal
            if (current.x === goal.x && current.y === goal.y) {
                return this.reconstructPath(current);
            }

            const currentKey = `${current.x},${current.y}`;
            closedSet.add(currentKey);

            // Check all neighbors
            const neighbors = this.getNeighbors(current.x, current.y);
            for (const neighbor of neighbors) {
                const neighborKey = `${neighbor.x},${neighbor.y}`;
                
                if (closedSet.has(neighborKey)) continue;

                const tentativeG = current.g + neighbor.cost;

                // Check if this path to neighbor is better
                if (gScore[neighborKey] === undefined || tentativeG < gScore[neighborKey]) {
                    gScore[neighborKey] = tentativeG;
                    
                    const neighborNode = new PathNode(neighbor.x, neighbor.y, current);
                    neighborNode.g = tentativeG;
                    neighborNode.h = this.heuristic(neighbor.x, neighbor.y, goal.x, goal.y);
                    neighborNode.f = neighborNode.g + neighborNode.h;

                    // Remove old version if exists
                    const existingIndex = openSet.findIndex(n => n.x === neighbor.x && n.y === neighbor.y);
                    if (existingIndex !== -1) {
                        openSet.splice(existingIndex, 1);
                    }
                    
                    openSet.push(neighborNode);
                }
            }
        }

        // No path found
        console.warn("No path found from", start, "to", goal);
        return null;
    }

    // Reconstruct path from goal to start
    reconstructPath(goalNode) {
        const path = [];
        let current = goalNode;
        
        while (current !== null) {
            // Note: current.y is the grid's Z coordinate in Three.js world space
            path.unshift({
                gridX: current.x,
                gridZ: current.y,
                worldPos: this.gridToWorld(current.x, current.y)
            });
            current = current.parent;
        }
        
        return path;
    }

    findStartPosition(worldPos)
    {
        const start = this.worldToGrid(worldPos);

        let best = null;
        let bestDistSq = Infinity;

        const maxRadius = this.cellSize; // safety cap

        for (let radius = 0; radius <= maxRadius; radius++) {
            for (let dx = -radius; dx <= radius; dx++) {
                for (let dy = -radius; dy <= radius; dy++) {

                    // only check the outer ring
                    if (Math.abs(dx) !== radius && Math.abs(dy) !== radius) continue;

                    const x = start.x + dx;
                    const y = start.y + dy;

                    if (!this.isValid(x, y)) continue;

                    const cellPos = this.grid[x][y].position;

                    const distSq =
                        (cellPos.x - worldPos.x) ** 2 +
                        (cellPos.z - worldPos.z) ** 2;

                    if (distSq < bestDistSq) {
                        bestDistSq = distSq;
                        best = { x, y };
                    }
                }
            }

            // stop early as soon as something is found
            if (best) break;
        }

        return best;
    }
}

export function GetPosXZ(position)
{
    return { x: position.x, z: position.z };
}

export function GetPosition(worldPos)
{
    return new THREE.Vector3(
        worldPos.x,
        0,
        worldPos.z
    );
}