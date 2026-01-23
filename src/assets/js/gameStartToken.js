import * as THREE from 'three';
import { SimpleCollisionDetector } from './collisionManager';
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

        setPath(this.item.position);
    }

    spawnGameStartGoal()
    {
        const item = new THREE.Mesh(
            new THREE.BoxGeometry(4, 4, 4),
            new THREE.MeshBasicMaterial({ color: 0xffff00 })
        );
        item.position.set(this.car.getPosition().x, 2, this.car.getPosition().z - 50);
        item.layers.set(1);
        return item;
    }

    update()
    {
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

    }

    onTrigger()
    {
        if(!this.checkForCollision) return;
        console.log("On Trigger called");
        this.callback();
        this.scene.remove(this.item);
        this.checkForCollision = false;
    }
}

