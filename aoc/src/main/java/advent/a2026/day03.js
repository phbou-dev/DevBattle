const LETTERS = "roygbv";

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
    let WIDTH = lines[0].length;
    let HEIGHT = lines.length;
    let MAX_K = Math.max(WIDTH, HEIGHT);
    
    let result = 0;
        
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            if (lines[y][x] == '#') {
                 for (let k = 1; k < MAX_K; k++) {
                    if (y + k >= HEIGHT || x + k >= WIDTH) break;
                    if (lines[y + k][x] == '.') continue;
                    if (lines[y][x + k] == '.') continue;
                    if (lines[y + k][x + k] == '.') continue;
                    result++;
                 }
            }
        }
    }
        
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    lines = lines.map(line => line.trim());
    let WIDTH = lines[0].length;
    let HEIGHT = lines.length;
    let MAX_K = Math.max(WIDTH, HEIGHT);

    let result = 0;
        
    for (let y = 0; y < HEIGHT; y++) {
        for (let x = 0; x < WIDTH; x++) {
            if (lines[y][x] != '#') continue;
            for (let k = 1; k < MAX_K; k++) {
                if (y + k >= HEIGHT || x + k >= WIDTH) break;
                for (let l = 0; l <= MAX_K; l++) {
                    
                    if (y + l >= HEIGHT || lines[y + l][x + k] == '.') continue;
                    if (y + k + l >= HEIGHT || x + k - l < 0 || lines[y + k + l][x + k - l] == '.') continue;
                    if (x - l < 0 || lines[y + k][x - l] == '.') continue;
    
                    result++;
                }
            }
        }
    }
        
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2026"
const DAY = "03"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-inputa2.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let linesA2 = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 5) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(linesA2, true) != 30) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve1(lines, false) != 392) throw new Error("B")
console.log("exo 1 / jdd OK");

//---------------------

if (resolve2(linesSample, true) != 6) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 1976) throw new Error("D")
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