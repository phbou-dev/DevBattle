
function resolve1(lines, nbDays, debug) {
	
	const fishes = lines.map(line => line.trim())[0].split(",").map(n => parseInt(n));
    
	const days = Array(9).fill(0);
	
	for (let fish of fishes) {
        days[fish]++;
    }
	
	console.log("days initial", days);
	
	for (let i = 0; i < nbDays; i++) {
		const zero = days[0];
		for (let i = 1; i < days.length; i++) {
			days[i - 1] = days[i];
		}
		days[6] += zero;
		days[8] = zero;
		console.log("after day", i + 1, ":", days.join(","));
	}		
	
    let result = days.reduce((a, b) => a + b, 0);
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "06"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, 80, true) != 5934) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, 80, false) != 353274) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve1(linesSample, 256, true) != 26984457539) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve1(lines, 256, false) != 1609314870967) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}