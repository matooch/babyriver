import * as THREE from "three";
import { LoadCity } from "./assets/js/BuildingLoader";
import { AStarPathfinder, GetPosition, GridBlock } from "./assets/js/pathfinding";
import { BlockDirections } from "./assets/js/blockDirections";
import {Car} from "./assets/js/car";
import { initializeGrid } from "./assets/js/grid";
import { sceneInit, scene, renderer, camera, rendererMiniMap, cameraMiniMap } from "./assets/js/scene";
import { Delivery } from "./assets/js/target";
import { updateGaugeCluster } from "./assets/js/hud";
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { PathLineManager } from "./assets/js/pathLine";

export const GRID_SIZE = 10;
export const CELL_SIZE = 100;

export const OBS_SIZE = CELL_SIZE / GRID_SIZE;

export const grid = []; // Grid Array
const placeable = []; // Placeable Grid objects

let pathfinder;

let path; // Active AStar Path for Vehicle to goal
let pathLineManager;

let activeDelivery; // Delivery Class

let line;

function findOpenSpot()
{
    const value = Math.floor(Math.random() * placeable.length);
    return placeable[value].position;
}

function init()
{
    // Setup the Grid
    initializeGrid(grid, placeable);

    // Setup Astar
    // Setup Navigation
    pathfinder = new AStarPathfinder(grid, CELL_SIZE, OBS_SIZE);

    // Setup Three.js elements
    // Canvas, Camera, Scene
    sceneInit();

    pathLineManager = new PathLineManager(scene);
    // Spawn City (Buildings)

    // Spawn Car

    // Setup Keyinputs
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

    setupPickupGoal();
}

// Call this to setup a new Delivery
function setupPickupGoal()
{
    activeDelivery = new Delivery(findOpenSpot(), findOpenSpot(), setPath, onComplete);
}

function onComplete(value)
{
    gameState.score += value;
    activeDelivery = null;

    setupPickupGoal();
}

// Reserve starting area for vehicle (2x2 grid around spawn)
const startGridX = 2;
const startGridZ = 2;


// Game state
const gameState = {
    score: 0
};

const keys = {};




LoadCity(scene);

const car = new Car(
    grid,
    {
        position: {x: startGridX * CELL_SIZE + CELL_SIZE / 2, y: 0, z: startGridZ * CELL_SIZE + CELL_SIZE / 2},
        maxSpeed: 1.0,
    }
);

scene.add(car.getMesh());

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

}

let deliveryStatus = "";

function gameLoop() {
    const currentTime = Date.now();
    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;
    
    // Power
    car.powerLevel = Math.max(0, car.powerLevel - Math.abs(car.getVelocity()) * 1 * deltaTime);

    car.update(deltaTime);
    
    // Update camera to follow car
    const carPos = car.getPosition();
    const carRot = car.getRotation();

    // Compute forward
    const forward = new THREE.Vector3(
        -Math.sin(carRot),
        0,
        -Math.cos(carRot)
    );

    // Desired camera position
    const targetPos = carPos.clone().addScaledVector(forward, -10);
    targetPos.y = carPos.y + 3;

    // Damping factor scaled by deltaTime
    const damping = 5; // bigger = faster catch-up
    const alpha = 1 - Math.exp(-damping * deltaTime); // smooth frame-rate independent lerp

    // Smoothly move camera
    camera.position.lerp(targetPos, alpha);

    // Smoothly look at car
    const targetQuat = new THREE.Quaternion();
    const m = new THREE.Matrix4();
    m.lookAt(camera.position, carPos, camera.up);
    targetQuat.setFromRotationMatrix(m);
    camera.quaternion.slerp(targetQuat, alpha);



    //cameraMiniMap.position.set(carPos.x, 50, carPos.z + 30);

    const height = 200; // camera height
    const distanceBehind = 0; // optional backward offset

    // target position above the car
    const targetPosMini = new THREE.Vector3(
        carPos.x - Math.sin(carRot) * distanceBehind,
        carPos.y + height,
        carPos.z - Math.cos(carRot) * distanceBehind
    );

    // Smoothly move camera
    const dampingMini = 0.1;
    cameraMiniMap.position.lerp(targetPosMini, dampingMini);
    
    // Camera should look straight down at car
    // Rotation: top-down (-X rotation) + rotate around Y to match car heading
    const step = Math.PI / 2;
    const snappedRot = Math.round(carRot / step) * step;
    const targetEuler = new THREE.Euler(
        -Math.PI / 2,   // look straight down
        snappedRot,         // rotate around Y so forward is up
        0,
        'YXZ'           // rotation order important
    );

    const targetQuatMini = new THREE.Quaternion().setFromEuler(targetEuler);

    // Smoothly rotate camera
    cameraMiniMap.quaternion.slerp(targetQuatMini, dampingMini);

    if(activeDelivery) activeDelivery.update(car.getPosition());

    pathLineManager.updatePathLineSmooth(car.getPosition());
    
    renderer.render(scene, camera);
    rendererMiniMap.render(scene, cameraMiniMap);
    updateGaugeCluster(gameState, activeDelivery, car, path);

    

    requestAnimationFrame(gameLoop);
}
init();
gameLoop();

function setPath(g)
{
    if(g === null) return;
    
    let x = -Math.sin(car.getRotation()) * car.getVelocity();
    let z = -Math.cos(car.getRotation()) * car.getVelocity();
    //console.log(v.x + " " + v.z + " " + g.x + " " + g.z);
    path = pathfinder.findPath(car.getPosition(), g, {x: x, y: 0, z: z});

    if (path) {
       // console.log("Path found with", path.length, "waypoints");

        if(line)
        {
            scene.remove(line);
        }

        pathLineManager.createPathLine(path);
        /*
        // points array from your waypoints
        const points = path.map(waypoint => new THREE.Vector3(waypoint.worldPos.x, 2, waypoint.worldPos.z));
        const positions = [];
        points.forEach(p => {
            positions.push(p.x, p.y, p.z);
        });
        const lineGeometry = new LineGeometry();
        lineGeometry.setPositions(positions);

        const lineMaterial = new LineMaterial({
            color: 0x0022ff,
            linewidth: 25, // in world units
        });
        lineMaterial.resolution.set(600, 600); // required

        line = new Line2(lineGeometry, lineMaterial);
        line.computeLineDistances(); // optional for dashed lines
        line.layers.set(3);
        scene.add(line);
        */
        /*

        // create the spline
        const curve = new THREE.CatmullRomCurve3(points);
        curve.closed = false; // change to true if you want a loop

        const curvePoints = curve.getPoints(150); // 50 points along the curve

        if(line)
        {
            scene.remove(line);
            //line.geometry.dispose();
        }

        const geometry = new THREE.BufferGeometry().setFromPoints(curvePoints);
        const material = new THREE.LineBasicMaterial({ color: 0x0022FF });
        line = new THREE.Line(geometry, material);
        scene.add(line);
        */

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
        let _target = activeDelivery.getCurrentTarget();

        setPath(_target.position);
    }
}
