import * as THREE from "three";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { GRID_SIZE, CELL_SIZE } from "../..";

const loader = new GLTFLoader();
const textureLoader = new THREE.TextureLoader();

export async function LoadCity(scene)
{
    const cityGroup = new THREE.Group();

    const textures = {
        Building01: {
            map: textureLoader.load('/assets/images/Building_01.jpg'),
        },
        Building02: {
            map: textureLoader.load('/assets/images/BuildingTextures_02.jpg'),
        },
        Road: {
            map: fixTexture(textureLoader.load('/assets/images/Road.jpg'))
        },
        RoadLines: {
            color: 0xffcdb6,
        },
        Ground: {
            map: fixTexture(textureLoader.load('/assets/images/Road.jpg'))
        }

    };

    const Building01 = new THREE.MeshBasicMaterial({
        map: textures.Building01.map,

    });

    const Building02 = new THREE.MeshBasicMaterial({
        map: textures.Building02.map,
    });

    const roadMaterial = new THREE.MeshBasicMaterial(
        {
            map: textures.Road.map
        }
    );
    const roadLinesMaterial = new THREE.MeshBasicMaterial(
        {
            color: textures.RoadLines.color
        }
    );
    const groundMaterial = new THREE.MeshBasicMaterial(
        {
            map: textures.Ground.map
        }
    );

    await loadBuildings();
    
    loader.load(
        '/assets/models/CityBlock_03.glb',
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
                            

                            if(child.material.name === "Road")
                            {
                                //child.material = roadMaterial.clone();
                            }
                            if(child.material.name === "Ground")
                            {
                                //child.material = groundMaterial.clone();
                            }
                                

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
    '/assets/models/Building_01_04.glb',
    '/assets/models/Building_02_04.glb',
    '/assets/models/Building_03_04.glb'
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

function createBuildingMaterial({
  map,
  emissiveMap,
  color = 0xffffff,
  metalness = 0.2,
  roughness = 0.5,
  emissiveColor = 0xffffff,
  emissiveIntensity = 0,
  envMapIntensity = 1.2,
  clearcoat = 0,
  clearcoatRoughness = 0.0,
  normalMap = null,
  normalScale = 0.5
}) {
  return new THREE.MeshStandardMaterial({
    map,
    color,
    metalness,
    roughness,
    emissive: emissiveIntensity > 0 ? new THREE.Color(emissiveColor) : new THREE.Color(0x000000),
    emissiveMap,
    emissiveIntensity,
    envMapIntensity,
    clearcoat,
    clearcoatRoughness,
    normalMap,
    normalScale: normalMap ? new THREE.Vector2(normalScale, normalScale) : undefined
  });
}

function fixTexture(tex, isColor = false) {
  if (!tex) return tex;

  tex.flipY = false;               // glTF-safe
  tex.center.set(0.5, 0.5);
  tex.rotation = Math.PI;          // 180° rotation

  tex.colorSpace = isColor
    ? THREE.SRGBColorSpace
    : THREE.NoColorSpace;

  return tex;
}
