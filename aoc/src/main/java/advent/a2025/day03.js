/*
Pour le premier exo, une double boucle suffit.

Pour le deuxième, j'ai fait un système de pointeurs début/fin.
Par exemple pour le premier chiffre, on cherche le plus grand chiffre dans les premiers chiffres
de la ligne excepté les 11 derniers chiffres.
Ensuite, on part du chiffre suivant celui que l'on a trouvé précédemment et on ignore les 10 derniers
chiffres, et ainsi de suite.  
*/
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());

	let result = 0
	    
    for (let line of lines) {
        if (debug) console.log("--line", line);
		let max = -1;
		for (let i of range(0, line.length - 1)) {
			for (let j of range(i + 1, line.length)) {
				max = Math.max(max, parseInt(line[i]+line[j]));
			}
		}
		if (debug) console.log("  > max", max);
		result += max;
    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
	lines = lines.map(line => line.trim());

	let result = 0
	    
    for (let line of lines) {
        if (debug) console.log("--line", line);
		
		let n = "";
		let ptr1 = 0;
		let ptr2 = line.length - 12;
		
		for (let i of range(12)) {
			console.log("> ptr1", ptr1, "ptr2", ptr2, "n", n);
			let max = " ";
			for (let j = ptr1; j <= ptr2; j++) {
				if (line[j] > max) {
					ptr1 = j + 1;
					max = line[j];
					console.log("  > max", max, "j", j, "ptr1", ptr1);
				}
			}
			n += max;
			ptr2++;
		}
		console.log(" > n", n);
		result += parseInt(n);
    }
    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2025"
const DAY = "03"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 357) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 17427) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 3121910778619) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 173161749617495) throw new Error("D")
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