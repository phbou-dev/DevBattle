
function resolve1(lines, size, debug) {
	console.log("---- resolve1");
	lines = lines.map(line => line.trim());
    
	let input = parseInput(lines, size, debug);
	mundaneMode(size, input, debug);
	let iterationMax = 8;
	for (let i = 1; i <= iterationMax; i++) recursiveMode(size, input, i, debug)
	let bestPath = findBestPath("T",  power(size, iterationMax+2), iterationMax, input, debug);

    let result = bestPath.to.dist;
    console.log("result", result, "bestPath", bestPath);
    return result
}

function parseInput(lines, size, debug) {
	let input = new Map();
	for (let y = 0; y < lines.length; y += 2 + size + 1 + size + 2) {
		let name = lines[y][6];
		if (debug) console.log("name:", name);

		let recursGrid = new Array(size);
		for (let i = 0; i < size; i++) {
			recursGrid[i] = lines[y + 2 + i].substring(0, size);
			if (debug) console.log("recursGrid[", i, "]:", recursGrid[i]);
		}

		let mundaneGrid = new Array(size);
		for (let i = 0; i < size; i++) {
			mundaneGrid[i] = lines[y + 2 + size + 1 + i].substring(0, size);
			if (debug) console.log("mundaneGrid[", i, "]:", mundaneGrid[i]);
		}
		input.set(name, { name, recursGrid, mundaneGrid, layers: [] });
	}
	return input;
}

function mundaneMode(size, input, debug) {
	if (debug) console.log("----- mundaneMode");
	let SIZE = size * size;

	let names = [...input.keys()];
	for (let name of names) {
		if (debug) console.log("name", name);

		let grid = new Array(SIZE);
		for (let i = 0; i < SIZE; i++) grid[i] = new Array(SIZE);

		for (let y1 = 0; y1 < size; y1++) {
			for (let x1 = 0; x1 < size; x1++) {
				let name2 = input.get(name).recursGrid[y1][x1];
				let mundaneGrid = input.get(name2).mundaneGrid;
				for (let y2 = 0; y2 < size; y2++) {

					for (let x2 = 0; x2 < size; x2++) {
						grid[y1 * size + y2][x1 * size + x2] = mundaneGrid[y2][x2];
					}
				}
			}
		}
		for (let i = 0; i < size * size; i++) if (debug) console.log("> ", grid[i].join(""));

		let paths = [];
		for (let y = 0; y < size * size; y++) {
			if (grid[y][0] == ".") {
				bfs(grid, 0, y, paths, debug)
			}
			if (grid[y][SIZE-1] == ".") {
				bfs(grid, SIZE-1, y, paths, debug)
			}
		}

		for (let x = 0; x < size * size; x++) {
			if (grid[0][x] == ".") {
				bfs(grid, x, 0, paths, debug)
			}
			if (grid[SIZE-1][x] == ".") {
				bfs(grid, x, SIZE-1, paths, debug)
			}
		}

		if (debug) paths.forEach(path => console.log("> path: ", path))
		input.get(name).layers.push(paths);
	}
}

const VECTORS = [{x: 1, y: 0, dir: "R"}, {x: 0, y: 1, dir: "D"}, {x: -1, y: 0, dir: "L"}, {x: 0, y: -1, dir: "U"}]

function bfs(grid, x, y, paths, debug) {
	if (debug) console.log("-- bfs> x", x, "y", y);

	let visited = new Set();
	let queue = [];
	queue.push({x, y, dist: 0})
	visited.add("" + x + "," + y)

	while (queue.length > 0) {
		let curr = queue.shift();

		if ((curr.x != x || curr.y != y) && (curr.x == 0 || curr.x == grid.length-1 || curr.y == 0 || curr.y == grid.length-1)) {
			if (debug) console.log("> found", curr);
			paths.push({from: {x, y}, to: curr});
		}

		for (let vector of VECTORS) {
			let x2 = curr.x + vector.x;
			let y2 = curr.y + vector.y;

			if (y2 < 0 || y2 >= grid.length) continue
			if (x2 < 0 || x2 >= grid[y2].length) continue
			if (grid[y2][x2] == "#") continue;

			let coords = "" + x2 + "," + y2;
			if (visited.has(coords)) continue;
			queue.push({x: x2, y: y2, dist: curr.dist + 1})
			visited.add(coords);
		}
	}
}

function recursiveMode(size, input, iteration, debug) {
	console.log(new Date().toLocaleTimeString("fr-FR"), "--- recursiveMode", iteration);
	let TOTAL_SIZE = size * size;
	for (let i = 0; i < iteration; i++) TOTAL_SIZE *= size;
	let ROOM_SIZE = TOTAL_SIZE / size;
	if (debug) console.log("> SIZE", TOTAL_SIZE, "/", ROOM_SIZE);

	let names = iteration < 8 ? [...input.keys()] : ["T"];
	for (let name of names) {
		console.log(new Date().toLocaleTimeString("fr-FR"), "-- name", name);

		let adj = new Map();

		for (let y1 = 0; y1 < size; y1++) {
			for (let x1 = 0; x1 < size; x1++) {
				let name2 = input.get(name).recursGrid[y1][x1];
				let paths = input.get(name2).layers[iteration -1];

				let dx = x1 * ROOM_SIZE;
				let dy = y1 * ROOM_SIZE;
				paths.forEach(value => {
					let newPath = {from: {x: value.from.x + dx, y: value.from.y + dy},
						to: {x: value.to.x + dx, y: value.to.y + dy, dist : value.to.dist}};
					let newKey = "" + newPath.from.x + "," + newPath.from.y;

					if (debug) console.log("add", newKey, "=", newPath);
					if (adj.has(newKey)) {
						adj.get(newKey).push(newPath);
					} else {
						adj.set(newKey, [newPath]);
					}
				});

			}
		}
		if (debug) adj.forEach((paths, key) => console.log("> paths possibles: ", key, "=", paths))
			
		let newPaths = [];

		for (let pathsFromAPoint of adj.values()) {
			for (let path of pathsFromAPoint) {
				if ((iteration < 8 && (path.from.x == 0 || path.from.x == TOTAL_SIZE-1
						|| path.from.y == 0 || path.from.y == TOTAL_SIZE-1))
					|| (iteration == 8 && path.from.x == 0)) {
		
					bfs2(adj, path.from.x, path.from.y, TOTAL_SIZE, newPaths, debug)
				}
			}
		}

		if (debug) console.log("newPaths: ", newPaths.length);
		if (debug) newPaths.forEach(path => console.log("> path: ", path))
		input.get(name).layers.push(newPaths);

	}
}

function bfs2(adj, x, y, TOTAL_SIZE, paths, debug) {
	if (debug) console.log("-- bfs2> x: ", x, "y", y);

	let visited = new Set();
	let queue = [];
	queue.push({x, y, dist: 0})
	visited.add("" + x + "," + y)

	while (queue.length > 0) {
		let curr = queue.shift();
		if (debug) console.log("> curr", curr);

		if ((curr.x != x || curr.y != y) && (curr.x == 0 || curr.x == TOTAL_SIZE-1 || curr.y == 0 || curr.y == TOTAL_SIZE-1)) {
			//if (debug) console.log("> found", curr);
			paths.push({from: {x, y}, to: curr});
		}

		let pathsFromHere = findPathsFrom(curr.x, curr.y, adj);
		for (let path of pathsFromHere) {
			//if (debug) console.log(">> path FromHere", path);
			let coords = "" + path.to.x + "," + path.to.y;

			if (visited.has(coords)) continue;
			queue.push({x: path.to.x, y: path.to.y, dist: curr.dist + path.to.dist})
			visited.add(coords);
		}

		for (let vector of VECTORS) {
			let x2 = curr.x + vector.x;
			let y2 = curr.y + vector.y;

			if (y2 < 0 || y2 >= TOTAL_SIZE) continue
			if (x2 < 0 || x2 >= TOTAL_SIZE) continue

			let pathsFromHere = findPathsFrom(x2, y2, adj);
			for (let path of pathsFromHere) {
				//if (debug) console.log(">>> path FromHere", path);
				let coords = "" + path.to.x + "," + path.to.y;

				if (visited.has(coords)) continue;
				queue.push({x: path.to.x, y: path.to.y, dist: curr.dist + 1 + path.to.dist})
				visited.add(coords);
			}
		}
	}
}

function findPathsFrom(x, y, paths) {
	let key = "" + x + "," + y;

	let result = paths.get(key);
	return result == undefined ? [] : result;
}

function findBestPath(name, TOTAL_SIZE, iteration, input, debug) {
	let soluce;
	for (let path of input.get(name).layers[iteration]) {
		if (debug) console.log("soluce ? path", path, TOTAL_SIZE - 1);
		if (path.from.x == 0 && path.to.x == TOTAL_SIZE - 1) {
			if (soluce == undefined || soluce.to.dist > path.to.dist) {
				soluce = path;
			}
		}
	}
	return soluce;
}

function power(x, p) {
	let r = 1;
	for (let i = 0; i < p; i++) r *= x;
	return r;
}

const fs = require('fs');
const YEAR = "2026"
const DAY = "12"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, 5, true) != 19472200) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, 19, false) != 908905322234438) throw new Error("B")
console.log("exo 1 / jdd OK");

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