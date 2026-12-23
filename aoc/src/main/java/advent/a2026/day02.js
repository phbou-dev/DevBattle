const LETTERS = "roygbv";

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
    let program = lines[0];
    
    let result = getDistance(program, debug)
    console.log("result", result)
    return result
}

function getDistanceV1(program, debug) {
    let curr = 0;
    let result = 0
        
    for (let c of program) {
        let pos = LETTERS.indexOf(c);
        let delta = 0;
        if (pos > curr) {
            delta = pos - curr;
        } else {
            delta = pos - curr + 6;
        }
        if (debug) console.log("c", c, "pos", pos, "delta", delta, "curr", curr);
        result += delta;
        curr = pos;
    }
    return result
}

getDistance=(p)=>{k=0;r=0
for(c of p){p="roygbv".indexOf(c)
r+=p-k+(p<=k?6:0)
k=p}return r}

function resolve2(lines, debug) {
    lines = lines.map(line => line.trim());
    let program = lines[0];
    
    let program2 = "";
    
    for (let l of "rvbgyo") {
        for (let c of program) if (c == l) program2 += c;
    }                                
    if (debug) console.log("program2", program2);
    
    let result = getDistance(program2, debug)
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2026"
const DAY = "02"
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

if (resolve1(linesSample, true) != 16) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 3743) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesA2, true) != 32) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 6241) throw new Error("D")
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