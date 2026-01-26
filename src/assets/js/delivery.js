import * as THREE from "three";
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { scene } from "./scene";
const loader = new GLTFLoader();
let time = 0;
let angleY = 0;
export class Delivery
{
    constructor(pickupPos, dropOffPos, setPath, onPackagePickup, onComplete)
    {
        this.pickup = this.spawnItem(pickupPos, "PackagePickup.glb");
        this.dropOff = this.spawnItem(dropOffPos, "Dropoff.glb");
        //this.scene = scene;
        scene.add(this.pickup);
        //scene.add(this.dropOff);

        this.status = 0;

        this.timeLimit = 120;
        this.startTime = Date.now();
        this.reward = 100;
        this.setPath = setPath;

        this.setPath(this.getCurrentTarget().position);
        this.onPackagePickup = onPackagePickup;
        this.onComplete = onComplete;
        this.elapsed = 0;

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

    

    spawnItem(position, path)
    {
        let group = new THREE.Group();
        loader.load('assets/models/' + path,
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
        group.position.set(position.x, 0, position.z);
        group.layers.set(1);
        return group;
    }

    cleanUp()
    {
        scene.remove(this.pickup);
        scene.remove(this.dropOff);
    }

    getPickup()
    {
        return this.pickup;
    }
    getDropOff()
    {
        return this.dropOff;
        
    }

    getCurrentTarget()
    {
        if(this.status === 2) return null;

        return this.status === 0 ? this.pickup : this.dropOff;
    }

    update(vehiclePosition)
    {
        const currentTime = Date.now();
        const deltaTime = (currentTime - time) / 1000;
        time = currentTime;
        this.elapsed += deltaTime;
        // When active, we want to have the target set
        // Check vehicle poistion to the current target
        // When the target is close enought, increase the status,
        // then dispose of the target fron the scene

        // if the status is 2 (or more) then invoke the callback, and the class will be completed, probably will make a new one

        const target = this.getCurrentTarget().position;
        const distance = Math.sqrt(
            Math.pow(vehiclePosition.x - target.x, 2) + 
            Math.pow(vehiclePosition.z - target.z, 2)
        );
        
        if (distance < 5) {

            this.setPickup();
        }

        const angularSpeed = Math.PI / 4;          // 45° per second

        // increase the angle by how much it should rotate this frame
        angleY += deltaTime * angularSpeed;

        // apply to the mesh

        if(this.getCurrentTarget())
        {
            this.getCurrentTarget().rotation.set(0, angleY, 0);
            const amplitude = 1.5;          // how high/low the object moves (units)
            const frequency = 0.2;          // cycles per second

            // y(t) = base + amplitude * sin(2π * frequency * t)
            this.getCurrentTarget().position.y =
                amplitude * Math.sin(
                    2 * Math.PI * frequency * this.elapsed
                );
        } 
        
    }

    setPickup()
    {
        if(this.status === 0)
        {
            scene.remove(this.pickup);
            scene.add(this.dropOff);
            this.onPackagePickup();
        }
        else
        {
            scene.remove(this.dropOff);
        }
        
        this.status++;


        if(this.status >= 2)
        {
            this.onComplete(this.reward);
        }
        else
        {
            this.setPath(this.dropOff.position);
        }
    }

}

/*
        currentDelivery: {
        status: 'going_to_pickup',
        pickupPos: pickupPos,
        dropoffPos: dropoffPos,
        timeLimit: 120,
        reward: 100,
        startTime: Date.now()
    },
*/
