const DIAG_VECTORS = [{x:-1, y:-1}, {x:0, y:-1}, {x:1, y:-1},
                 {x:-1, y:0},               {x:1, y:0},
				 {x:-1, y:1},  {x:0, y:1},  {x:1, y:1}];

function bfs_FloodFill(grid) {

    const WIDTH = grid[0].length;
    const HEIGHT = grid.length;
	const queue = [];
	
	// Increment cell content
	for (let y = 0; y < HEIGHT; y++) {
		for (let x = 0; x < WIDTH; x++) {
			grid[y][x]++;
			if (grid[y][x] > 9) queue.push({ x: x, y: y});
		}
	}
	let ctr = queue.length;
	
    while (queue.length > 0) {
        let cell = queue.shift();

        for (let v of DIAG_VECTORS) {
            let x2 = cell.x + v.x;
            let y2 = cell.y + v.y;

            if (x2 >= 0 && x2 < WIDTH && y2 >= 0 && y2 < HEIGHT) {
                if (grid[y2][x2] < 10) {
					grid[y2][x2]++;
					if (grid[y2][x2] > 9) {
						queue.push({ x: x2, y: y2});
						ctr++;
					}
                }
            }
        }
    }

	// Reset if cell > 9
	for (let y = 0; y < HEIGHT; y++) {
		for (let x = 0; x < WIDTH; x++) {
			if (grid[y][x] > 9) grid[y][x] = 0;
		}
	}
	
    return ctr;
}

function resolve1(lines, debug) {
	const grid = lines.map(line => line.trim()).map(n => n.split("").map(Number));

	let result = 0
	    
	for (let step = 1; step <= 100; step++) {
		const ctr = bfs_FloodFill(grid);

		if (debug) {
			console.log("After step", step + ":");
			grid.forEach(line => console.log(line.join("")));
			console.log("> ctr", ctr);
		}
		result += ctr;
    }

    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
	const grid = lines.map(line => line.trim()).map(n => n.split("").map(Number));

	const max = grid[0].length * grid.length;
	
	let result = 0
	    
	for (let step = 1; step <= 1000; step++) {
		if (step % 100 == 0) console.log("step", step);
		const ctr = bfs_FloodFill(grid);

		if (ctr == max) {
			result = step;
			break;
		}
    }

    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "11"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 1656) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 1713) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 195) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 502) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}