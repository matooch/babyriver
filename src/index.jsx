import * as THREE from "three";
import { LoadCity } from "./assets/js/BuildingLoader";
import { AStarPathfinder, GetPosition, GridBlock } from "./assets/js/pathfinding";
import { BlockDirections } from "./assets/js/blockDirections";
import {Car} from "./assets/js/car";

export const GRID_SIZE = 10;
export const CELL_SIZE = 100;

const OBS_SIZE = CELL_SIZE / GRID_SIZE;

const WIDTH = 1200;
const HEIGHT = 600;

const grid = [];
const placeable = [];

let path;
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

const pathfinder = new AStarPathfinder(grid, CELL_SIZE, OBS_SIZE);
const blockNav = new BlockDirections(GRID_SIZE);

// Reserve starting area for vehicle (2x2 grid around spawn)
const startGridX = 2;
const startGridZ = 2;

function findOpenSpot()
{
    const attempts = 1000;
    for(let i = 0; i < attempts; i++)
    {
        //const gridX = Math.floor(Math.random() * placeable.length);
        //const gridY = Math.floor(Math.random() * placeable.length);
        const value = Math.floor(Math.random() * placeable.length);
        return placeable[value].position;
        /*
        if(grid[gridX][gridY].placeable)
        {
            return grid[gridX][gridY].position;
        }
            */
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

function getCurrentTarget()
{
    if(!gameState.currentDelivery) return;

    return gameState.currentDelivery.status === 'going_to_pickup' ? pickup : dropoff;
}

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


LoadCity(scene);

const car = new Car(
    grid,
    {
        position: {x: startGridX * CELL_SIZE + CELL_SIZE / 2, y: 0, z: startGridZ * CELL_SIZE + CELL_SIZE / 2},
        maxSpeed: 1.0,
    }
);

scene.add(car.getMesh());

// Handle keyboard input
const carKeys = {};
window.addEventListener('keydown', (e) => {
  carKeys[e.key.toLowerCase()] = true;
  car.setInput({
    forward: carKeys['w'] || false,
    backward: carKeys['s'] || false,
    left: carKeys['a'] || false,
    right: carKeys['d'] || false
  });
});

window.addEventListener('keyup', (e) => {
  carKeys[e.key.toLowerCase()] = false;
  car.setInput({
    forward: carKeys['w'] || false,
    backward: carKeys['s'] || false,
    left: carKeys['a'] || false,
    right: carKeys['d'] || false
  });
});

const camera = new THREE.PerspectiveCamera(60, WIDTH / HEIGHT, 0.1, 1000);
scene.add(camera);


// Vehicle
const vehicleMesh = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2, 6),
    new THREE.MeshBasicMaterial({ color: 0xff0000 })
);
scene.add(vehicleMesh);
/*
// Construct the camera and make it a child of the vehicle
const camera = new THREE.PerspectiveCamera(60, WIDTH / HEIGHT, 0.1, 1000);
vehicleMesh.add(camera);
camera.position.set(0,3,-10);
camera.rotation.y = Math.PI;
*/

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

    const navText = blockNav.getNavigationText(path, car.getPosition(), car.getRotation());

    //console.log(navText.current);
    //console.log(navText.next);

    document.querySelector("#direction").textContent = navText.current + ", " + navText.next; 
}

// Game loop
let lastTime = Date.now();

let doOnce = false;

let obstacles = [];

function spawnObstacle(x, y)
{
    const obstacle = new THREE.Mesh(
            new THREE.BoxGeometry(2, 2, 2),
            new THREE.MeshPhongMaterial({ color: 0x0000ff , flatShading: true })
        );
        // Position at CENTER of grid cell
        //obstacle.position.set(i * OBS_SIZE - (CELL_SIZE / 2), 1, j * OBS_SIZE - (CELL_SIZE / 2));
        obstacle.position.set(grid[x][y].position.x, 0, grid[x][y].position.z);
        scene.add(obstacle);

        obstacles.push(obstacle);

        //console.log("spawned at: " + obstacle.position.x + " " + obstacle.position.z);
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

    /*
    // Calculate new position
    v.velocity.x = Math.sin(v.rotation) * v.speed;
    v.velocity.z = Math.cos(v.rotation) * v.speed;
    
    const newX = v.position.x + v.velocity.x * deltaTime;
    const newZ = v.position.z + v.velocity.z * deltaTime;

    */
    
    // Calculate new position
    v.velocity.x = Math.sin(car.getRotation()) * car.getVelocity();
    v.velocity.z = Math.cos(car.getRotation()) * car.getVelocity();
    
    const newX = car.getPosition().x + v.velocity.x * deltaTime;
    const newZ = car.getPosition().z + v.velocity.z * deltaTime;
    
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
    car.powerLevel = Math.max(0, car.powerLevel - Math.abs(car.getVelocity()) * 0.01 * deltaTime);

    car.update(deltaTime);
    
      // Update camera to follow car
    const carPos = car.getPosition();
    const carRot = car.getRotation();

    const forward = new THREE.Vector3(
        -Math.sin(carRot),
        0,
        -Math.cos(carRot)
    );
    camera.position.copy(carPos).addScaledVector(forward, -10);
    /*
    camera.position.x = carPos.x - Math.sin(carRot) * 10;
    camera.position.z = carPos.z - Math.cos(carRot) * 10;
    */
    camera.position.y = carPos.y + 3;
    camera.lookAt(carPos);
    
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
            let _target = getCurrentTarget();

            setPath(carPos, _target.position);

        }
        

        deliveryStatus = gameState.currentDelivery.status;
    }
    
    // Update scene
    //vehicleMesh.position.set(v.position.x, 1, v.position.z);
    //vehicleMesh.rotation.y = v.rotation;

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
    if(g === null) return;
    
    let x = -Math.sin(car.getRotation()) * car.getVelocity();
    let z = -Math.cos(car.getRotation()) * car.getVelocity();
    //console.log(v.x + " " + v.z + " " + g.x + " " + g.z);
    path = pathfinder.findPath(v, g, {x: x, y: 0, z: z});

    if (path) {
       // console.log("Path found with", path.length, "waypoints");

        if(obstacles.length > 0)
        {
            for(let i = obstacles.length; i >= 0; i--)
            {
                scene.remove(obstacles[i]);
            }
            obstacles.length = 0;
        }
        path.forEach((waypoint, i) => {

            //console.log(`Waypoint ${i}: Grid(${waypoint.gridX}, ${waypoint.gridZ}) World(x:${waypoint.worldPos.x}, z:${waypoint.worldPos.z})`);
            spawnObstacle(waypoint.gridX, waypoint.gridZ);
            //grid[waypoint.gridX][waypoint.gridZ].active = true;
            
        });
        } else {
            console.log("No path found!");
        }

    setInterval(() =>
    {
        checkOptimalPath();
    }, 500);
}

function checkOptimalPath()
{
    let closestWaypoint = null;
    let closestIndex = -1;
    let shortestDistSq = Infinity;

    const vehiclePos = car.getPosition();

    if(path)
    {
        path.forEach((waypoint, i) => {
            const wpPos = GetPosition(waypoint.worldPos);
    
            const distSq = wpPos.distanceToSquared(vehiclePos);
    
            if (distSq < shortestDistSq) {
                shortestDistSq = distSq;
                closestIndex = i;
                closestWaypoint = waypoint;
            }
        });

    }
        //console.log(`Waypoint ${i}: Grid(${waypoint.gridX}, ${waypoint.gridZ}) World(x:${waypoint.worldPos.x}, z:${waypoint.worldPos.z})`);

    if(shortestDistSq > 200)
    {
        // find new path;
        let _target = getCurrentTarget()

        setPath(car.getPosition(), _target.position);
    }
}
