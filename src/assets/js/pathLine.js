import * as THREE from 'three';
import { Line2 } from 'three/examples/jsm/lines/Line2.js';
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js';
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js';
import Car from './car';

class PathLineManager {
    constructor(scene) {
        this.scene = scene;
        this.line = null;
        this.fullPath = null;
        this.lastWaypointIndex = 0; // Track progression

        this.tracker = this.createTrackedObject();
        this.trackerTarget = new THREE.Vector3();
        this.lerpSpeed = 0.05; // adjust: 0.01 = very slow, 0.2 = faster

        this.curve = null;
    }

    // Create initial path line from waypoints
    createPathLine(path) {
        console.log('Create new Path Line');
        // Store the full path for later trimming
        this.fullPath = path;
        this.lastWaypointIndex = 0; // Reset progression

        // Remove old line if exists
        if (this.line) {
            this.scene.remove(this.line);
            this.line.geometry.dispose();
            this.line.material.dispose();
        }

        // Create line from all waypoints
        const points = path.map(waypoint => 
            new THREE.Vector3(waypoint.worldPos.x, 2, waypoint.worldPos.z)
        );

        this.curve = new THREE.CatmullRomCurve3(points);
        this.curve.closed = false;
        
        const positions = [];
        points.forEach(p => {
            positions.push(p.x, p.y, p.z);
        });

        const lineGeometry = new LineGeometry();
        lineGeometry.setPositions(positions);
        
        const lineMaterial = new LineMaterial({
            color: 0x0022ff,
            linewidth: 25,
        });
        lineMaterial.resolution.set(600, 600);
        
        this.line = new Line2(lineGeometry, lineMaterial);
        this.line.computeLineDistances();
        this.line.layers.set(3);
        this.scene.add(this.line);

        return this.line;
    }

    createTrackedObject()
    {
        const group = new THREE.Group();
        const bodyGeo = new THREE.BoxGeometry(2, 0.8, 4);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.scale.set(3,3,3);
        body.rotation.set(Math.PI / 2, 0,0);
        body.layers.set(3);
        //group.add(body);
        
        const car = new Car();
        car.getFullRotation().set(Math.PI / 2, 0,0);
        group.add(car.getMesh());
        group.layers.set(3);
        //this.scene.add(group);

        return group;
    }

    // Find the closest waypoint index ahead of the vehicle
    findClosestWaypointIndex(vehiclePos) {
        if (!this.fullPath || this.fullPath.length === 0)
        {
            console.log('findClosestWaypointIndex ' + 0);
            return 0;
        } 

        let closestIndex = this.lastWaypointIndex;
        let minDistanceSq = Infinity;

        // Only scan forward, but scan properly
        for (let i = this.lastWaypointIndex; i < this.fullPath.length; i++) {
            const wp = this.fullPath[i];

            const dx = wp.worldPos.x - vehiclePos.x;
            const dz = wp.worldPos.z - vehiclePos.z;
            const distSq = dx * dx + dz * dz;

            if (distSq < minDistanceSq) {
                minDistanceSq = distSq;
                closestIndex = i;
            }
        }

        // Only move forward
        if (closestIndex > this.lastWaypointIndex) {
            this.lastWaypointIndex = closestIndex;
        }

        //console.log('findClosestWaypointIndex ' + this.lastWaypointIndex);
        return this.lastWaypointIndex;
    }

    // Update the line to only show path ahead of vehicle
    updatePathLine(vehiclePos) {
        if (!this.fullPath || !this.line) return;

        // Find where the vehicle is in the path
        const currentIndex = this.findClosestWaypointIndex(vehiclePos);

        // Get remaining waypoints from current position
        const remainingPath = this.fullPath.slice(currentIndex);
        console.log(remainingPath.length);

        if (remainingPath.length < 2) {
            // Path complete - hide the line but don't remove it
            this.line.visible = false;
            console.log(remainingPath.length);
            return;
        }

        // Create points from remaining waypoints
        const points = remainingPath.map(waypoint => 
            new THREE.Vector3(waypoint.worldPos.x, 2, waypoint.worldPos.z)
        );

        const positions = [];
        points.forEach(p => {
            positions.push(p.x, p.y, p.z);
        });

        // Update the geometry with new positions
        this.line.geometry.setPositions(positions);
        this.line.computeLineDistances();
        this.line.visible = true;
    }

    updatePathLineSmooth(vehiclePos) {
        if (!this.fullPath || !this.line) return;

        const currentIndex = this.findClosestWaypointIndex(vehiclePos);
        const remainingPath = this.fullPath.slice(currentIndex);

        if (remainingPath.length === 0) {
            this.line.visible = false;
            return;
        }

        const points = [];

        this.updateObjectPosition(vehiclePos);

        // Vehicle position
        points.push(new THREE.Vector3(this.tracker.position.x, 2, this.tracker.position.z));

        // Remaining waypoints
        for (let i = 0; i < remainingPath.length; i++) {
            const wp = remainingPath[i];
            points.push(new THREE.Vector3(wp.worldPos.x, 2, wp.worldPos.z));
        }

        if (points.length < 2) return;

        // Flatten
        const positions = [];
        for (const p of points) {
            positions.push(p.x, p.y, p.z);
        }

        // DESTROY OLD GEOMETRY (important)
        this.line.geometry.dispose();

        // CREATE NEW GEOMETRY (safe)
        const newGeometry = new LineGeometry();
        newGeometry.setPositions(positions);

        this.line.geometry = newGeometry;
        this.line.computeLineDistances();
        this.line.visible = true;

       
    }

    // Debug version - logs what's happening
    updatePathLineDebug(vehiclePos) {
        if (!this.fullPath || !this.line) {
            console.log("No path or line");
            return;
        }

        const currentIndex = this.findClosestWaypointIndex(vehiclePos);
        console.log(`Vehicle at (${vehiclePos.x.toFixed(1)}, ${vehiclePos.z.toFixed(1)}), waypoint index: ${currentIndex}/${this.fullPath.length}`);

        const remainingPath = this.fullPath.slice(currentIndex);
        console.log(`Remaining waypoints: ${remainingPath.length}`);

        if (remainingPath.length < 2) {
            console.log("Path complete - hiding line");
            this.line.visible = false;
            return;
        }

        const points = remainingPath.map(waypoint => 
            new THREE.Vector3(waypoint.worldPos.x, 2, waypoint.worldPos.z)
        );

        const positions = [];
        points.forEach(p => {
            positions.push(p.x, p.y, p.z);
        });

        this.line.geometry.setPositions(positions);
        this.line.computeLineDistances();
        this.line.visible = true;
        console.log("Line updated successfully");

        updateObjectPosition(vehiclePos);
    }

    updateObjectPosition(vehiclePos) 
    {
        if (!this.curve || this.curve.points.length < 2) return;
        const currentIndex = this.findClosestWaypointIndex(vehiclePos);

        const totalPoints = this.fullPath.length - 1;
        const t = totalPoints > 0 ? currentIndex / totalPoints : 0;

        // Get the target position from the curve
        const pos = this.curve.getPoint(t);

        // Store it as the target (y offset for height)
        this.trackerTarget.set(pos.x, 40, pos.z);

        // Smoothly move tracker towards target
        this.tracker.position.lerp(this.trackerTarget, this.lerpSpeed);

        // Optional: smoothly orient the tracker along the path
        const tangent = this.curve.getTangent(t).normalize();
        const lookAtTarget = pos.clone().add(tangent);

        // Optional: smooth rotation (Quaternion slerp)
        this.tracker.quaternion.slerp(
            new THREE.Quaternion().setFromRotationMatrix(
                new THREE.Matrix4().lookAt(this.tracker.position, lookAtTarget, new THREE.Vector3(0,1,0))
            ),
            this.lerpSpeed
        );
    }

    // Cleanup
    dispose() {
        if (this.line) {
            this.scene.remove(this.line);
            this.line.geometry.dispose();
            this.line.material.dispose();
            this.line = null;
        }
        this.fullPath = null;
    }
}

export { PathLineManager };