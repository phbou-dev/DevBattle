
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
    
    let map = new Map();
    for (let line of lines) {
        if (debug) console.log("--line", line);
        if (map.has(line)) {
            map.set(line, map.get(line) + 1);
        } else {
            map.set(line, 1);
        }
    }
    
    let arr = []
    map.forEach((value, key) => arr.push({key, value}));
    arr.sort((a, b) => b.value - a.value);
    arr.forEach((entry) => console.log("arr", entry));
    
    let result = arr[0].key * arr[1].key * arr[2].key;
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    lines = lines.map(line => line.trim());
    
    let map = new Map();
    for (let line of lines) {
        if (debug) console.log("--line", line);
        if (map.has(line)) {
            map.set(line, map.get(line) + 1);
        } else {
            map.set(line, 1);
        }
    }
    
    let arr = []
    map.forEach((value, key) => arr.push({key, value}));
    arr.sort((a, b) => b.value - a.value);
    arr.forEach((entry) => console.log("arr", entry));
    
    let result = arr[arr.length-1].key * arr[arr.length-2].key * arr[arr.length-3].key;
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2026"
const DAY = "01"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 186276) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 114404778) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 193050) throw new Error("C")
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