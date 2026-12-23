
function resolve1(lines, N, debug) {
	lines = lines.map(line => line.trim());
	const L = lines.length;
    
	const boxes = [];
    for (let line of lines) {
        if (debug) console.log("--line", line);
		let [x, y, z] = line.split(",").map(Number)
		boxes.push({x, y, z, circuit: -1});
    }
    
	let distances = []
	for (let i of range(L - 1)) {					
		for (let j of range(i+1, L)) {
			if ( i == j) continue;
			const dist = ((boxes[i].x - boxes[j].x) ** 2)
					+ ((boxes[i].y - boxes[j].y) ** 2)
					+ ((boxes[i].z - boxes[j].z) ** 2);
			distances.push({dist, i, j});
		}
	}
	distances.sort((a, b) => a.dist - b.dist)
	
	let circuits = [];
	let result2 = 0; 
	
	for (let iter of range(N)) {
		if ((iter % 100) == 0) console.log("---- iter", iter+1)
		const shortest = distances.shift();
		let shortestPair = [boxes[shortest.i], boxes[shortest.j]]; // Pas utile avec indexes
		let indexes = [shortest.i, shortest.j];
				
		if (debug) console.log("shortestDist", shortest.dist, "pair", shortestPair)
		if (shortestPair == undefined) break;

		if (shortestPair[0].circuit > -1 && shortestPair[1].circuit > -1
				&& shortestPair[0].circuit == shortestPair[1].circuit) {
			if (debug) console.log("already in the same circuit !");
			continue;
		}			
		
		if (shortestPair[0].circuit > -1 && shortestPair[1].circuit > -1 && shortestPair[0].circuit != shortestPair[1].circuit) {
			if (debug) console.log("Paired in different circuit !");
			if (debug) console.log("circuitsSize", circuits.map(a => a.length));
			
			const from = Math.max(shortestPair[0].circuit, shortestPair[1].circuit);
			const to = Math.min(shortestPair[0].circuit, shortestPair[1].circuit);
			
			circuits[from].forEach(e => {
				e.circuit = to;
				circuits[to].push(e);
			});
			circuits[from] = []
			if (debug) console.log(" > circuitsSize", circuits.map(a => a.length));
			if (debug) console.log(" > shortesPair", shortestPair);
			
		} else if (shortestPair[1].circuit > -1) {
			shortestPair[0].circuit = shortestPair[1].circuit;
			circuits[shortestPair[1].circuit].push(shortestPair[0])
			if (debug) console.log("add to circuit", shortestPair[1].circuit, "=", shortestPair[0])
		
		} else if (shortestPair[0].circuit > -1) {
			shortestPair[1].circuit = shortestPair[0].circuit;
			circuits[shortestPair[0].circuit].push(shortestPair[1])
			if (debug) console.log("add to circuit", shortestPair[0].circuit, "=", shortestPair[1])
		
		} else {			
			// New circuit
			shortestPair[0].circuit = circuits.length
			shortestPair[1].circuit = circuits.length
			circuits.push([shortestPair[0], shortestPair[1]]);
			if (debug) console.log("new circuit", circuits.length - 1)
		}
		result2 = shortestPair[0].x * shortestPair[1].x;
		
		if (circuits[0].length == L) break;
	}
	
	const circuitsSize = circuits.map(a => a.length);
	circuitsSize.sort((a, b) => b - a);
	console.log("circuitsSize", circuitsSize);
	
    let result = circuitsSize[0] * circuitsSize[1] * circuitsSize[2];
    console.log("result", result, "result2", result2)
    return [result, result2]
}

const fs = require('fs');
const YEAR = "2025"
const DAY = "08"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, 10, true)[0] != 40) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, 1000, false)[0] != 330786) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve1(linesSample, 100, true)[1] != 25272) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve1(lines, 1_000_000, false)[1] != 3276581616) throw new Error("D")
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