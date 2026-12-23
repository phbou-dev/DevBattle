const MASKS = [];
	
for (let i of range(5)) {
	const mask = Array(5);
	for (let j = 0; j < 5; j++) mask[j] = (i * 5) + j;
	MASKS.push(mask);
}

for (let i of range(5)) {
	const mask = Array(5);
	for (let j of range(5)) mask[j] = (j * 5) + i;
	MASKS.push(mask);
}

function checkIfFinish(marked, i) {
	for (let mask of MASKS) {
		let finish = true;
		for (let j of range(5)) finish = finish && marked[i][mask[j]];
		if (finish) return true;
	}
	return false;
}

function score(finish, boards, marked) {
	let sum = 0;
	for (let i of range(25)) {
		if (!marked[finish][i]) sum += ~~boards[finish][i];
	}
	return sum;
}

function boardToString(board) {
	let r = [];
	for (let i of range(5)) r.push(board.slice(i*5, i*5 + 5).join(","));
	return r.join("\n") 
}

function getAllScores(lines, debug) {
	console.log("MASKS", MASKS);
	lines = lines.map(line => line.trim());
    
	const numbers = lines.shift().split(",");
	const boards = [];
	const marked = [];
	
    for (let i = 0; i < lines.length; i++) {
		let line = lines[i];
        if (debug) console.log("--line", line);

		let board = "";
		for (let j of range(5)) {
			i++;
			board += " " + lines[i];
		}
		board = board.trim().replaceAll("  ", " ").split(" ");
		if (debug) console.log("--board", board.join(","));
		boards.push(board);
		marked.push(Array(25).fill(false));
    }
	
	const finisheds = Array(boards.length).fill(false);
	const scores = []; 
	
	for (let n of numbers) {
		console.log("n", n)
		for (let i of range(boards.length)) {
			if (finisheds[i]) continue;
						
			const b = boards[i];
			//console.log("b", b, "i", i);
			const pos = b.indexOf(n);
			if (pos > -1) marked[i][pos] = true;
			//if (debug) console.log("m0:", marked[i].join(","))
			const finished = checkIfFinish(marked, i);
			if (finished) {
				//if (debug) marked.forEach((m, i) => console.log("i", i, "m:", m.join(",")))
				if (debug) console.log("finish board", i, "=\n" + boardToString(marked[i]))
				scores.push(score(i, boards, marked) * n);
				finisheds[i] = true;
			}
		}
		if (scores.length == boards.length) break;
	}	

	return scores;	    
}

function resolve1(lines, debug) {
	const scores = getAllScores(lines, debug);
	console.log("scores", scores, "=", scores[0]);
	return scores[0];
}

function resolve2(lines, debug) {
	const scores = getAllScores(lines, debug);
	console.log("scores", scores, "=", scores.at(-1));
	return scores.at(-1);
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "04"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 4512) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 6592) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 1924) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 31755) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}