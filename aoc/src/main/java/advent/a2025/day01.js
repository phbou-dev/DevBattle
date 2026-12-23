
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
    
	let result = 0
	let dial = 50;
		
    for (let line of lines) {
        if (debug) console.log("--line", line);
		const dir = line[0];
		let val = parseInt(line.substring(1));
		if (dir == "L") val = -val;
		dial = (dial + val + 10_000) % 100;
		console.log("> dial", dial);
		if (dial == 0) result++;
    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
	lines = lines.map(line => line.trim());
    
	let result = 0
	let dial = 50;
		
    for (let line of lines) {
        if (debug) console.log("--line", line);
		const dir = line[0];
		let val = parseInt(line.substring(1));
		if (dir == "L") val = -val;
		while (val > 100) {
			result++;
			val -= 100			
		}
		while (val < -100) {
			result++;
			val += 100			
		}
		const oldDial = dial;
		dial = dial + val;
		if (dial == 0) {
			result++;
		} else if (dial < 0) {
			if (oldDial > 0) result++;
			dial += 100;
		} else if (dial > 99) {
			result++;
			dial -= 100;			
		}
		
		console.log("> dial", dial, "result", result);
    }
    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2025"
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

if (resolve1(lines, false) != 1165) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 6) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 6496) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}