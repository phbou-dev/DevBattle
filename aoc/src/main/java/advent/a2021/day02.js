
function resolve1(lines, debug) {
    
	let depth = 0;
	let pos = 0;
	
    for (let line of lines) {
        if (debug) console.log("--line", line)
        line = line.trim();
		let [f, n] = line.split(" ");
		if (f == "forward") pos += ~~n;
		if (f == "down") depth += ~~n;
		if (f == "up") depth -= ~~n;
    }
    
    let result = depth * pos;
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    
	let aim = 0;
	let depth = 0;
	let pos = 0;
	
    for (let line of lines) {
        if (debug) console.log("--line", line)
        line = line.trim();
		let [f, n] = line.split(" ");
		if (f == "forward") {
			pos += ~~n;
			depth += aim * ~~n
		}
		if (f == "down") aim += ~~n;
		if (f == "up") aim -= ~~n;
		if (debug) console.log(" > pos", pos, "depth", depth, "aim", aim)
    }
    
    let result = depth * pos;
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "02"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 150) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 1714680) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 900) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 1) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");