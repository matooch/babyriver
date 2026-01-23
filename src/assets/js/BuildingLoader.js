
/*
import * as THREE from "three";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GRID_SIZE, CELL_SIZE } from "../..";

const loader = new GLTFLoader();
const textureLoader = new THREE.TextureLoader();
//c37858

const colors = {
    orange: 0xC37858,
    grey: 0xDDD9CE,
    grey2: 0xB5B2A9
}


export async function LoadCity(scene)
{
    const cityGroup = new THREE.Group();

    await loadBuildings();
    
    loader.load(
        '/assets/models/CityBlock.glb',
        (gltf) => {
            const model = gltf.scene;

            const gridSize = GRID_SIZE;
            const scale = CELL_SIZE;

            for(let x = 0; x < gridSize; x++)
            {
                for(let z = 0; z < gridSize; z++)
                {
                    const clone = model.clone(true);
                    //clone.layers.set(1);
                    clone.traverse((child) => {
                        if (child.isMesh) {
                            //child.layers.set(0); // only meshes
                            child.castShadow  = true;
                            child.receiveShadow = true;
                            if(child.material.name === "Orange")
                            {
                                child.material = basicMaterial(colors.orange);
                            }
                            else if(child.material.name === "Grey")
                            {
                                child.material = basicMaterial(colors.grey);
                            }
                            else if(child.material.name === "Grey 2")
                            {
                                child.material = basicMaterial(colors.grey2);
                            }
                        }
                    });

                    clone.position.set((x + 0.0) * 100, 0, (z + 0.0) * 100);
                    clone.scale.set(10, 10, 10);

                    const building = getRandomBuilding();
                    if (!building) return;
                    building.position.set(clone.position.x, 0, clone.position.z);
                    building.scale.set(10, 10, 10);
                    //building.layers.set(2);
                    building.traverse((child, i) => {
                        //child.layers.set(0); // apply to mesh, not just group
                        if (child.isMesh)
                        {
                            child.castShadow  = true;
                            child.receiveShadow = true;
                            if(child.material.name === "Orange")
                            {
                                child.material = basicMaterial(colors.orange);
                            }
                            else if(child.material.name === "Grey")
                            {
                                child.material = basicMaterial(colors.grey);
                            }
                            else if(child.material.name === "Grey 2")
                            {
                                child.material = basicMaterial(colors.grey2);
                            }

                        }
                            
                    });

                    //scene.add(clone);
                    cityGroup.add(clone);
                    cityGroup.add(building);
                }
            }

            //scene.add(model);
            
        },
        undefined,
        (error) => 
        {
            console.error(error);
        }
    );

    scene.add(cityGroup);
    //return cityGroup;
}

const buildings = [];

const BUILDING_PATHS = 
[
    '/assets/models/Block_01.glb',
    '/assets/models/Block_02.glb',
    '/assets/models/Block_03.glb',
    '/assets/models/Block_04.glb',
    '/assets/models/Block_05.glb',
    '/assets/models/Block_06.glb'
]

function loadBuildings() {
    return Promise.all(
        BUILDING_PATHS.map((path, i) => {
            return new Promise((resolve, reject) => {
                loader.load(
                    path,
                    (gltf) => {
                        buildings[i] = gltf.scene;
                        resolve();
                    },
                    undefined,
                    reject
                );
            });
        })
    );
}

function getRandomBuilding() {
    if (buildings.length === 0) return null;
    const value = Math.floor(Math.random() * buildings.length);

    return buildings[value].clone(true);
}

function basicMaterial(color)
{
    return new THREE.MeshStandardMaterial({
        color: color,
        flatShading: true
    });
}
*/

import * as THREE from "three";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as BufferGeometryUtils from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { GRID_SIZE, CELL_SIZE } from "../..";

const loader = new GLTFLoader();
const textureLoader = new THREE.TextureLoader();

const colors = {
    Orange: 0xC37858,
    Grey:   0xDDD9CE,
    "Grey 2": 0xB5B2A9,
    Mat: 0xffffff
};

const materialCache = {};
function getMaterial(name) {

    if (!materialCache[name])
    {
        materialCache[name] = new THREE.MeshStandardMaterial({
            color: colors[name],
            metalness: 0.1,
            roughness: 0.5,
            flatShading: true
        });

        if(name === "Mat")
        {
            materialCache[name] = new THREE.MeshStandardMaterial({
                color: colors[name],
                map: textureLoader.load("assets/images/MiniMapTex.png"),
                flatShading: true
            })
        }
    }
    return materialCache[name];
}

const BUILDING_PATHS = [
    "assets/models/Block_01.glb",
    "assets/models/Block_02.glb",
    "assets/models/Block_03.glb",
    "assets/models/Block_04.glb",
    "assets/models/Block_05.glb",
    "assets/models/Block_06.glb"
];

export async function LoadCity(scene) {
    const cityGroup = new THREE.Group();
    scene.add(cityGroup);

    loader.load("assets/models/CityBoarder.glb",
        (gltf) => {
            const model = gltf.scene;
            const clone = model.clone(true);
            const miniClone = model.clone(true);
            clone.traverse((child) => {
                if(child.isMesh)
                {
                    child.castShadow = true;
                    child.receiveShadow = true;
                    child.material = getMaterial(child.material.name);
                }
            });

            miniClone.traverse((child) => {
                if(child.isMesh)
                {
                    child.material = getMaterial("Mat");
                    child.layers.set(3);
                }
            });
            miniClone.position.set(450,-10,450,);
            miniClone.scale.set(100, 1, 100);
            clone.position.set(450,0,450);
            clone.scale.set(19.8,10,19.8);
            cityGroup.add(clone);
            cityGroup.add(miniClone);
    });

    // Load city block (ground tile)
    const cityBlock = await loadGLB("assets/models/CityBlock.glb");
    const cityBlockProto = buildPrototype(cityBlock);

    const cityMini= await loadGLB("assets/models/minimap.glb");
    const cityMiniProto = buildPrototype(cityMini);

    // Load building blocks
    const buildingProtos = await Promise.all(
        BUILDING_PATHS.map(async path => {
            const glb = await loadGLB(path);
            return buildPrototype(glb);
        })
    );

    const maxInstances = GRID_SIZE * GRID_SIZE;
    const scale = new THREE.Vector3(10, 10, 10);
    const quat = new THREE.Quaternion();
    const matrix = new THREE.Matrix4();

    // --- Create instanced meshes for city block ---
    const cityBlockMeshes = createInstancedMeshes(cityBlockProto, maxInstances, cityGroup);
    const cityMiniMeshes = createInstancedMeshes(cityMiniProto, maxInstances, cityGroup, true);

    // --- Create instanced meshes for each building type ---
    const buildingMeshes = buildingProtos.map(proto =>
        createInstancedMeshes(proto, maxInstances, cityGroup)
    );

    let instanceIndex = 0;
    for (let x = 0; x < GRID_SIZE; x++) {
        for (let z = 0; z < GRID_SIZE; z++) {
            const position = new THREE.Vector3(
                x * 100,
                0,
                z * 100
            );

            matrix.compose(position, quat, scale);

            // Place city block
            cityBlockMeshes.forEach(m => {
                m.setMatrixAt(instanceIndex, matrix);
            });

            // Place city block
            cityMiniMeshes.forEach(m => {
                m.setMatrixAt(instanceIndex, matrix);
            });

            // Pick random building
            const type = Math.floor(Math.random() * buildingMeshes.length);
            buildingMeshes[type].forEach(m => {
                m.setMatrixAt(instanceIndex, matrix);
            });

            instanceIndex++;
        }
    }

    // Finalize instance counts
    [...cityBlockMeshes, ...cityMiniMeshes, ...buildingMeshes.flat()].forEach(m => {
        m.count = instanceIndex;
        m.instanceMatrix.needsUpdate = true;
        m.castShadow = true;
        m.receiveShadow = true;
    });
}

/* ================= HELPERS ================= */

function loadGLB(path) {
    return new Promise((resolve, reject) => {
        loader.load(path, gltf => resolve(gltf.scene), undefined, reject);
    });
}

/**
 * Turns a GLB into merged geometries per material
 */
function buildPrototype(scene) {
    const byMaterial = {};

    scene.updateWorldMatrix(true, true);

    scene.traverse(child => {
        if (!child.isMesh) return;
        
        const name = child.material.name;
        if (!colors[name]) return;
        
        const geom = child.geometry.clone();
        geom.applyMatrix4(child.matrixWorld);

        byMaterial[name] ??= [];
        byMaterial[name].push(geom);
    });

    return Object.entries(byMaterial).map(([name, geometries]) => ({
        geometry: BufferGeometryUtils.mergeGeometries(geometries, false),
        material: getMaterial(name)
    }));
}

/**
 * Creates instanced meshes from a prototype
 */
function createInstancedMeshes(proto, max, parent, isCity) {
    return proto.map(p => {
        const mesh = new THREE.InstancedMesh(p.geometry, p.material, max);
        mesh.traverse(child => {
            if(child.isMesh)
            {
                if(isCity) child.layers.set(3);
            }

        });
        parent.add(mesh);
        return mesh;
    });
}
