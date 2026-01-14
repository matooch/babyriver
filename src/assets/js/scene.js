import * as THREE from "three";
import Car from "./car";
import { grid } from "../..";

const WIDTH = 1200; // Three.js Canvas Window
const HEIGHT = 600;

// Three.js setup
const canvas = document.getElementById('gameCanvas');
export const scene = new THREE.Scene();

const miniMap = document.getElementById("miniMapCanvas");

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);


const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);


export const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
export const rendererMiniMap = new THREE.WebGLRenderer({ canvas: miniMap, antialias: true });

export const camera = new THREE.PerspectiveCamera(60, WIDTH / HEIGHT, 0.1, 1000);
export const cameraMiniMap = new THREE.PerspectiveCamera(60, HEIGHT / HEIGHT, 0.1, 1000);


export function sceneInit()
{
    scene.background = new THREE.Color(0x87ceeb);
    scene.add(ambientLight);

    dirLight.position.set(100, 100, 50);
    dirLight.castShadow = true;
    dirLight.shadow.camera.left = -80;
    dirLight.shadow.camera.right = 80;
    dirLight.shadow.camera.top = 80;
    dirLight.shadow.camera.bottom = -80;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    renderer.setSize(WIDTH, HEIGHT);
    rendererMiniMap.setSize(HEIGHT, HEIGHT);

    camera.layers.enable(0); // default
    camera.layers.enable(1);
    camera.layers.enable(2);
    camera.layers.disable(3);

    scene.add(camera);


    cameraMiniMap.position.set(0, 50, 50);
    cameraMiniMap.lookAt(0, 0, 0);
    // Minimap only sees layer 1
    cameraMiniMap.layers.enable(1);
    cameraMiniMap.layers.enable(3);

    /*
    const bodyGeo = new THREE.BoxGeometry(2, 0.8, 4);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
    const body = new THREE.Mesh(bodyGeo, bodyMat);

    cameraMiniMap.add(body);
    body.position.set(0, 0, -40);
    body.rotation.set(Math.PI / 2, 0, 0);
    //body.layers.set(3);
    */
    
    scene.add(cameraMiniMap);
}