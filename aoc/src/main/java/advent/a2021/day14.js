/*

Pour l'exercice 2, l'astuce consiste à stocker le polymere sous forme de
paires d'élèment avec un compteur d'occurence.
 
A la finale, on ne compte que le deuxième élément des paires et on ajoute le premier
élément dy polymere initial.

*/

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
	
	const polymere = lines.shift().split("");
	lines.shift();
	
	const rules = new Map();
	    
    for (let line of lines) {
        if (debug) console.log("--line", line);
		const [pair, insert] = line.split(" -> ");
		rules.set(pair, insert);
    }
	
	for (let i = 0; i < 10; i++) {
		console.log("Step", i + 1);
	    for (let k = polymere.length - 2; k >= 0; k--) {
			const pair = polymere[k] + polymere[k + 1];
			let insert = rules.get(pair);
			if (insert != undefined) {
				polymere.splice(k + 1, 0, insert);
				//console.log("> After insert", pair, ">", insert, "=", polymere.join(""));
			}
		}
		//console.log("After step", i + 1, ":", polymere.join(""));
	}			
    
	const counts = new Map();
	polymere.forEach(c => {
		counts.set(c, (counts.get(c) || 0) + 1);
	});
	let max = 0;
	let min = Number.MAX_SAFE_INTEGER;
	for (let count of counts.values()) {
		if (count > max) max = count;
		if (count < min) min = count;
	}
	
	let result = max - min;

    console.log("result", result)
    return result
}

function resolve2(lines, nbOccurence, debug) {
	lines = lines.map(line => line.trim());
	
	const elements = lines.shift().split("");
	let polymere = new Map();
	for (let i = 0; i < elements.length - 1; i++) {
		const pair = elements[i] + elements[i + 1];
		let ctr = polymere.get(pair);
		if (ctr == undefined) ctr = 0n;
		polymere.set(pair, ctr + 1n);
	}

	lines.shift();
	
	const rules = new Map();
	    
    for (let line of lines) {
        if (debug) console.log("--line", line);
		const [pair, insert] = line.split(" -> ");
		rules.set(pair, insert);
    }
	
	for (let i = 0; i < nbOccurence; i++) {
		console.log("Step", i + 1);

		const newPolymere = new Map();

		polymere.entries().forEach(e => {
			const pair = e[0];
			const ctr = e[1];
			const insert = rules.get(pair);
			if (insert == undefined) throw new Error("Unknown pair: " + pair)
				
			const pair1 = pair[0] + insert;
			let ctr1 = newPolymere.get(pair1);
			if (ctr1 == undefined) ctr1 = 0n;
			newPolymere.set(pair1, ctr1 + ctr);
			
			const pair2 = insert + pair[1];
			let ctr2 = newPolymere.get(pair2);
			if (ctr2 == undefined) ctr2 = 0n;
			newPolymere.set(pair2, ctr2 + ctr);
			
		})
		
		if (debug) {
			console.log("After step:", i + 1, ":");
			newPolymere.keys().forEach(pair => console.log(">", pair, "=", newPolymere.get(pair)));
		}
		polymere = newPolymere;
	}			
    
	const counts = new Map();
	counts.set(elements[0], 1n);
	polymere.keys().forEach(pair => {
		const ctr = polymere.get(pair)
		counts.set(pair[1], BigInt(counts.get(pair[1]) || 0n) + ctr);
	});
	counts.keys().forEach(e => console.log(">", e, "=", counts.get(e)));
		
	let max = 0n;
	let min;
	for (let count of counts.values()) {
		console.log("count:", count);
		if (count > max) max = count;
		if (min == undefined || count < min) min = count;
	}
	
	let result = max - min;

    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "14"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 1588) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 2010) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, 10, true) != 1588n) throw new Error("A2")
console.log("exo 1 / sample OK");

if (resolve2(lines, 10, false) != 2010n) throw new Error("B2")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, 40, true) != 2188189693529n) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, 40, false) != 2437698971143n) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}