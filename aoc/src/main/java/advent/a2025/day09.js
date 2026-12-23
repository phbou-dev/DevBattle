/*
J'ai réussit en hackant le JDD.
En effet, les points forment un cercle barré horizontalement.
J'ai donc créé 2 JDD avec 2 demi-cercles haut et bas et j'ai fait tourner un algo avec des heuristiques
discutables pour trouver le plus grand rectanle.

Ensuite, j'ai trouvé une solution générale en trouvant les coords de la barre horizontale.
*/

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
    
	const points = [];
    for (let line of lines) {
        if (debug) console.log("--line", line);
		let [x, y] = line.split(",").map(Number)
		points.push({x, y});
    }
	
	const L = lines.length;

	let result = 0	
	for (let i of range(L-1)) {
		for (let j of range(i+1, L)) {
			const area = (Math.abs(points[i].x - points[j].x) + 1)
					* (Math.abs(points[i].y - points[j].y) + 1);
			result = Math.max(result, area);
		}
	}

    console.log("result", result)
    return result
}

function draw(points) {
	const SIZE = 200;
	const grid = [...Array(SIZE + 1)].map(_ => Array(SIZE + 1).fill("."));
	
	const maxValue = points.reduce((a, c) => Math.max(c.x, c.y, a), 0)
	console.log("maxValue", maxValue);
	
	let currX = Math.floor(points[points.length - 1].x * SIZE / maxValue);
	let currY = Math.floor(points[points.length - 1].y * SIZE / maxValue);
	
	points.forEach(e => {
		const x2 = Math.floor(e.x * SIZE / maxValue);
		const y2 = Math.floor(e.y * SIZE / maxValue);

		for (let y of range(Math.min(currY, y2), Math.max(currY, y2)+1))
			for (let x of range(Math.min(currX, x2), Math.max(currX, x2)+1))
				grid[y][x] = "*";
			
		grid[y2][x2] = "#";
		grid[currY][currX] = "#";
		currX = x2;
		currY = y2;
	})
	
	grid.forEach(l => console.log("grid", l.join("")));
}

function resolve2(lines, debug) {
	lines = lines.map(line => line.trim());
		
	const L = lines.length;  
	  
	const points = [];
    for (let line of lines) {
        if (debug) console.log("--line", line);
		let [x, y] = line.split(",").map(Number)
		points.push({x, y});
    }
	draw(points);

	let result = 0	
	for (let i of range(L-1)) {
		for (let j of range(i+1, L)) {
			const area = (Math.abs(points[i].x - points[j].x) + 1)
					* (Math.abs(points[i].y - points[j].y) + 1);
			if (area > result) {
				if (debug) console.log("area", area, "=", points[i], points[j]);
				let pointInsideRect = false;
				let topLeft = false; 
				let topRight = false;
				let botLeft = false;
				let botRight = false;
				
				let fromX = Math.min(points[i].x, points[j].x);
				let toX = Math.max(points[i].x, points[j].x);
				let fromY = Math.min(points[i].y, points[j].y);
				let toY = Math.max(points[i].y, points[j].y);
				for (let k of range(L)) {
					if ((points[k].x > fromX && points[k].x < toX)
							&& (points[k].y > fromY && points[k].y < toY)) {
						pointInsideRect = true
						break;		
					}
					
					if ((points[k].x > fromX && points[k].x < toX)
							&& (points[k].y > fromY && points[k].y < toY)) {
						pointInsideRect = true
						break;		
					}
					
					if (points[k].x <= fromX && points[k].y <= fromY) {
						topLeft = true;
					}
					if (points[k].x >= toX && points[k].y <= fromY) {
						topRight = true;						
					}
					if (points[k].x <= fromX && points[k].y >= toY) {
						botLeft = true;
					}
					if (points[k].x >= toX && points[k].y >= toY) {
						botRight = true;						
					}
				}
				
				if (debug) console.log(">", pointInsideRect, topLeft, topRight, botLeft, botRight);
				
				if (!pointInsideRect && topLeft && topRight && botLeft && botRight)	{
					if (debug) console.log(" ******");
					result = area;
					console.log("Best", area, points[i], points[j]);
				}			
				
			}
		}
	}

    console.log("result", result)
    return result
}


function resolve2b(lines, debug) {
	lines = lines.map(line => line.trim());
		
	const L = lines.length;  
	  
	const points = [];
    for (let line of lines) {
        if (debug) console.log("--line", line);
		let [x, y] = line.split(",").map(Number)
		points.push({x, y});
    }
	draw(points);
	
	const vectors = [];
	let currX = points[L - 1].x;
	let currY = points[L - 1].y;
	for (let point of points) {
		if (Math.abs(currX - point.x) > 5_000) {
			console.log("add vector", {x1: currX, y1: currY, x2: point.x, y2: point.y})
			vectors.push({x1: currX, y1: currY, x2: point.x, y2: point.y});
		}
		currX = point.x;
		currY = point.y;
	}
	
	let downBar = Math.min(vectors[0].y1, vectors[1].y1)
	let upBar = Math.max(vectors[0].y1, vectors[1].y1)
	console.log("downBar", downBar, "upBar", upBar)
	
	let result = 0	
	for (let i of range(L-1)) {
		for (let j of range(i+1, L)) {
			
			if ((points[i].y <= downBar && points[j].y <= downBar) || (points[j].y >= upBar && points[i].y >= upBar)) {
				//ok
			} else {
				continue;
			} 
			
			const area = (Math.abs(points[i].x - points[j].x) + 1)
					* (Math.abs(points[i].y - points[j].y) + 1);
			if (area > result) {
				if (debug) console.log("area", area, "=", points[i], points[j]);
				let pointInsideRect = false;
				let topLeft = false; 
				let topRight = false;
				let botLeft = false;
				let botRight = false;
				
				let fromX = Math.min(points[i].x, points[j].x);
				let toX = Math.max(points[i].x, points[j].x);
				let fromY = Math.min(points[i].y, points[j].y);
				let toY = Math.max(points[i].y, points[j].y);
				for (let k of range(L)) {
					if ((points[k].x > fromX && points[k].x < toX)
							&& (points[k].y > fromY && points[k].y < toY)) {
						pointInsideRect = true
						break;		
					}
					
					if ((points[k].x > fromX && points[k].x < toX)
							&& (points[k].y > fromY && points[k].y < toY)) {
						pointInsideRect = true
						break;		
					}
					
					if (points[k].x <= fromX && points[k].y <= fromY) {
						topLeft = true;
					}
					if (points[k].x >= toX && points[k].y <= fromY) {
						topRight = true;						
					}
					if (points[k].x <= fromX && points[k].y >= toY) {
						botLeft = true;
					}
					if (points[k].x >= toX && points[k].y >= toY) {
						botRight = true;						
					}
				}
				
				if (debug) console.log(">", pointInsideRect, topLeft, topRight, botLeft, botRight);
				
				if (!pointInsideRect && topLeft && topRight && botLeft && botRight)	{
					if (debug) console.log(" ******");
					result = area;
					console.log("Best", area, points[i], points[j]);
				}			
				
			}
		}
	}

    console.log("result", result)
    return result
}
const fs = require('fs');
const YEAR = "2025"
const DAY = "09"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 50) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 4733727792) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 24) throw new Error("C")
console.log("exo 2 / sample OK");

// Ne fonctionne pas avec le JDD entier.
// Je l'ai découpé en 2.

//if (resolve2(lines, false) != -1) throw new Error("D")
//console.log("exo 2 / jdd OK");

filePath = `../../../resources/a${YEAR}/${DAY}-input1.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
lines = fileContent.split('\n');

const r1 = resolve2(lines, false);

filePath = `../../../resources/a${YEAR}/${DAY}-input2.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
lines = fileContent.split('\n');

const r2 = resolve2(lines, false);

const result = Math.max(r1, r2);

if (result != 1566346198) throw new Error("D")
console.log("exo 2 / jdd OK");


filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
lines = fileContent.split('\n');

if (resolve2b(lines, false) != 1566346198) throw new Error("E")
console.log("exo 2b / jdd OK");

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