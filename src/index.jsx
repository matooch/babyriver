import * as THREE from "three";

const GRID_SIZE = 20;
const CELL_SIZE = 10;

const WIDTH = 1200;
const HEIGHT = 600;

// Create grid
const grid = [];
for (let i = 0; i < GRID_SIZE; i++) {
    grid[i] = [];
    for (let j = 0; j < GRID_SIZE; j++) {
        grid[i][j] = Math.random() > 0.2;
    }
}

// Reserve starting area for vehicle (2x2 grid around spawn)
const startGridX = 2;
const startGridZ = 2;
for (let dx = -1; dx <= 1; dx++) {
    for (let dz = -1; dz <= 1; dz++) {
        const x = startGridX + dx;
        const z = startGridZ + dz;
        if (x >= 0 && x < GRID_SIZE && z >= 0 && z < GRID_SIZE) {
            grid[x][z] = true; // Make it walkable
        }
    }
}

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
        const worldX = gridX * CELL_SIZE + CELL_SIZE / 2;
        const worldZ = gridZ * CELL_SIZE + CELL_SIZE / 2;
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
}

// Find open spots for buildings
const pickupPos = findOpenSpot(15);
const dropoffPos = findOpenSpot(20);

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
const skyColor = 0xB1E1FF;  // light blue
const groundColor = 0xB97A20;  // brownish orange
const intensity = 1;
const light = new THREE.HemisphereLight(skyColor, groundColor, intensity);
scene.add(light);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(WIDTH, HEIGHT);

// Ground
const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(GRID_SIZE * CELL_SIZE, GRID_SIZE * CELL_SIZE),
    new THREE.MeshBasicMaterial({ color: 0x90EE90, side: THREE.DoubleSide })
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.1;
ground.position.x = (GRID_SIZE * CELL_SIZE) / 2;
ground.position.z = (GRID_SIZE * CELL_SIZE) / 2;
scene.add(ground);

// Obstacles
for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
        if (!grid[i][j]) {
            const obstacle = new THREE.Mesh(
                new THREE.BoxGeometry(CELL_SIZE * 0.9, 2, CELL_SIZE * 0.9),
                new THREE.MeshPhongMaterial({ color: 0x808080, flatShading: true, })
            );
            // Position at CENTER of grid cell
            obstacle.position.set(i * CELL_SIZE + CELL_SIZE / 2, 1, j * CELL_SIZE + CELL_SIZE / 2);
            scene.add(obstacle);
        }
    }
}

// Vehicle
const vehicleMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2, 1, 3),
    new THREE.MeshBasicMaterial({ color: 0xff0000 })
);
scene.add(vehicleMesh);

// Construct the camera and make it a child of the vehicle
const camera = new THREE.PerspectiveCamera(60, WIDTH / HEIGHT, 0.1, 1000);
vehicleMesh.add(camera);
camera.position.set(0,2,-3);
camera.rotation.y = Math.PI;

// Buildings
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
    if (newX < vehicleRadius || newX >= GRID_SIZE * CELL_SIZE - vehicleRadius || 
        newZ < vehicleRadius || newZ >= GRID_SIZE * CELL_SIZE - vehicleRadius) {
        canMove = false;
    }
    
    // Check all nearby obstacles (3x3 grid around vehicle)
    if (canMove) {
        const centerGridX = Math.floor(newX / CELL_SIZE);
        const centerGridZ = Math.floor(newZ / CELL_SIZE);
        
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
                    const obstacleMinX = checkX * CELL_SIZE + CELL_SIZE * 0.05;
                    const obstacleMaxX = (checkX + 1) * CELL_SIZE - CELL_SIZE * 0.05;
                    const obstacleMinZ = checkZ * CELL_SIZE + CELL_SIZE * 0.05;
                    const obstacleMaxZ = (checkZ + 1) * CELL_SIZE - CELL_SIZE * 0.05;
                    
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
        }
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
    
    // Update scene
    vehicleMesh.position.set(v.position.x, 0.5, v.position.z);
    vehicleMesh.rotation.y = v.rotation;
    
    //camera.position.set(v.position.x, 50, v.position.z + 30);
    //camera.position.set(v.position.x, 5, v.position.z + 1);
    //camera.rotation.y = v.rotation;
    //camera.lookAt(v.position.x, 0, v.position.z);
    
    renderer.render(scene, camera);
    updateGaugeCluster();
    
    requestAnimationFrame(gameLoop);
}

gameLoop();