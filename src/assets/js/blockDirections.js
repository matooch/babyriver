class Waypoint{

    constructor(sample, index) {
        this.sample = sample;
        this.index = index;
    }
}
export class BlockDirections {
    constructor(blockSize = 10) {
        this.blockSize = blockSize; // Number of nodes per city block
    }

    // Convert grid coordinates to block coordinates
    gridToBlock(gridX, gridZ) {
        return {
            x: Math.floor(gridX / this.blockSize),
            z: Math.floor(gridZ / this.blockSize)
        };
    }

    // Calculate direction between two points (returns cardinal direction)
    getDirection(fromX, fromZ, toX, toZ) {
        const dx = toX - fromX;
        const dz = toZ - fromZ;

        // Determine primary direction
        if (Math.abs(dx) > Math.abs(dz)) {
            return dx > 0 ? 'east' : 'west';
        } else {
            return dz > 0 ? 'south' : 'north';
        }
    }

    // Calculate relative turn based on vehicle's current facing direction
    getRelativeTurn(vehicleFacingDir, targetDir) {
        const directions = ['north', 'east', 'south', 'west'];
        const currentIdx = directions.indexOf(vehicleFacingDir);
        const targetIdx = directions.indexOf(targetDir);

        if (currentIdx === -1 || targetIdx === -1) return 'straight';

        const diff = (targetIdx - currentIdx + 4) % 4;

        if (diff === 0) return 'straight';
        if (diff === 1) return 'right';
        if (diff === 3) return 'left';
        if (diff === 2) return 'straight';
        return 'straight';
    }

    // Get vehicle's facing direction from rotation (in radians)
    getVehicleFacingDirection(vehicleRotationY) {
        // Normalize rotation to 0-2π
        let angle = vehicleRotationY % (Math.PI * 2);
        if (angle < 0) angle += Math.PI * 2;

        // Convert to degrees for easier calculation
        const degrees = (angle * 180) / Math.PI;

        // Map rotation to cardinal directions
        // Assuming: 0° = North, 90° = East, 180° = South, 270° = West
        if (degrees >= 315 || degrees < 45) return 'north';
        if (degrees >= 45 && degrees < 135) return 'east';
        if (degrees >= 135 && degrees < 225) return 'south';
        if (degrees >= 225 && degrees < 315) return 'west';
        
        return 'north';
    }

    // Sample path at block intervals (every 10th node)
    samplePathAtBlocks(path, startIndex) {
        const samples = [];
        
        // Start from current position, then sample every blockSize waypoints
        samples.push(new Waypoint(path[startIndex], startIndex));
        
        // Find next block boundaries
        let nextBlockIndex = Math.ceil((startIndex + 1) / this.blockSize) * this.blockSize;
        
        while (nextBlockIndex < path.length) {
            samples.push(new Waypoint(path[nextBlockIndex], nextBlockIndex));
            nextBlockIndex += this.blockSize;
        }

        // Always include the final waypoint if not already included
        const lastWaypoint = path[path.length - 1];
        if (samples.length === 0 || 
            samples[samples.length - 1].gridX !== lastWaypoint.gridX ||
            samples[samples.length - 1].gridZ !== lastWaypoint.gridZ) {
            samples.push(new Waypoint(lastWaypoint, path.length - 1));
        }

        return samples;
    }

    // Find the next waypoint ahead of the vehicle (not behind)
    findCurrentWaypointIndex(path, vehiclePos) {
        let closestAheadIndex = 0;
        let minDistance = Infinity;

        // Start from a few waypoints back to account for slight overshooting
        const startIdx = Math.max(0, 0);

        for (let i = startIdx; i < path.length; i++) {
            const waypoint = path[i];
            const dx = waypoint.worldPos.x - vehiclePos.x;
            const dz = waypoint.worldPos.z - vehiclePos.z;
            const distance = Math.sqrt(dx * dx + dz * dz);

            if (distance < minDistance) {
                minDistance = distance;
                closestAheadIndex = i;
            }
        }
        //console.log(closestAheadIndex);
        return closestAheadIndex;
    }

    // Generate turn-by-turn directions from path
    generateDirections(path, vehiclePos, vehicleRotationY) {
        if (!path || path.length < 2) return [];

        // Find where vehicle currently is in the path
        const currentWaypointIndex = this.findCurrentWaypointIndex(path, vehiclePos);

        const samples = this.samplePathAtBlocks(path, currentWaypointIndex);
        //console.log("samples length: " + samples.length);
        const directions = [];
        const vehicleFacing = this.getVehicleFacingDirection(vehicleRotationY);

        for (let i = 0; i < samples.length - 1; i++) {
            const current = samples[i];
            const next = samples[i + 1];
            const targetDir = this.getDirection(
                current.sample.gridX, current.sample.gridZ,
                next.sample.gridX, next.sample.gridZ
            );

            if (i === 0) {
                // First segment - calculate turn relative to current vehicle facing
                const relativeTurn = this.getRelativeTurn(vehicleFacing, targetDir);
                directions.push({
                    action: relativeTurn,
                    targetDirection: targetDir,
                    blocks: 1,
                    fromWaypoint: current,
                    toWaypoint: next
                });
            } else {
                // Subsequent segments - calculate relative to previous path direction
                const prevDir = directions[directions.length - 1].targetDirection;
                const relativeTurn = this.getRelativeTurn(prevDir, targetDir);
                
                if (relativeTurn === 'straight') {
                    // Continue in same direction - increment block count
                    directions[directions.length - 1].blocks++;
                    directions[directions.length - 1].toWaypoint = next;
                } else {
                    // New turn required
                    directions.push({
                        action: relativeTurn,
                        targetDirection: targetDir,
                        blocks: 1,
                        fromWaypoint: current,
                        toWaypoint: next
                    });
                }
            }
        }

        return directions;
    }

    // Calculate distance from vehicle to waypoint in blocks
    getBlocksUntil(vehiclePos, waypoint) {
        const vehicleBlock = this.gridToBlock(
            Math.floor(vehiclePos.x),
            Math.floor(vehiclePos.z)
        );
        const waypointBlock = this.gridToBlock(
            waypoint.gridX,
            waypoint.gridZ
        );

        // Manhattan distance in blocks
        return Math.abs(vehicleBlock.x - waypointBlock.x) + 
               Math.abs(vehicleBlock.z - waypointBlock.z);
    }

    // Get current instruction based on vehicle position
    getCurrentInstruction(path, directions, vehiclePos, vehicleRotationY) {
        if (!directions || directions.length === 0) return null;

        //console.log(directions);

        let completedBlocks = 0;
        let currentSegmentIndex = 0;
        const vehicleFacing = this.getVehicleFacingDirection(-vehicleRotationY);
        //const currentWaypointIndex = this.findCurrentWaypointIndex(path, vehiclePos);
        //console.log("Vehicle Rotation: " + vehicleRotationY + " Vehicle Facing: " + vehicleFacing);

        // Find which segment the vehicle is currently in
        for (let i = 0; i < directions.length; i++) {
            const segment = directions[i];
            const blocksToEnd = this.getBlocksUntil(vehiclePos, segment.toWaypoint.sample);
            //console.log("Current Segment Index: " + currentSegmentIndex + " toWaypoint index: " + segment.toWaypoint.index + " Vehicle Index: " + currentWaypointIndex);
            
            if (blocksToEnd <= segment.blocks) {
                currentSegmentIndex = i;
                completedBlocks = segment.blocks - blocksToEnd;
                break;
            }
        }

        const currentSegment = directions[currentSegmentIndex];
        const remainingBlocks = vehicleFacing === currentSegment.targetDirection ? currentSegment.blocks - completedBlocks : 0;
        const nextSegment = directions[currentSegmentIndex + 1] || null;
        let nextAction = vehicleFacing === currentSegment.targetDirection ? nextSegment ? nextSegment.action : "" : "";
        // For the current segment, recalculate turn relative to current facing
        // (in case vehicle has drifted or turned slightly)
        let currentAction = currentSegment.action;
        if ((currentSegmentIndex === 0 || remainingBlocks <= 1)) {
            currentAction = this.getRelativeTurn(vehicleFacing, currentSegment.targetDirection);
        }

        return {
            current: 
            {
                action: currentAction,
                blocksRemaining: Math.max(1, remainingBlocks)
            },
            next: nextSegment ? 
            {
                action: nextAction,
                targetDirection: nextSegment.targetDirection
            } : null,
            vehicleFacing: vehicleFacing,
            direction: directions.relativeTurn
        };
    }

    // Format instruction as display string
    formatInstruction(instruction) {
        if (!instruction) return "No route";

        const { current, next } = instruction;
        
        let currentText = '';
        if (current.action === 'straight') {
            currentText = `Go straight for ${current.blocksRemaining} block${current.blocksRemaining > 1 ? 's' : ''}`;
        } else {
            if (current.blocksRemaining <= 1) {
                currentText = `Turn ${current.action} now`;
            } else {
                currentText = `Turn ${current.action} in ${current.blocksRemaining} block${current.blocksRemaining > 1 ? 's' : ''}`;
            }
        }

        let nextText = '';
        if (next) 
        {
            if (next.action === 'straight') 
            {
                nextText = `Then continue straight`;
            }
            else if(next.action === "")
            {
                nextText = "";
            }
            else 
            {
                nextText = `Then turn ${next.action}`;
            }
        }
        else if(current.blocksRemaining < 1)
        {
                nextText = "";
        }
        else 
        {
            nextText = 'Then you will arrive';
        }

        return {
            current: currentText,
            next: nextText,
            full: `${currentText}\n${nextText}`,
            direction: current.action
        };
    }

    // Main function to get navigation display
    getNavigationText(path, vehiclePos, vehicleRotationY) {
        const directions = this.generateDirections(path, vehiclePos, vehicleRotationY);
        const instruction = this.getCurrentInstruction(path, directions, vehiclePos, vehicleRotationY);
        return this.formatInstruction(instruction);
    }
}
