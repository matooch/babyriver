import * as THREE from "three";
import { scene } from "./scene";

export class Delivery
{
    constructor(pickupPos, dropOffPos, setPath, onComplete)
    {
        this.pickup = this.spawnItem(pickupPos);
        this.dropOff = this.spawnItem(dropOffPos);
        //this.scene = scene;
        scene.add(this.pickup);
        scene.add(this.dropOff);

        this.status = 0;

        this.timeLimit = 120;
        this.startTime = Date.now();
        this.reward = 100;
        this.setPath = setPath;

        this.setPath(this.getCurrentTarget().position);
        this.onComplete = onComplete;
    }

    

    spawnItem(position)
    {
        const item = new THREE.Mesh(
            new THREE.BoxGeometry(4, 4, 4),
            new THREE.MeshBasicMaterial({ color: 0xffff00 })
        );
        item.position.set(position.x, 2, position.z);
        item.layers.set(1);
        return item;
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

            scene.remove(this.getCurrentTarget());

            this.status ++;


            if(this.status >= 2)
            {
                this.onComplete(this.reward);
            }
            else
            {
                this.setPath(this.getCurrentTarget().position);
            }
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
