const VECTORS = [{x:-1, y:-1}, {x:0, y:-1}, {x:1, y:-1},
                 {x:-1, y:0},               {x:1, y:0},
				 {x:-1, y:1},  {x:0, y:1},  {x:1, y:1}];

function resolve1(grid, debug) {
	grid = grid.map(line => line.trim());

	const WIDTH = grid[0].length;
	const HEIGHT = grid.length;
	let result = 0
	
    for (let y of range(HEIGHT)) {
        //if (debug) console.log("--line", grid[y]);
		const line = grid[y].split("")
		for (let x of range(WIDTH)) {
			if (grid[y][x] != "@") continue;
			
			let neigh = 0;
			for (let v of VECTORS) {
			    let x2 = x + v.x;
			    let y2 = y + v.y;

			    if (x2 >= 0 && x2 < WIDTH && y2 >= 0 && y2 < HEIGHT && grid[y2][x2] == "@") {
			        neigh++;
			    }
			}
			if (neigh < 4) {
				result++;
				line[x] = "x";
			}
			
		}
		if (debug) console.log("--line", line.join(""));
    }
    
    console.log("result", result)
    return result
}

function resolve2(grid, debug) {
	grid = grid.map(line => line.trim());

	const WIDTH = grid[0].length;
	const HEIGHT = grid.length;
	let result = 0
	
	for (let i of range(100_000)) {
		if (debug) console.log("------ iteration", i);
		let save_result = result;
		const newGrid = Array(HEIGHT);
		
	    for (let y of range(HEIGHT)) {
	        //if (debug) console.log("--line", grid[y]);
			const line = grid[y].split("")
			for (let x of range(WIDTH)) {
				if (grid[y][x] != "@") continue;
				
				let neigh = 0;
				for (let v of VECTORS) {
				    let x2 = x + v.x;
				    let y2 = y + v.y;
	
				    if (x2 >= 0 && x2 < WIDTH && y2 >= 0 && y2 < HEIGHT && grid[y2][x2] == "@") {
				        neigh++;
				    }
				}
				if (neigh < 4) {
					result++;
					line[x] = "x";
				}
				
			}
			if (debug) console.log("--line", line.join(""));
			newGrid[y] = line.join("");
	    }
		
		if (save_result == result) break;
		grid = newGrid;
	}
	    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2025"
const DAY = "04"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 13) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 1564) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 43) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 9401) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(from, to, step) {
	if (to == undefined) {
		to = from;
		from = 0;
	}
	if (step == undefined) step = 1;
		 
	let arr=[];
	for(let i=from;i<to;i+=step)arr.push(i);
	return arr;
}