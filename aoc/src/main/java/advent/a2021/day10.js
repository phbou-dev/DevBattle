const CHUNKS = new Map();
CHUNKS.set('(', ")");
CHUNKS.set('[', "]");
CHUNKS.set('{', "}");
CHUNKS.set('<', ">");

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());

	const SCORES = new Map();
	SCORES.set(")", 3);
	SCORES.set("]", 57);
	SCORES.set("}", 1197);
	SCORES.set(">", 25137);

	let result = 0;
	    
    for (let line of lines) {
        if (debug) console.log("-----line", line);
		const stack = [];
		let codeLine = ""
		for (let chunk of line) {
			codeLine += chunk;
			if (CHUNKS.has(chunk)) {
				stack.push(CHUNKS.get(chunk));
			} else {
				const expected = stack.pop();
				if (chunk != expected) {
					if (debug) {
						console.log("Last char", codeLine, "is corrupted.");
						console.log("--- expected", expected, "but found", chunk, "instead", "score", SCORES.get(chunk));
					}
					result += SCORES.get(chunk);
					break;
				}
			}
		}
    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
	lines = lines.map(line => line.trim());

	const SCORES = new Map();
	SCORES.set(")", 1);
	SCORES.set("]", 2);
	SCORES.set("}", 3);
	SCORES.set(">", 4);

	let scores = [];
	    
    for (let line of lines) {
        if (debug) console.log("-----line", line);
		const stack = [];
		let codeLine = ""
		let syntaxError = false;
		for (let chunk of line) {
			codeLine += chunk;
			if (CHUNKS.has(chunk)) {
				stack.push(CHUNKS.get(chunk));
			} else {
				const expected = stack.pop();
				if (chunk != expected) {
					if (debug) {
						console.log("Last char", codeLine, "is corrupted.");
						console.log("--- expected", expected, "but found", chunk, "instead");
					}
					syntaxError = true;
					break;
				}
			}
		}
		
		if (!syntaxError && stack.length > 0) {
			const closingString = stack.reverse().join("");
			if (debug) console.log("  > incomplete line, need to complete with", closingString);
			
			let lineScore = 0;
			for (let ch of closingString) {
	            lineScore = (lineScore * 5) + SCORES.get(ch);
			}
            if (debug) console.log("  > line score", lineScore);				
			scores.push(lineScore);
		}	
		
    }

	scores.sort((a, b) => a - b);
	let result = scores[Math.floor(scores.length / 2)];
	    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "10"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 26397) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 392139) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 288957) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 4001832844) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}