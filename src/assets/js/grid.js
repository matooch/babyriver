import { OBS_SIZE, CELL_SIZE } from "../..";
import { GridBlock } from "./pathfinding";

export function initializeGrid(grid, placeable)
{
    // Populate grid
    for (let x = 0; x < CELL_SIZE; x++) 
    {
        grid[x] = [];
        for (let y = 0; y < CELL_SIZE; y++) {
    
            // Example logic: cells ending in 0,1,9 are obstacles
            const _x = x % 10;
            const _y = y % 10;
            const drivable = ((_x === 0 || _x === 1 || _x === 2 || _x === 8 || _x === 9) ||( _y === 0 || _y === 1 || _y === 2 || _y === 8 || _y === 9));
            const placeable = (_x === 0 ) || (_y === 0 );
    
            // Calculate world position of cell center
            const position = {
                x: x * OBS_SIZE - (CELL_SIZE / 2),
                y: 0, // height of obstacle/cell center
                z: y * OBS_SIZE - (CELL_SIZE / 2)
            };
            grid[x][y] = new GridBlock(position, drivable, false, placeable);
            
        }
    }
    
    for(let x = 0; x < grid.length; x++)
    {
        for(let y = 0; y < grid[x].length; y++)
        {
            if(grid[x][y].placeable)
            {
                placeable.push(grid[x][y]);
            }
        }
    }

}