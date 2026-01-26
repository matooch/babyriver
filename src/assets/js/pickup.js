import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SimpleCollisionDetector } from './collisionManager';

const loader = new GLTFLoader();
let angleY = 0;
let time = 0;
export class Pickup
{
    constructor(scene, position, car, callback, manager)
    {
        this.item = this.spawnPickup(position);
        this.targets = [this.item];
        //this.type = type;
        this.scene = scene;
        this.car = car;
        this.callback = callback;
        this.manager = manager;

        this.checkForCollision = true;
        this.elapsed = 0;


        this.colors = {
        Blue: 0x0080FF,
        Orange: 0xEB8807,
        Red:   0xD42231
        };
        this.materialCache = {};

        setTimeout(this.remove, 15000); 

    }

    getMaterial(name) {
    if (!this.materialCache[name]) {
        this.materialCache[name] = new THREE.MeshBasicMaterial({
            color: this.colors[name],
            flatShading: true
        });
    }
    return this.materialCache[name];
    }

    spawnPickup(position)
    {
        const group = new THREE.Group();
        loader.load('assets/models/BatteryPickup.glb',
        (gltf) => {
            const model = gltf.scene;
            const clone = model.clone(true);
            const _miniClone = model.clone(true);

            group.add(clone);
            group.add(_miniClone);
            clone.scale.set(10,10,10);
            _miniClone.scale.set(30,30,30);

            
            clone.traverse(child => {
                if(child.isMesh)
                {
                    child.material = this.getMaterial(child.material.name);
                }
            })

            _miniClone.traverse(child => {
                if(child.isMesh)
                {
                    child.material = this.getMaterial(child.material.name);
                    child.layers.set(3);
                }
            })
            
            },
            undefined,
            (error) => 
            {
                console.error(error);
            }
        );
        group.position.set(position.x, position.y, position.z);
        group.layers.set(1);
        return group;
    }

    update()
    {
        const currentTime = Date.now();
        const deltaTime = (currentTime - time) / 1000;
        time = currentTime;
        this.collision = SimpleCollisionDetector.checkPlayerCollision(
            this.car.getPosition(),
            1.5, // player radius
            this.targets,
            5  // npc radius
        );
        if(this.collision)
        {
            this.onTrigger();
        }

        const angularSpeed = Math.PI / 4;          // 45° per second

        // increase the angle by how much it should rotate this frame
        angleY += deltaTime * angularSpeed;

        // apply to the mesh

        if(this.item)
        {
            this.item.rotation.set(0, angleY, 0);
            const amplitude = 1.5;          // how high/low the object moves (units)
            const frequency = 0.2;          // cycles per second

            // y(t) = base + amplitude * sin(2π * frequency * t)
            this.item.position.y =
                amplitude * Math.sin(
                    2 * Math.PI * frequency * this.elapsed
                );
        } 
    }
    

    onTrigger()
    {
        if(!this.checkForCollision) return;
        this.callback();
        this.scene.remove(this.item);
        this.checkForCollision = false;
        this.manager.remove(this);
    }

    clear()
    {
        if(this.item)
        {
            this.scene.remove(this.item);
        }
    }

    remove = () =>
    {
        this.scene.remove(this.item);
        this.checkForCollision = false;
        this.manager.remove(this);
    }
}

export class PickupManager
{
    constructor(scene, grid, cellSize, obsSize, car, callback)
    {
        this.car = car;
        this.scene = scene;
        this.callback = callback;
        this.pickups = [];

        this.grid = grid;
        this.cellSize = cellSize;
        this.obsSize = obsSize;

    }

    loop = () => {
        if (this.pickups.length < 3) this.spawnPickup();   // <-- can be async
        setTimeout(this.loop, 5000);                       // schedule next tick
    }
    

    update()
    {
        this.pickups.forEach(pickup => {
            pickup.update();
        });
    }

    spawnPickup()
    {
        // Call this in the game loop to spawn pickup
        //
        const position = this.getRandomDrivablePosition();
        const pickup = new Pickup(this.scene, position, this.car, this.callback, this);
        this.pickups.push(pickup);
        this.scene.add(pickup.item);

    }
    remove(pickup) {
        const i = this.pickups.findIndex(p => p === pickup);
        if (i !== -1) this.pickups.splice(i, 1);
    }

    getRandomDrivablePosition() {
        let attempts = 0;
        const maxAttempts = 100;

        while (attempts < maxAttempts) {
            const x = Math.floor(Math.random() * this.cellSize);
            const z = Math.floor(Math.random() * this.cellSize);

            if (this.grid[x] && this.grid[x][z] && this.grid[x][z].placeable) {
                return {
                    x: this.grid[x][z].position.x,
                    y: 2,
                    z: this.grid[x][z].position.z
                };
            }
            attempts++;
        }

        // Fallback to origin if can't find drivable position
        return { x: 0, y: 0, z: 0 };
    }

    clear()
    {
        this.pickups.forEach(pickup => {
            pickup.clear();
        });
    }
}