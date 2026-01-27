import * as THREE from "three";
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { LoadCity } from "./assets/js/BuildingLoader";
import { AStarPathfinder, GetPosition, GridBlock } from "./assets/js/pathfinding";
import { BlockDirections } from "./assets/js/blockDirections";
import {Car} from "./assets/js/car";
import { initializeGrid } from "./assets/js/grid";
import { sceneInit, scene, renderer, camera, rendererMiniMap, cameraMiniMap } from "./assets/js/scene";
import { Delivery } from "./assets/js/delivery";
import { updateGaugeCluster } from "./assets/js/hud";
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import { PathLineManager } from "./assets/js/pathLine";
import { NPCVehicleManager } from "./assets/js/npcVehicle";
import { VehicleCollisionManager } from "./assets/js/collisionManager";
import { RiveElement } from "./assets/js/riveElement";
import { StartGameTarget } from "./assets/js/gameStartToken";
import { PickupManager } from "./assets/js/pickup";

//export let isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

export const isTouchDevice = () => {
  // Check if the new API is supported
  if (navigator.userAgentData) {
    return navigator.userAgentData.mobile;
  }
  
  // Fallback for Safari/Firefox (see Solution 3)
  return /Mobi|Android/i.test(navigator.userAgent);
};

if (isTouchDevice()) {
  console.log("Mobile device detected via Client Hints");
}

export const GRID_SIZE = 10;
export const CELL_SIZE = GRID_SIZE * 10;

export const OBS_SIZE = CELL_SIZE / GRID_SIZE;

export const grid = []; // Grid Array
const placeable = []; // Placeable Grid objects

let pathfinder;

let path; // Active AStar Path for Vehicle to goal
let pathLineManager;

export let activeDelivery; // Delivery Class

let car;
const carKeys = {};

let npcManager;
let collisionManager;
let pickupManager;

let line;

let startGameTarget;

let isGameReady = false;

const loadingScreen = document.getElementById('loadingScreen');
const progressBar   = document.getElementById('progressBar');

export let gaugeCluster;
export let scoreCounter;

let progressValue = 0;
let progressMax = 1;

// Reserve starting area for vehicle (2x2 grid around spawn)
const startGridX = 2;
const startGridZ = 2;
const startPosition = {x: startGridX * CELL_SIZE + CELL_SIZE / 2, y: -0.8, z: startGridZ * CELL_SIZE + CELL_SIZE / 2};

function updateOverallProgress() {

  // compute weighted average

  progressBar.style.width = `${Math.round(progressValue * 70)}%`;

}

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
    LoadCity(scene);

    const groundMat = new THREE.MeshStandardMaterial({ color: 0x888888 });
    const ground    = new THREE.Mesh(new THREE.PlaneGeometry(200,200), groundMat);
    ground.rotation.x = -Math.PI/2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    //scene.add(ground);
    // Spawn Car

    car = new Car(
        grid,
        {
            position: startPosition,
            maxSpeed: 1.0,
        }
    );

    scene.add(car.getMesh());

    // Spawn NPC Cars
    // Create NPC manager
    npcManager = new NPCVehicleManager(scene, pathfinder, grid, CELL_SIZE, OBS_SIZE);
    collisionManager = new VehicleCollisionManager(50); // 50 unit grid cells
    
    // Set up player vehicle
    collisionManager.setPlayerVehicle(car, 2); // radius = 5

    pickupManager = new PickupManager(scene, grid, CELL_SIZE, OBS_SIZE, car, () => car.setPowerLevel(20));

    // setup rive cluster
    gaugeCluster = new RiveElement("assets/rive/grid_runner_gauge.riv", "riveCluster");
    scoreCounter = new RiveElement("assets/rive/grid_runner_score.riv", "riveScore");

    // Setup Keyinputs
    // Handle keyboard input
    // Original keyboard support
    window.addEventListener('keydown', (e) => {
        carKeys[e.key.toLowerCase()] = true;
        updateCarInput();
    });
    
    window.addEventListener('keyup', (e) => {
        carKeys[e.key.toLowerCase()] = false;
        updateCarInput();
    });

        // MOBILE BUTTON CONTROLS
    // Touch start - set key as pressed
    document.getElementById('btnW').addEventListener('touchstart', (e) => {
        e.preventDefault();
        carKeys['w'] = true;
        updateCarInput();
    });

    document.getElementById('btnA').addEventListener('touchstart', (e) => {
        e.preventDefault();
        carKeys['a'] = true;
        updateCarInput();
    });

    document.getElementById('btnS').addEventListener('touchstart', (e) => {
        e.preventDefault();
        carKeys['s'] = true;
        updateCarInput();
    });

    document.getElementById('btnD').addEventListener('touchstart', (e) => {
        e.preventDefault();
        carKeys['d'] = true;
        updateCarInput();
    });

    // Touch end - release key
    document.getElementById('btnW').addEventListener('touchend', (e) => {
        e.preventDefault();
        carKeys['w'] = false;
        updateCarInput();
    });

    document.getElementById('btnA').addEventListener('touchend', (e) => {
        e.preventDefault();
        carKeys['a'] = false;
        updateCarInput();
    });

    document.getElementById('btnS').addEventListener('touchend', (e) => {
        e.preventDefault();
        carKeys['s'] = false;
        updateCarInput();
    });

    document.getElementById('btnD').addEventListener('touchend', (e) => {
        e.preventDefault();
        carKeys['d'] = false;
        updateCarInput();
    });

    document.getElementById("control").style.display = isTouchDevice() ? "grid" : "none";

    //setupPickupGoal();
    startGameTarget = new StartGameTarget(car, scene, startGameLoop, setPath);
}

function updateCarInput() {
    car.setInput({
        forward: carKeys['w'] || false,
        backward: carKeys['s'] || false,
        left: carKeys['a'] || false,
        right: carKeys['d'] || false
    });
}

function startGameLoop()
{
    // Spawn 10 NPC vehicles with speed of 3 units/second
    npcManager.spawnVehicles(20, 20);
    // Initialize collision manager

    // Add NPC vehicles
    npcManager.vehicles.forEach((vehicle, index) => {
        collisionManager.addVehicle(`npc_${index}`, vehicle, 5);
    });
    setupPickupGoal();

    pickupManager.loop();
}

// Call this to setup a new Delivery
function setupPickupGoal()
{
    activeDelivery = new Delivery(findOpenSpot(), findOpenSpot(), setPath, onPackagePickup, onComplete);
    gameState.objective = "Go to package for pickup.";

    if(gameState.score > 0 && (gameState.score / 100) % 3 === 0)
    {
        // increase the difficulty
        gameState.difficulty++;
        npcManager.clearVehicles();
        collisionManager.clear();
        npcManager.spawnVehicles(20 + (10 * gameState.difficulty), 20 + (5 * gameState.difficulty));
        npcManager.vehicles.forEach((vehicle, index) => {
            collisionManager.addVehicle(`npc_${index}`, vehicle, 5);
        });
    }
}

function onComplete(value)
{
    gameState.score += value;
    scoreCounter.setNumber("points", gameState.score);
    activeDelivery = null;
    car.packageHealth = 0;

    setupPickupGoal();
}
function onPackagePickup()
{
    car.packageHealth = 100;
    gameState.objective = "Deliver package to dropoff.";
}

const canvas = document.getElementById('gameCanvas');
function resizeThree() {
    // Canvas *display* size (what CSS gave us)
    const width  = canvas.clientWidth;
    const height = canvas.clientHeight;

    // Tell Three.js to render at that pixel resolution
    renderer.setSize(width, height, false);   // `false` → do NOT touch DOM

    // Update camera aspect ratio
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
}

// ------------------------------------------------------------
// 3️⃣ Use ResizeObserver on the *wrapper* (the first grid row)
const wrapper = document.querySelector('.canvas-wrapper');
new ResizeObserver(() => resizeThree()).observe(wrapper);

// Also update once at start
resizeThree();


// Game state
const gameState = {
    difficulty: 0,
    score: 0,
    objective: "Drive to starting pad to begin",
    causeOfEnd: "You ran out of battery"
};

const startGameButton = document.querySelector("#start-game");
const introScreen = document.querySelector("#introPanel");
startGameButton.addEventListener("click", () => {
    exitIntroScreen();
});

let isGamePlay = false;
function exitIntroScreen()
{
    isGamePlay = true;
    introScreen.classList.add("hidden");

}

// Game loop
let lastTime = Date.now();
let isGameOver = false;

function gameLoop() {
    
    const currentTime = Date.now();
    const deltaTime = (currentTime - lastTime) / 1000;
    lastTime = currentTime;

    if(!isGameReady)
    {
        if(progressValue <= progressMax)
        {
            updateOverallProgress();
            progressValue += deltaTime;
        }
        else
        {
            isGameReady = true;
            setTimeout(disableLoadingScreen, 500);
        }
        requestAnimationFrame(gameLoop);
        return;
    } 
    if(startGameTarget) startGameTarget.update();

    // Power
    car.powerLevel = Math.max(0, car.powerLevel - Math.abs(car.getVelocity()) * 1 * deltaTime);
    if(!isGameOver && (car.powerLevel <= 0 || car.health <= 0))
    {
        if(car.powerLevel <= 0)
        {
            gameState.causeOfEnd = "You ran out of battery.";
        }
        else if(car.health <= 0)
        {
            gameState.causeOfEnd = "You car fell apart.";
        }
        // else if for other game ends
        // setTimeout end game loop
        // give a momeent of potential 0 before player dies
        setTimeout(endGameLoop(), 2000);
    }

    if(isGamePlay)
    {
        car.update(deltaTime);

    }

    npcManager.update(deltaTime);

    pickupManager.update();

    // Check for collisions (very fast even with 100+ vehicles)
    if (collisionManager.isPlayerColliding()) {
        
        // Get detailed collision info
        const collisionInfo = collisionManager.getPlayerCollisionInfo();
        if (collisionInfo) {        
            // Handle collision (play sound, show effect, etc.)
            car.handleCollision(collisionInfo);
        }
    }
    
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
    const zDistance = lerp(-40, -40, car.getVelocity());
    const targetPos = carPos.clone().addScaledVector(forward, -70);
    targetPos.y = carPos.y + 50; //lerp(30, 30, car.getVelocity())

    // Damping factor scaled by deltaTime
    const damping = 10; // bigger = faster catch-up
    const alpha = 1 - Math.exp(-damping * deltaTime); // smooth frame-rate independent lerp

    // Smoothly move camera
    camera.position.lerp(targetPos, alpha);

    // Smoothly look at car
    const targetQuat = new THREE.Quaternion();
    const m = new THREE.Matrix4();
    m.lookAt(camera.position, car.getLookAt(), camera.up);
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
        (-Math.PI / 2) + .3,   // look straight down
        snappedRot,         // rotate around Y so forward is up
        0,
        'YXZ'           // rotation order important
    );

    const targetQuatMini = new THREE.Quaternion().setFromEuler(targetEuler);

    // Smoothly rotate camera
    cameraMiniMap.quaternion.slerp(targetQuatMini, dampingMini);

    if(activeDelivery) activeDelivery.update(car.getPosition(), deltaTime);

    pathLineManager.updatePathLineSmooth(car.getPosition());
    
    renderer.render(scene, camera);
    //composer.render();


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

    if(shortestDistSq > 500)
    {
        // find new path;
        let _target = activeDelivery ? activeDelivery.getCurrentTarget() : startGameTarget.getItem();

        setPath(_target.position);
    }
}

function lerp(start, end, t) {
  return start + t * (end - start);
}


function disableLoadingScreen()
{
    loadingScreen.classList.add("hidden");
}

const gameOverScreen = document.querySelector("#gameOverScreen");
const finalScore = document.querySelector("#finalScore");
const restartButton = document.querySelectorAll(".restartButton");
const endGameCause = document.querySelector("#endGameCause");

restartButton.forEach((button) => {
    button.addEventListener("click", () =>
{
    restartGame();
});
});


function endGameLoop()
{
    gameOverScreen.classList.add("visible");
    finalScore.textContent = "Final Score: " + gameState.score;
    endGameCause.textContent = gameState.causeOfEnd;
    isGameOver = true;
}

function restartGame()
{
    gameOverScreen.classList.remove("visible");
    car.setPosition(startPosition.x, startPosition.y, startPosition.z);
    car.resetVehicle();
    npcManager.clearVehicles();
    startGameTarget.clear();
    collisionManager.clear();
    pickupManager.clear();
    gameState.score = 0;
    scoreCounter.setNumber("points", gameState.score);
    gameState.objective = "Drive to starting pad to begin";
    isGameOver = false;
    if(activeDelivery) activeDelivery.cleanUp();
    startGameTarget = new StartGameTarget(car, scene, startGameLoop, setPath);
}

