import * as THREE from "three";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GRID_SIZE, CELL_SIZE } from "../..";

const loader = new GLTFLoader();
const textureLoader = new THREE.TextureLoader();

export async function LoadCity(scene)
{
    const cityGroup = new THREE.Group();

    await loadBuildings();
    
    loader.load(
        '/assets/models/Road Block.glb',
        (gltf) => {
            const model = gltf.scene;

            const gridSize = GRID_SIZE;
            const scale = CELL_SIZE;

            for(let x = 0; x < gridSize; x++)
            {
                for(let z = 0; z < gridSize; z++)
                {
                    const clone = model.clone(true);
                    clone.layers.set(1);
                    clone.traverse((child) => {
                        if (child.isMesh) {
                            child.layers.set(1); // only meshes
                                

                        }
                    });

                    clone.position.set((x + 0.0) * 100, 0, (z + 0.0) * 100);
                    clone.scale.set(10, 10, 10);

                    const building = getRandomBuilding();
                    if (!building) return;
                    building.position.set(clone.position.x, 0, clone.position.z);
                    building.scale.set(10, 10, 10);
                    building.layers.set(2);
                    building.traverse((child, i) => {
                        child.layers.set(1); // apply to mesh, not just group

                        if (!child.isMesh) return;
                        
                            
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
    '/assets/models/Building Block 01.glb',
    '/assets/models/Building Block 02.glb',
    '/assets/models/Building Block 03.glb',
    '/assets/models/Building Block 04.glb'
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