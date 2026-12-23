
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim().split(""));
	
	let WIDTH = lines[0].length;
	let pos = lines[0].indexOf("S");
	lines[1][pos] = "|";
	if (debug) console.log("--line", lines[0].join(""));

	let result = 0;		
    for (let y of range(1, lines.length - 1)) {
		if (debug) console.log("--line", lines[y].join(""));
		
		for (let x of range(WIDTH)) {
			if (lines[y][x] == "|") {
				let splited = false;
				if (lines[y + 1][x] != "^") {
					lines[y + 1][x] = "|";
				} else {
					if (x > 0 && lines[y + 1][x - 1] != "|") {
						splited = true;
						lines[y + 1][x - 1] = "|"
					}
					if (x < WIDTH - 1 && lines[y + 1][x + 1] != "|") {
						splited = true;
						lines[y + 1][x + 1] = "|"
					}
				}
				if (splited) result++;
			}
		}
		if (debug) console.log(" > result", result);
    }
	if (debug) console.log("--line", lines[lines.length - 1].join(""));
	    
    console.log("result", result)
    return result
}


function resolve2(lines, debug) {
	lines = lines.map(line => line.trim().split(""));
	
	let HEIGHT = lines.length;
	let WIDTH = lines[0].length;
	const ctrs = [... Array(HEIGHT)].map(_ => Array(WIDTH).fill(0));
	
	let pos = lines[0].indexOf("S");
	ctrs[1][pos] = 1;
	if (debug) console.log("--line", lines[0].join(""));

    for (let y of range(1, HEIGHT - 1)) {
		if (debug) console.log("--line", lines[y].join(""));
		
		for (let x of range(WIDTH)) {
			if (ctrs[y][x] > 0) {
				if (lines[y + 1][x] != "^") {
					ctrs[y + 1][x] += ctrs[y][x];
				} else {
					ctrs[y + 1][x - 1] += ctrs[y][x];
					ctrs[y + 1][x + 1] += ctrs[y][x];
				}
			}
		}
		if (debug) console.log(" > ctrs", ctrs[y].reduce((a, c) => a + c));
    }
	if (debug) console.log("--line", lines[HEIGHT - 1].join(""));
	    
	let result = ctrs[HEIGHT - 1].reduce((a, c) => a + c);		
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2025"
const DAY = "07"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 21) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 1698) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 40) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 95408386769474) throw new Error("D")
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