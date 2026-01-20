import * as THREE from "three";
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { SAOPass } from 'three/examples/jsm/postprocessing/SAOPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import Car from "./car";
import { grid } from "../..";

const WIDTH = 1200 * 2; // Three.js Canvas Window
const HEIGHT = 600 * 2;

// Three.js setup
const canvas = document.getElementById('gameCanvas');
export const scene = new THREE.Scene();

const miniMap = document.getElementById("miniMapCanvas");

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);

export const light = new THREE.DirectionalLight(0xffffff, 1.0);

export const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });

export const composer = new EffectComposer(renderer);

export const rendererMiniMap = new THREE.WebGLRenderer({ canvas: miniMap, antialias: true });

export const camera = new THREE.PerspectiveCamera(60, WIDTH / HEIGHT, 0.1, 1000);
export const cameraMiniMap = new THREE.PerspectiveCamera(60, HEIGHT / HEIGHT, 0.1, 1000);


export function sceneInit()
{
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.physicallyCorrectLights = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputEncoding = THREE.sRGBEncoding;
    scene.background = new THREE.Color(0xC37858);

    //bg.colorSpace = THREE.SRGBColorSpace;
    //bg.mapping = THREE.EquirectangularReflectionMapping;
    light.layers.enableAll();
    //scene.background = bg;
    //scene.fog = new THREE.Fog(0xC37858, 200, 300);
    scene.add(ambientLight);

    light.position.set(500, 100, 500);
    light.target.position.set(400,0,400);
    light.castShadow = true;
    light.shadow.bias = -0.001;
    light.shadow.mapSize.width = 4096;
    light.shadow.mapSize.height = 4096;
    // Big enough orthographic frustum to cover the whole city
    const d = 200;                 // tweak if your grid is bigger
    light.shadow.camera.left   = -d;
    light.shadow.camera.right  =  d;
    light.shadow.camera.top    =  d;
    light.shadow.camera.bottom = -d;
    light.shadow.camera.near   = 1;
    light.shadow.camera.far    = 500;
    light.shadow.camera.updateProjectionMatrix();
    
    scene.add(light);
    scene.add(light.target);


    scene.add(camera);
    composer.addPass(new RenderPass(scene, camera));

    const saoPass = new SAOPass(scene, camera, false, true);
    saoPass.params.saoBias = 0.8;
    saoPass.params.saoIntensity = 0.3;
    saoPass.params.saoScale = 200;
    saoPass.params.saoKernelRadius = 50;
    saoPass.params.saoMinResolution = 0;
    saoPass.params.saoBlur = true;
    saoPass.params.saoBlurRadius = 4;
    saoPass.params.saoBlurStdDev = 2;
    saoPass.params.saoBlurDepthCutoff = 0.01;

    composer.addPass(saoPass);

    const bloomParams = {
    strength: 1.5,  // intensity of glow
    radius: 0.4,    // how far it spreads
    threshold: 0.85 // brightness cutoff for bloom
    };

    const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(WIDTH, HEIGHT),
        bloomParams.strength,
        bloomParams.radius,
        bloomParams.threshold
    );

    composer.addPass(bloomPass);

    // Add FXAA pass for anti-aliasing
    const fxaaPass = new ShaderPass(FXAAShader);
    fxaaPass.material.uniforms['resolution'].value.set(
        1 / WIDTH,
        1 / HEIGHT
    );

    fxaaPass.material.extensions.derivatives = true;  // optional, helps some builds
    fxaaPass.renderToScreen = true;  
    //composer.addPass(fxaaPass);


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