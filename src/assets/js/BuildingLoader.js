import * as THREE from "three";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GRID_SIZE, CELL_SIZE } from "../..";

const loader = new GLTFLoader();

export async function LoadCity(scene)
{
    const cityGroup = new THREE.Group();

    await loadBuildings();
    
    loader.load(
        '/assets/models/CityBlock_01.glb',
        (gltf) => {
            const model = gltf.scene;

            const gridSize = 10;
            const scale = CELL_SIZE;

            for(let x = 0; x < gridSize; x++)
            {
                for(let z = 0; z < gridSize; z++)
                {
                    const clone = model.clone(true);

                    clone.position.set((x + 0.0) * scale, 0, (z + 0.0) * scale);
                    clone.scale.set(10, 10, 10);

                    const building = getRandomBuilding();
                    building.position.set(clone.position.x, 0, clone.position.z);
                    building.scale.set(10, 10, 10);
                    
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
    '/assets/models/Building_01.glb',
    '/assets/models/Building_02.glb',
    '/assets/models/Building_03.glb',
    '/assets/models/Building_04.glb',
    '/assets/models/Building_05.glb'
]

async function loadBuildings()
{
    let loaded = 0;

    BUILDING_PATHS.forEach((path, i) =>
    {
        loader.load(path, (gltf) => 
        {
            buildings[i] = gltf.scene;
            loaded++;
        });
    });
}

function getRandomBuilding() {
    const value = Math.floor(Math.random() * buildings.length);
    const building = buildings[value];

    return building.clone(true);
}
