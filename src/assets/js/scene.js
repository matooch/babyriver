import * as THREE from "three";
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import Car from "./car";
import { grid } from "../..";

const WIDTH = 1200; // Three.js Canvas Window
const HEIGHT = 600;

// Three.js setup
const canvas = document.getElementById('gameCanvas');
export const scene = new THREE.Scene();

const miniMap = document.getElementById("miniMapCanvas");

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);


const light = new THREE.DirectionalLight(0xffffff, 2.0);

export const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });

export const composer = new EffectComposer(renderer);

export const rendererMiniMap = new THREE.WebGLRenderer({ canvas: miniMap, antialias: true });

export const camera = new THREE.PerspectiveCamera(60, WIDTH / HEIGHT, 0.1, 1000);
export const cameraMiniMap = new THREE.PerspectiveCamera(60, HEIGHT / HEIGHT, 0.1, 1000);

const loader = new THREE.TextureLoader();
const bg = loader.load('/assets/images/skybox.jpg');


export function sceneInit()
{
    scene.background = new THREE.Color(0x87ceeb);
    //bg.colorSpace = THREE.SRGBColorSpace;
    //bg.mapping = THREE.EquirectangularReflectionMapping;

    //scene.background = bg;
    scene.fog = new THREE.Fog(0x87CEEB, 100, 300);
    scene.add(ambientLight);

    light.castShadow = true;
    light.position.set(-250, 800, -850);
    light.target.position.set(-550, 40, -450);
    scene.add(light.target);
    
    light.shadow.bias = -0.004;
    light.shadow.mapSize.set(4096, 4096);
    
    scene.add(light);

    const cam = light.shadow.camera;
    cam.near = 1;
    cam.far = 2000;
    cam.left = -1500;
    cam.right = 1500;
    cam.top = 1500;
    cam.bottom = -1500;

    renderer.setSize(WIDTH, HEIGHT);
    rendererMiniMap.setSize(HEIGHT, HEIGHT);

    renderer.shadowMap.enabled = true;

    camera.layers.enable(0); // default
    camera.layers.enable(1);
    camera.layers.enable(2);
    camera.layers.disable(3);

    scene.add(camera);
    //composer.addPass(new RenderPass(scene, camera));

    // 3. Configure bloom
    const bloomParams = {
        strength: 0.3,  // intensity of glow
        radius: 0.1,    // how far glow spreads
        threshold: 0.5  // only pixels brighter than this glow
    };

    const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(WIDTH, HEIGHT),
        bloomParams.strength,
        bloomParams.radius,
        bloomParams.threshold
    );
    //composer.addPass(bloomPass);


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