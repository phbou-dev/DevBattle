function countInvalidIDs(start, end, debug) {
	let count = 0;
	let total = 0;
	let n = 1;
	while (true) {
		const k = parseInt(("" + n).repeat(2));
		if (k >= start) {
			if (k > end) return [count, total];
			if (debug) console.log(" >", k)
			count++;
			total += k;
		}
		n++;
	}
}

function countInvalidIDs2(start, end, debug) {
	let ids = new Set();
	let count = 0;
	let total = 0;
	let n = 1;
	let maxOcc = ("" + end).length;
	while (true) {
		for (let i = 2; i <= maxOcc; i++) {
			const k = parseInt(("" + n).repeat(i));
			if (k >= start) {
				if (k > end) {
					if (i == 2) return [count, total];
					break;
				}
				if (!ids.has(k)) {
					if (debug) console.log(" >", k)
					count++;
					total += k;
					ids.add(k);
				}
			}
		}		
		n++;
	}
}

function resolve1(lines, debug) {
	const ranges = lines[0];

	let result = 0;
	    
	for (let range of ranges.split(",")) {
		if (debug) console.log("--- range", range)
		let [start, end] = range.split("-").map(Number);
		let [count, total] = countInvalidIDs(start, end, debug);
		if (debug) console.log("=", count, "total", total)
		result += total;
	}

    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
	const ranges = lines[0];

	let result = 0;
	    
	for (let range of ranges.split(",")) {
		if (debug) console.log("--- range", range)
		let [start, end] = range.split("-").map(Number);
		let [count, total] = countInvalidIDs2(start, end, debug);
		if (debug) console.log("=", count, "total", total)
		result += total;
	}

    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2025"
const DAY = "02"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 1227775554) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 54234399924) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 4174379265) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != -1) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}