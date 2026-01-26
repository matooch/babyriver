import * as THREE from 'three';
import { SimpleCollisionDetector } from './collisionManager';
import { GLTFLoader } from 'three/examples/jsm/Addons.js';
let angleY = 0;
let time = 0;
const loader = new GLTFLoader();
export class StartGameTarget
{
    constructor(car, scene, callback, setPath)
    {
        this.car = car;
        this.item = this.spawnGameStartGoal();
        this.scene = scene;
        this.scene.add(this.item);
        this.targets = [this.item];

        this.callback = callback;

        this.checkForCollision = true;
        this.elapsed = 0;

        setPath(this.item.position);

        this.colors = {
            Blue: 0x0080FF,
            Orange: 0xEB8807,
            Red:   0xD42231
            };
        this.materialCache = {};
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

    spawnGameStartGoal()
    {
        let group = new THREE.Group();
        loader.load('assets/models/start.glb',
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
                        child.layers.set(3);
                        child.material = this.getMaterial(child.material.name);
                    }
                })
                
                },
                undefined,
                (error) => 
                {
                    console.error(error);
                }
        );
        group.position.set(this.car.getPosition().x, 2, this.car.getPosition().z - 50);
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
    }

    clear()
    {
        if(this.item)
        {
            this.scene.remove(this.item);
        }
    }

    getItem()
    {
        return this.item;
    }
}

