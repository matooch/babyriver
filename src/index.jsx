import * as THREE from "three";
import { LoadCity } from "./assets/js/BuildingLoader";
import { AStarPathfinder, GridBlock } from "./assets/js/pathfinding";

export const GRID_SIZE = 10;
export const CELL_SIZE = 100;

const OBS_SIZE = CELL_SIZE / GRID_SIZE;

const WIDTH = 1200;
const HEIGHT = 600;

const grid = [];
// Populate grid
for (let x = 0; x < CELL_SIZE; x++) 
{
    grid[x] = [];
    for (let y = 0; y < CELL_SIZE; y++) {

        // Example logic: cells ending in 0,1,9 are obstacles
        const _x = x % 10;
        const _y = y % 10;
        const drivable = ((_x === 0 || _x === 1 || _x === 2 || _x === 8 || _x === 9) ||( _y === 0 || _y === 1 || _y === 2 || _y === 8 || _y === 9));

        // Calculate world position of cell center
        const position = {
            x: x * OBS_SIZE - (CELL_SIZE / 2),
            y: 0, // height of obstacle/cell center
            z: y * OBS_SIZE - (CELL_SIZE / 2)
        };

        grid[x][y] = new GridBlock(position, drivable);
        
    }
}

const pathfinder = new AStarPathfinder(grid, CELL_SIZE, OBS_SIZE);

// Reserve starting area for vehicle (2x2 grid around spawn)
const startGridX = 2;
const startGridZ = 2;

/*
// Helper function to find open spot on grid
function findOpenSpot(minDistance = 5) {
    const attempts = 1000;
    for (let i = 0; i < attempts; i++) {
        const gridX = Math.floor(Math.random() * GRID_SIZE);
        const gridZ = Math.floor(Math.random() * GRID_SIZE);
        
        // Check if this spot and surrounding area is clear
        let isClear = true;
        for (let dx = -1; dx <= 1; dx++) {
            for (let dz = -1; dz <= 1; dz++) {
                const checkX = gridX + dx;
                const checkZ = gridZ + dz;
                if (checkX < 0 || checkX >= GRID_SIZE || 
                    checkZ < 0 || checkZ >= GRID_SIZE || 
                    !grid[checkX][checkZ]) {
                    isClear = false;
                    break;
                }
            }
            if (!isClear) break;
        }
        
        // Check minimum distance from start
        const worldX = (gridX * CELL_SIZE + CELL_SIZE / 2);// + (CELL_SIZE / 2);
        const worldZ = (gridZ * CELL_SIZE + CELL_SIZE / 2);// + (CELL_SIZE / 2);
        const distFromStart = Math.sqrt(
            Math.pow(worldX - startGridX * CELL_SIZE, 2) + 
            Math.pow(worldZ - startGridZ * CELL_SIZE, 2)
        );
        
        if (isClear && distFromStart >= minDistance) {
            return { x: worldX, y: 0, z: worldZ };
        }
    }
    
    // Fallback to far corner if no spot found
    return { 
        x: (GRID_SIZE - 3) * CELL_SIZE, 
        y: 0, 
        z: (GRID_SIZE - 3) * CELL_SIZE 
    };
}*/

function findOpenSpot()
{
    const attempts = 1000;
    for(let i = 0; i < attempts; i++)
    {
        const gridX = Math.floor(Math.random() * grid.length);
        const gridY = Math.floor(Math.random() * grid.length);

        if(grid[gridX][gridY].drivable)
        {
            return grid[gridX][gridY].position;
        }
    }
}

// Find open spots for buildings
const pickupPos = findOpenSpot();
const dropoffPos = findOpenSpot();



// Game state
const gameState = {
    vehicle: {
        position: { x: startGridX * CELL_SIZE + CELL_SIZE / 2, y: 0, z: startGridZ * CELL_SIZE + CELL_SIZE / 2 },
        rotation: 0,
        velocity: { x: 0, y: 0, z: 0 },
        speed: 0,
        powerLevel: 100
    },
    currentDelivery: {
        status: 'going_to_pickup',
        pickupPos: pickupPos,
        dropoffPos: dropoffPos,
        timeLimit: 120,
        reward: 100,
        startTime: Date.now()
    },
    score: 0
};

const keys = {};

// Three.js setup
const canvas = document.getElementById('gameCanvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

//const camera = new THREE.PerspectiveCamera(60, 800 / 400, 0.1, 1000);
//camera.position.set(0, 50, 50);
//camera.lookAt(0, 0, 0);
// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
dirLight.position.set(100, 100, 50);
dirLight.castShadow = true;
dirLight.shadow.camera.left = -80;
dirLight.shadow.camera.right = 80;
dirLight.shadow.camera.top = 80;
dirLight.shadow.camera.bottom = -80;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
scene.add(dirLight);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(WIDTH, HEIGHT);

/*
// Ground
const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(GRID_SIZE * CELL_SIZE, GRID_SIZE * CELL_SIZE),
    new THREE.MeshBasicMaterial({ color: 0x90EE90, side: THREE.DoubleSide })
);


ground.rotation.x = -Math.PI / 2;
ground.position.y = 1;
//ground.position.x = (GRID_SIZE * CELL_SIZE) / 2;
//ground.position.z = (GRID_SIZE * CELL_SIZE) / 2;
//scene.add(ground);


    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length; j++) {
            if(true)
            {
                let color = grid[i][j].drivable ? 0x808080 : 0x880000;
                color = grid[i][j].active ? 0xFFFFFF : color;
                const obstacle = new THREE.Mesh(
                    new THREE.BoxGeometry(9, 1, 9),
                    new THREE.MeshPhongMaterial({ color: color , flatShading: true, })
                );
                // Position at CENTER of grid cell
                //obstacle.position.set(i * OBS_SIZE - (CELL_SIZE / 2), 1, j * OBS_SIZE - (CELL_SIZE / 2));
                obstacle.position.set(grid[i][j].position.x, 1, grid[i][j].position.z);
                scene.add(obstacle);
            }
            
        }
    }
*/

LoadCity(scene);

// Vehicle
const vehicleMesh = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2, 6),
    new THREE.MeshBasicMaterial({ color: 0xff0000 })
);
scene.add(vehicleMesh);

// Construct the camera and make it a child of the vehicle
const camera = new THREE.PerspectiveCamera(60, WIDTH / HEIGHT, 0.1, 1000);
vehicleMesh.add(camera);
camera.position.set(0,3,-10);
camera.rotation.y = Math.PI;

// Pickups
const pickup = new THREE.Mesh(
    new THREE.BoxGeometry(4, 4, 4),
    new THREE.MeshBasicMaterial({ color: 0xffff00 })
);
pickup.position.set(pickupPos.x, 2, pickupPos.z);
scene.add(pickup);

const dropoff = new THREE.Mesh(
    new THREE.BoxGeometry(4, 4, 4),
    new THREE.MeshBasicMaterial({ color: 0x00ff00 })
);
dropoff.position.set(dropoffPos.x, 2, dropoffPos.z);
scene.add(dropoff);

// Input
window.addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

// UI update
function updateGaugeCluster() {
    document.getElementById('speed').textContent = Math.abs(gameState.vehicle.speed).toFixed(1);
    document.getElementById('power').textContent = gameState.vehicle.powerLevel.toFixed(0) + '%';
    document.getElementById('powerBar').style.width = gameState.vehicle.powerLevel + '%';
    
    const target = gameState.currentDelivery?.status === 'going_to_pickup' ? 'Pickup' : 
                    gameState.currentDelivery?.status === 'going_to_dropoff' ? 'Dropoff' : 'None';
    document.getElementById('target').textContent = target;
    
    const timeRemaining = gameState.currentDelivery 
        ? Math.max(0, gameState.currentDelivery.timeLimit - (Date.now() - gameState.currentDelivery.startTime) / 1000)
        : 0;
    document.getElementById('time').textContent = timeRemaining.toFixed(0) + 's';
    
    document.getElementById('score').textContent = gameState.score + ' pts';
}

// Game loop
let lastTime = Date.now();

let doOnce = false;

function spawnObstacle(x, y)
{
    const obstacle = new THREE.Mesh(
            new THREE.BoxGeometry(2, 10, 2),
            new THREE.MeshPhongMaterial({ color: 0xffffff , flatShading: true })
        );
        // Position at CENTER of grid cell
        //obstacle.position.set(i * OBS_SIZE - (CELL_SIZE / 2), 1, j * OBS_SIZE - (CELL_SIZE / 2));
        obstacle.position.set(grid[x][y].position.x, 1, grid[x][y].position.z);
        scene.add(obstacle);

        console.log("spawned at: " + obstacle.position.x + " " + obstacle.position.z);
}

let deliveryStatus = "";

function gameLoop() {
    const currentTime = Date.now();
    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;
    
    const v = gameState.vehicle;
    
    // Input
    const acceleration = 0.5;
    const maxSpeed = 100;
    const turnSpeed = 2;
    
    if (keys['w'] || keys['arrowup']) {
        v.speed = Math.min(v.speed + acceleration, maxSpeed);
    } else if (keys['s'] || keys['arrowdown']) {
        v.speed = Math.max(v.speed - acceleration, -maxSpeed / 2);
    } else {
        v.speed *= 0.95;
    }
    
    if (keys['a'] || keys['arrowleft']) {
        v.rotation += turnSpeed * deltaTime;
    }
    if (keys['d'] || keys['arrowright']) {
        v.rotation -= turnSpeed * deltaTime;
    }
    
    // Calculate new position
    v.velocity.x = Math.sin(v.rotation) * v.speed;
    v.velocity.z = Math.cos(v.rotation) * v.speed;
    
    const newX = v.position.x + v.velocity.x * deltaTime;
    const newZ = v.position.z + v.velocity.z * deltaTime;
    
    // Check collision with obstacles
    const vehicleRadius = 1.5;
    let canMove = true;
    
    // Check if new position is in bounds
    if (newX < (vehicleRadius - (CELL_SIZE / 2)) || newX >= ((GRID_SIZE * CELL_SIZE) - CELL_SIZE / 2 ) - vehicleRadius || 
        newZ <(vehicleRadius - (CELL_SIZE / 2)) || newZ >= ((GRID_SIZE * CELL_SIZE) - CELL_SIZE / 2 )  - vehicleRadius) {
        canMove = false;
    }
    
    // Check all nearby obstacles (3x3 grid around vehicle)
    if (canMove) {

        for (let i = 0; i < grid.length; i++) {
            for (let j = 0; j < grid[i].length; j++) {
                const block = grid[i][j];

                // Only check non-drivable blocks (obstacles)
                if (!block.drivable) {
                    const halfSize = 9 / 2; // half of obstacle size

                    // Obstacle bounds
                    const obstacleMinX = block.position.x - halfSize;
                    const obstacleMaxX = block.position.x + halfSize;
                    const obstacleMinZ = block.position.z - halfSize;
                    const obstacleMaxZ = block.position.z + halfSize;

                    // Find closest point on obstacle to vehicle
                    const closestX = Math.max(obstacleMinX, Math.min(newX, obstacleMaxX));
                    const closestZ = Math.max(obstacleMinZ, Math.min(newZ, obstacleMaxZ));

                    // Distance squared to vehicle
                    const distanceX = newX - closestX;
                    const distanceZ = newZ - closestZ;
                    const distanceSquared = distanceX * distanceX + distanceZ * distanceZ;

                    // Collision check
                    if (distanceSquared < vehicleRadius * vehicleRadius) {
                        canMove = false;
                        break;
                    }
                }
            }
            if (!canMove) break;
        }
        /*
        for (let dx = -1; dx <= 1; dx++) {
            for (let dz = -1; dz <= 1; dz++) {
                const checkX = centerGridX + dx;
                const checkZ = centerGridZ + dz;
                
                // Skip if out of bounds
                if (checkX < 0 || checkX >= GRID_SIZE || 
                    checkZ < 0 || checkZ >= GRID_SIZE) {
                    continue;
                }
                
                // If this cell has an obstacle
                if (!grid[checkX][checkZ]) {
                    // Calculate obstacle bounds (it's a box)
                    const obstacleMinX = checkX * OBS_SIZE - (CELL_SIZE / 2) * 9;
                    const obstacleMaxX = (checkX + 1) * OBS_SIZE - (CELL_SIZE / 2) * 9;
                    const obstacleMinZ = checkZ * OBS_SIZE - (CELL_SIZE / 2) * 9;
                    const obstacleMaxZ = (checkZ + 1) * OBS_SIZE - (CELL_SIZE / 2) * 9;
                    
                    // Check if vehicle circle overlaps with obstacle box
                    const closestX = Math.max(obstacleMinX, Math.min(newX, obstacleMaxX));
                    const closestZ = Math.max(obstacleMinZ, Math.min(newZ, obstacleMaxZ));
                    
                    const distanceX = newX - closestX;
                    const distanceZ = newZ - closestZ;
                    const distanceSquared = distanceX * distanceX + distanceZ * distanceZ;
                    
                    if (distanceSquared < vehicleRadius * vehicleRadius) {
                        canMove = false;
                        break;
                    }
                }
                
            }
            if (!canMove) break;
        }*/
    }
    
    // Update position only if no collision
    if (canMove) {
        v.position.x = newX;
        v.position.z = newZ;
    } else {
        // Stop the vehicle on collision
        v.speed *= 0.5;
    }
    
    // Power
    v.powerLevel = Math.max(0, v.powerLevel - Math.abs(v.speed) * 0.01 * deltaTime);
    
    // Delivery check
    if (gameState.currentDelivery) {
        const target = gameState.currentDelivery.status === 'going_to_pickup' 
            ? gameState.currentDelivery.pickupPos
            : gameState.currentDelivery.dropoffPos;
        
        const distance = Math.sqrt(
            Math.pow(v.position.x - target.x, 2) + 
            Math.pow(v.position.z - target.z, 2)
        );
        
        if (distance < 5) {
            if (gameState.currentDelivery.status === 'going_to_pickup') {
                gameState.currentDelivery.status = 'going_to_dropoff';
            } else {
                gameState.score += gameState.currentDelivery.reward;
                gameState.currentDelivery = null;
            }
        }
    }
    if(gameState.currentDelivery)
    {
        if(deliveryStatus != gameState.currentDelivery.status)
        {
            let _target = gameState.currentDelivery.status === 'going_to_pickup' ? pickup : dropoff;

            setPath(v.position, _target.position);

        }
        

        deliveryStatus = gameState.currentDelivery.status;
    }
    
    // Update scene
    vehicleMesh.position.set(v.position.x, 1, v.position.z);
    vehicleMesh.rotation.y = v.rotation;

    //console.log(v.position.x + " " + v.position.z);
    
    //camera.position.set(v.position.x, 50, v.position.z + 30);
    //camera.position.set(v.position.x, 5, v.position.z + 1);
    //camera.rotation.y = v.rotation;
    //camera.lookAt(v.position.x, 0, v.position.z);
    
    renderer.render(scene, camera);
    updateGaugeCluster();
    requestAnimationFrame(gameLoop);
}

gameLoop();

function setPath(v, g)
{
    console.log(v.x + " " + v.z + " " + g.x + " " + g.z);
    const path = pathfinder.findPath(v, g);

    if (path) {
        console.log("Path found with", path.length, "waypoints");
        path.forEach((waypoint, i) => {

            console.log(`Waypoint ${i}: Grid(${waypoint.gridX}, ${waypoint.gridZ}) World(x:${waypoint.worldPos.x}, z:${waypoint.worldPos.z})`);
            spawnObstacle(waypoint.gridX, waypoint.gridZ);
            //grid[waypoint.gridX][waypoint.gridZ].active = true;
            
        });
        } else {
            console.log("No path found!");
        }
}
