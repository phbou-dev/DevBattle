
function resolve1(lines, firstOnly, debug) {
	lines = lines.map(line => line.trim());
    
	const points = []; 
	let part = 1;
	
    for (let line of lines) {
        if (debug) console.log("--line", line);
		if (part === 1) {
			if (line === "") {
				part = 2;
			} else {
				const [x, y] = line.split(",").map(Number);
				points.push({x: x, y: y});
			}
		} else {
			
			const regex = /^fold along (\w+)=(\d+)$/g

			let groups = [...line.matchAll(regex)][0]
			let [axe, val] = groups.slice(1, 7)

			console.log("axe", axe, "val", val);
			
			for (let p of points) {
				if (axe === "x" && p.x > val) {
					p.x = val - (p.x - val);
				}
				if (axe === "y" && p.y > val) {
					p.y = val - (p.y - val);
				}
			}
			if (firstOnly) break; // only first fold
	    }
    }
	
	let WIDTH = 0;
	let HEIGHT = 0;
	for (let p of points) {
        if (p.x > WIDTH) WIDTH = p.x;
        if (p.y > HEIGHT) HEIGHT = p.y;
    }
	HEIGHT++;
    WIDTH++;
	
	const grid = [...Array(HEIGHT)].map(row => Array(WIDTH).fill('.'));
	
    let result = 0
	for (let p of points) {
		if (grid[p.y][p.x] == '.') result++;
		grid[p.y][p.x] = '#';
	}

	grid.forEach(row => console.log(row.join('')));
	
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "13"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true, true) != 17) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, true, false) != 669) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve1(linesSample, false, true) != 16) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve1(lines, false, false) != 90) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}