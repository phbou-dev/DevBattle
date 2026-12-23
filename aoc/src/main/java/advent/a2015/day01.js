
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
    
    let result = 0;
    
    for (let line of lines) {
        if (debug) console.log("--line", line);
        for (let c of line) if (c == "(") result++; else if (c == ")") result--;
    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    lines = lines.map(line => line.trim());
    
    let result = 0;
    let floor = 0;
    
    for (let line of lines) {
        if (debug) console.log("--line", line);
        let i = 1;
        for (let c of line) {
            if (c == "(") floor++; else if (c == ")") floor--;
            if (floor < 0) {
                result = i;
                break;
             }
             i++;
        }
    }
    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2015"
const DAY = "01"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 3) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 232) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 1) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 1783) throw new Error("D")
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