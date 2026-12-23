import { createRequire } from "module";
const require = createRequire(import.meta.url);

import math from 'file://C:/temp/math.js';

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
    
	const inputLines = [];
	let HEIGHT = 0;
	let WIDTH = 0;
	
    for (let line of lines) {
        if (debug) console.log("--line", line);
		
		const regex = /^(\d+),(\d+) -> (\d+),(\d+)$/g

		let groups = [...line.matchAll(regex)][0]
		let [x1, y1, x2, y2] = groups.slice(1, 7)
		console.log("x1", x1, "y1", y1, "x2", x2, "y2", y2);
		inputLines.push({x1: x1, y1: y1, x2: x2, y2: y2});
		
		HEIGHT = Math.max(HEIGHT, y1, y2)
		WIDTH = Math.max(WIDTH, x1, x2)
    }
	
	HEIGHT++;
	WIDTH++;
	const grid = math.zeros(HEIGHT, WIDTH)._data;
	
	for (let line of inputLines) {
	    if (line.x1 == line.x2 || line.y1 == line.y2) {
			for (let x = Math.min(line.x1, line.x2); x <= Math.max(line.x1, line.x2); x++) {
				for (let y = Math.min(line.y1, line.y2); y <= Math.max(line.y1, line.y2); y++) {
					grid[y][x]++;
	            }
			}					
		}
	}		
		
	grid.forEach(l => console.log("l", l.join("")))
	
	let sum = 0
	for (let y = 0; y < HEIGHT; y++) {
		for (let x = 0; x < WIDTH; x++) {
		    if (grid[y][x] >= 2) sum++
		}
	}
    
    console.log("sum", sum)		
	
    return sum;
}


function resolve2(lines, debug) {
	lines = lines.map(line => line.trim());
    
	const inputLines = [];
	let HEIGHT = 0;
	let WIDTH = 0;
	
    for (let line of lines) {
        if (debug) console.log("--line", line);
		
		const regex = /^(\d+),(\d+) -> (\d+),(\d+)$/g

		let groups = [...line.matchAll(regex)][0]
		let [x1, y1, x2, y2] = groups.slice(1, 7)
		console.log("x1", x1, "y1", y1, "x2", x2, "y2", y2);
		inputLines.push({x1: ~~x1, y1: ~~y1, x2: ~~x2, y2: ~~y2});
		
		HEIGHT = Math.max(HEIGHT, y1, y2)
		WIDTH = Math.max(WIDTH, x1, x2)
    }
	
	HEIGHT++;
	WIDTH++;
	const grid = math.zeros(HEIGHT, WIDTH)._data;
	
	for (let line of inputLines) {
	    if (line.x1 == line.x2 || line.y1 == line.y2) {
			for (let x = Math.min(line.x1, line.x2); x <= Math.max(line.x1, line.x2); x++) {
				for (let y = Math.min(line.y1, line.y2); y <= Math.max(line.y1, line.y2); y++) {
					grid[y][x]++;
	            }
			}					
		} else {
			// diagonale
			let xStep = (line.x2 > line.x1) ? 1 : -1;
			let yStep = (line.y2 > line.y1) ? 1 : -1;
			let x = line.x1;
			let y = line.y1;
			while (x != line.x2 + xStep && y != line.y2 + yStep) {
				grid[y][x]++;
				x += xStep;
				y += yStep;
			}
		}
			
	}		
		
	grid.forEach(l => console.log("l", l.join("")))
	
	let sum = 0
	for (let y = 0; y < HEIGHT; y++) {
		for (let x = 0; x < WIDTH; x++) {
		    if (grid[y][x] >= 2) sum++
		}
	}
    
    console.log("sum", sum)		
	
    return sum;
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "05"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 5) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, true) != 4993) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 12) throw new Error("C")
console.log("exo 2 / sample OK");

// 21082 = too low
if (resolve2(lines, false) != 21101) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}