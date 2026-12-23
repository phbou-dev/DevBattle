
const regex = /^(\w+) x=([\-0-9]+)..([\-0-9]+),y=([\-0-9]+)..([\-0-9]+),z=([\-0-9]+)..([\-0-9]+)$/g

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
	const SIZE = 50;
	const SIZE_CUBE = 101;
	
	const cube = Array(SIZE_CUBE);
	for (let x of range(SIZE_CUBE)) {
		cube[x] = [...Array(SIZE_CUBE)].map(e => Array(SIZE_CUBE).fill(false));
	}
	
	let result = 0
		   
    for (let line of lines) {
        if (debug) console.log("--line", line);

		let groups = [...line.matchAll(regex)][0]
		let [state, xStart, xEnd, yStart, yEnd, zStart, zEnd] = groups.slice(1, 8)

		console.log("state", state, "x", xStart, xEnd, "y", yStart, yEnd, "z", zStart, zEnd);
		
		xStart = parseInt(xStart) + 50;
		xEnd = parseInt(xEnd) + 50;
		yStart = parseInt(yStart) + 50;
		yEnd = parseInt(yEnd) + 50;
		zStart = parseInt(zStart) + 50;
		zEnd = parseInt(zEnd) + 50;
		
		for (let x = xStart; x <= xEnd; x++) {
			if (x < 0 || x >= SIZE_CUBE) continue;
			for (let y = yStart; y <= yEnd; y++) {
				if (y < 0 || y >= SIZE_CUBE) continue;
				for (let z = zStart; z <= zEnd; z++) {
					if (z < 0 || z >= SIZE_CUBE) continue;
					
					if (cube[x][y][z]) result--;
					cube[x][y][z] = (state == "on");
					if (cube[x][y][z]) result++;
				}
			}
		}
		
    }
    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "22"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 590784) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 655005) throw new Error("B")
console.log("exo 1 / jdd OK");

//if (resolve2(linesSample, true) != -1) throw new Error("C")
//console.log("exo 2 / sample OK");

//if (resolve2(lines, false) != -1) throw new Error("D")
//console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}