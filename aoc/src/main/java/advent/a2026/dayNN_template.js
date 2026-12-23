
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
    
    for (let line of lines) {
        if (debug) console.log("--line", line);

    }
    
    let result = 0
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
}

const fs = require('fs');
const YEAR = "2026"
const DAY = "dd"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != -1) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != -1) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != -1) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != -1) throw new Error("D")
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