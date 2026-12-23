
function calculateSum(crabs, test, COSTS) {
	let sum = 0;
	for (let crab of crabs) {
		sum += COSTS[Math.abs(test - crab)];
	}
	return sum;
}

function resolve1(lines, linear, debug) {
	
	const crabs = lines.map(line => line.trim())[0].split(",").map(n => parseInt(n));
	const MAX = Math.max(...crabs);
	console.log("MAX", MAX);

	let LINEAR_COST = range(MAX + 1);
	let EXPO_COSTS = [...Array(MAX + 1)].map((v, i) => (i * (i+1)) / 2);

	console.log("EXPO_COSTS", EXPO_COSTS.join(",")) 

	let min_value = Number.MAX_SAFE_INTEGER;
	let min_i = -1;
	
	for (let test = 0; test < MAX; test++) {
		let sum_linear = calculateSum(crabs, test, linear ? LINEAR_COST : EXPO_COSTS);
		if (debug) console.log("linear result for", test, "=", sum_linear, ">", min_i, min_value)
		if (sum_linear < min_value) {
			min_value = sum_linear;
			min_i = test;
		}
	}

	let result = min_value;
    console.log("result", result)

    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "07"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true, true) != 37) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, true, false) != 336701) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve1(linesSample, false, true) != 168) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve1(lines, false, false) != 95167302) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}