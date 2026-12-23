const VECTORS = [{x: 1, y: 0, dir: "R"}, {x: 0, y: 1, dir: "D"}, {x: -1, y: 0, dir: "L"}, {x: 0, y: -1, dir: "U"}]

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
    
	let result = 1;
	for (let y = 0; y < lines.length; y++) {
		let totalRegion = 0
    	for (let x = 0; x < lines[y].length; x++) {
			if (lines[y][x] == "@") {
				totalRegion += bfs_distance(lines, x, y, debug);
			}
		}
		if (totalRegion > 0) result *= totalRegion;
    }
    
    console.log("result", result)
    return result
}

function bfs_distance(lines, x, y, debug) {
	if (debug) console.log("-- bfs_distance> x", x, "y", y);

	let visited = new Set();
	let queue = [];
	queue.push({x, y, dist: 0})
	visited.add("" + x + "," + y)

	while (queue.length > 0) {
		let curr = queue.shift();

		if (lines[curr.y][curr.x] == "S") {
			if (debug) console.log("-- bfs_distance> dist", curr.dist);
			return curr.dist;
		}

		for (let vector of VECTORS) {
			let x2 = curr.x + vector.x;
			let y2 = curr.y + vector.y;

			if (y2 < 0 || y2 >= lines.length) continue
			if (x2 < 0 || x2 >= lines[y2].length) continue
			if (lines[y2][x2] == "#") continue;

			let coords = "" + x2 + "," + y2;
			if (visited.has(coords)) continue;
			queue.push({x: x2, y: y2, dist: curr.dist + 1})
			visited.add(coords);
		}
	}
}

function resolve2(lines, debug) {
	lines = lines.map(line => line.trim());
    
    let distFromShelters = new Array(lines.length);
    for (let y of range(lines.length)) distFromShelters[y] = new Array(lines[y].length).fill(99);
    
    for (let y of range(lines.length)) {
        for (let x of range(lines[y].length)) {
            if (lines[y][x] == "S") {
                bfs_distancesFromShelters(lines, x, y, distFromShelters, debug);
            }
        }
    }
    distFromShelters.forEach(line => console.log(line.join(",")));
            
	let result = 1;
    let nbZones = 0;
	for (let y = 0; y < lines.length; y++) {
		let xRobots = [];
    	for (let x = 0; x < lines[y].length; x++) {
			if (lines[y][x] == "@") {
				xRobots.push(x);
			}
		}
		if (xRobots.length > 0) {
			result *= bfs_multi_robots(lines, xRobots, y, distFromShelters, debug, nbZones++);
		}
    }
    
    console.log("result", result)
    return result
}

function bfs_distancesFromShelters(lines, x, y, distFromShelters, debug) {
    if (debug) console.log("-- bfs_distanceFromShelters> x", x, "y", y);

    let visited = new Set();
    let queue = [];
    queue.push({x, y, dist: 0})
    visited.add("" + x + "," + y)

    while (queue.length > 0) {
        let curr = queue.shift();
        distFromShelters[curr.y][curr.x] = curr.dist;

        for (let vector of VECTORS) {
            let x2 = curr.x + vector.x;
            let y2 = curr.y + vector.y;

            if (y2 < 0 || y2 >= lines.length) continue
            if (x2 < 0 || x2 >= lines[y2].length) continue
            if (lines[y2][x2] == "#") continue;

            let coords = "" + x2 + "," + y2;
            if (visited.has(coords)) continue;
            queue.push({x: x2, y: y2, dist: curr.dist + 1})
            visited.add(coords);
        }
    }
}

function bfs_multi_robots(lines, xRobots, y, distFromShelters, debug, nbZones) {
	console.log("-- bfs_multi_robots> robots", xRobots, "y", y);

    let minDist = 999_999;
    let minInstrs = "?";
	let visited = new Map();
	let queue = [];

	let robots = [];
	xRobots.forEach(x => robots.push({x, y}))
	queue.push({dist: 0, instrs: "", robots})
	visited.set(toString(robots), 0)

    let ctr = 0;
	while (queue.length > 0) {
        //if (ctr++ > 5) break;

		let curr = queue.shift();
        ctr++;
        if ((ctr % 1000) == 0 || debug) console.log(nbZones, "curr", curr.dist, curr.instrs, "sc", curr.score, "/ minDist", minDist, "Q", queue.length); 

        let minDistToFinish = calculateMinDistToFinish(curr.robots, distFromShelters);
        
        if (curr.dist + minDistToFinish >= minDist) {
            if (debug) console.log(">> ignored> curr.dist", curr.dist, "+", minDistToFinish, ">= minDist");
            continue;
        }
        
		let finished = true;
		for (let robot of curr.robots) {
			if (lines[robot.y][robot.x] != "S") {
				finished = false;
				break;
			}	
		}
		if (finished) {
			if (debug) console.log(">>>>> found", curr.dist);
            minDist = Math.min(minDist, curr.dist);
            minInstrs = curr.instrs;
            continue;
		}

		for (let vector of VECTORS) {

			let robots2 = [];
			for (let robot of curr.robots) {
				let x2 = robot.x + vector.x;
				let y2 = robot.y + vector.y;
				if (lines[y2][x2] == "#") {
					robots2.push({x: robot.x, y: robot.y});
				} else {
					robots2.push({x: x2, y: y2});
				}
			}

			let key = toString(robots2);
            minDistToFinish = calculateMinDistToFinish(robots2, distFromShelters);
            
			if (visited.has(key) && curr.dist + 1 >= visited.get(key)) continue;
            let score = curr.dist + 1 + minDistToFinish;
            let node = {dist: curr.dist + 1, instrs: curr.instrs + vector.dir, robots: robots2, score}
                    
			insertInQueue(queue, node);
			visited.set(key, curr.dist + 1);
		}
	}
    console.log("minDist", minDist, minInstrs);
    return minDist;
}

function toString(robots) {
	return robots.map(coords => ""+coords.x+","+coords.y).join("|");
}

function calculateMinDistToFinish(robots, distFromShelters) {
    return robots.map(r => distFromShelters[r.y][r.x]).reduce((a, b) => Math.max(a, b));
}

function insertInQueue(queue, node) {
    for (let i of range(queue.length)) {
        if (node.score < queue[i].score) {
            queue.splice(i, 0, node)
            return;
        }
    }
    queue.push(node)
}

const fs = require('fs');
const YEAR = "2026"
const DAY = "10"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 48384) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 38849740800) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 11424) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 735112300) throw new Error("D")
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