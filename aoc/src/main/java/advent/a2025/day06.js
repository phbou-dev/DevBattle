
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
	
	const len = lines[0].split(/\s+/).length
	const inverse = [...Array(len)].map(_ => []);
	let operands;
    
    for (let line of lines) {
        if (debug) console.log("--line", line);
		const arr = line.split(/\s+/);
		if (debug) console.log("arr", arr);
		
		if (isNaN(arr[0])) {
			operands = arr;
		} else {
			for (let i of range(len)) inverse[i].push(arr[i]);
		}
    }
    
    let result = 0
	
	for (let i of range(len)) {
		const val = eval(inverse[i].join(operands[i]));
		if (debug) console.log("val", val)
        result += val;
    }
		
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
	lines = lines.map(line => line.replace("\r", ""));
	let operands = lines.pop().trim().split(/\s+/); 
					
	const width = lines[0].length
	const height = lines.length

	let result = 0;
	let arr = [];
	
	for (let x of range(width)) {
		let col = "";
		for (let y of range(height)) col += lines[y][x];
		col = col.trim();
		if (col.length == 0 || x == width - 1) {
			if (x == width - 1) arr.push(col)
			if (debug) console.log("> arr", arr)
			const val = eval(arr.join(operands.shift()));
			result += val;
			arr = [];
		} else {
			arr.push(col)			
		}
	}
		
	console.log("result", result)
	return result
}
	
const fs = require('fs');
const YEAR = "2025"
const DAY = "06"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 4277556) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 4364617236318) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 3263827) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 9077004354241) throw new Error("D")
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