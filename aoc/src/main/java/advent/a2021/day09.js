const VECTORS = [{x:0, y:-1}, {x:1, y:0}, {x:0, y:1}, {x:-1, y:0}];

function resolve1(lines, debug) {
	const grid = lines.map(line => line.trim().split("").map(n => parseInt(n)));
    
	const WIDTH = grid[0].length;
	const HEIGHT = grid.length;
	
    let riskLevelSum = 0;
	for (let y = 0; y < HEIGHT; y++) {
		for (let x = 0; x < WIDTH; x++) {

			let lowCell = true;
			for (let v of VECTORS) {
				const nx = x + v.x;
				const ny = y + v.y;
				if (nx >= 0 && nx < WIDTH && ny >= 0 && ny < HEIGHT) {
					if (grid[ny][nx] <= grid[y][x]) {
						lowCell = false;
						break;
					}
				}
    	    }
			if (lowCell) {
				riskLevelSum += grid[y][x] + 1;
			}
		}
	}
	
    let result = riskLevelSum
    console.log("result", result)
    return result
}

function basinSize(grid, WIDTH, HEIGHT, startX, startY) {
	console.log("basinSize", startX, startY);
	const visited = [...Array(HEIGHT)].map(v => Array(WIDTH).fill(false));
	
	let size = 0;
	const queue = [];
	queue.push({ x: startX, y: startY, depth: grid[startY][startX]});

	while (queue.length > 0) {
	    let cell = queue.shift();
		console.log("> cell", cell);
		size++;

		for (let v of VECTORS) {
			const nx = cell.x + v.x;
			const ny = cell.y + v.y;
			if (nx >= 0 && nx < WIDTH && ny >= 0 && ny < HEIGHT) {
	            if (!visited[ny][nx] && grid[ny][nx] < 9 && grid[ny][nx] >= cell.depth + 1) {
	                queue.push({ x: nx, y: ny, depth: grid[ny][nx]});
					visited[ny][nx] = true;
	            }
	        }
	    }
	}
	
	console.log("-> size", size);
	return size;
}	

function resolve2(lines, debug) {
	const grid = lines.map(line => line.trim().split("").map(n => parseInt(n)));
    
	const WIDTH = grid[0].length;
	const HEIGHT = grid.length;
	const bassins = [];
	
	for (let y = 0; y < HEIGHT; y++) {
		for (let x = 0; x < WIDTH; x++) {

			let lowCell = true;
			for (let v of VECTORS) {
				const nx = x + v.x;
				const ny = y + v.y;
				if (nx >= 0 && nx < WIDTH && ny >= 0 && ny < HEIGHT) {
					if (grid[ny][nx] <= grid[y][x]) {
						lowCell = false;
						break;
					}
				}
    	    }
			if (lowCell) {
				bassins.push(basinSize(grid, WIDTH, HEIGHT, x, y));
			}
		}
	}
	
	bassins.sort((a, b) => b - a);
	console.log("bassins", bassins);
	let result = bassins[0] * bassins[1] * bassins[2];

    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "09"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 15) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 572) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 1134) throw new Error("C")
console.log("exo 2 / sample OK");

// 252000 too low
if (resolve2(lines, false) != 847044) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}