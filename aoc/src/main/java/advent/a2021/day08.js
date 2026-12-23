/*
ab = 1 CF
dab = 7 ACF
-> le A est d

eafb = 4 bcdf

2 3 5
bcdef = 5 car inclus dans le 9
acdfg = 2 par déduction
abcdf = le 3 car dab en commun



0 6 9
abcdef = 9 car le 3 est le commun -> B = e
abcdeg = 0 car ab commun avec le 1 et que ce n'est pas le 9
-> le D est f
bcdefg = 6 par déduction
-> F = b car seul commun avec 1
-> C = a déduction sur le 1

avec le 9 le G est le c

acedgfb = 8

----------------

Eurictique par length :
len 2 => 1
len 3 => 7
len 4 => 4
len 8 => 8

parmis les len=5
si le 7 est inclus dedans alors c'est le 3

parmis les len=6
si le 3 est inclus dedans alors c'est le 9

parmis les len=6 inconnus
si le 1 est inclus dedans alors c'est le 0

parmis les len=6 inconnus
le restant est le 6

parmis les len=5 inconnus
Si il est inclus dans le 9 alors c'est le 5

parmis les len=5 inconnus
Le restant est le 2

*/

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());

	let result = 0
	    
    for (let line of lines) {
        if (debug) console.log("--line", line);
		const parts = line.split(" | ");
		const outputs = parts[1].split(" ");

		for (let e of outputs) {
			if (debug) console.log("output", e);
			if (e.length == 2 || e.length == 3 || e.length == 4 || e.length == 7) {
				result++;
			}		
		}
		
    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
	lines = lines.map(line => line.trim());

	let result = 0
	    
    for (let line of lines) {
        if (debug) console.log("--line", line);
		const parts = line.split(" | ");
		let patterns = parts[0].split(" ");
		const outputs = parts[1].split(" ");
		const byLength = [...Array(9)].map(e => []); // Regroupement des patterns par longueur
		const digits = Array(10); // Pattern sélectionné pour chaque chiffre
		
		patterns = patterns.map(p => {
			const o = {
				pattern: p.split("").sort().join(""), 
				set: new Set(p.split("")),
				digit: -1
			}
			byLength[p.length].push(o);
			return o;
		})
		
		console.log("patterns", patterns)
		console.log("byLength", byLength)
		
		// Heuristique par longueur
		digits[1] = byLength[2][0];
		digits[7] = byLength[3][0];
		digits[4] = byLength[4][0];
		digits[8] = byLength[7][0];

//		parmis les len=5
//		si le 7 est inclus dedans alors c'est le 3
		patterns.filter(p => p.pattern.length == 5)
			.filter(p => p.set.isSupersetOf(digits[7].set))
			.forEach(p => {
				digits[3] = p;
				p.digit = 3
			});

//		parmis les len=6
//		si le 3 est inclus dedans alors c'est le 9
		patterns.filter(p => p.pattern.length == 6)
			.filter(p => p.set.isSupersetOf(digits[3].set))
			.forEach(p => {
				digits[9] = p;
				p.digit = 9
			});
	
//		parmis les len=6 inconnus
//		si le 1 est inclus dedans alors c'est le 0
		patterns.filter(p => p.pattern.length == 6)
			.filter(p => p.digit == -1)
			.filter(p => p.set.isSupersetOf(digits[1].set))
			.forEach(p => {
				digits[0] = p;
				p.digit = 0
			});

//		parmis les len=6 inconnus
//		le restant est le 6
		patterns.filter(p => p.pattern.length == 6)
			.filter(p => p.digit == -1)
			.forEach(p => {
				digits[6] = p;
				p.digit = 6
			});

//		parmis les len=5 inconnus
//		Si il est inclus dans le 9 alors c'est le 5
		patterns.filter(p => p.pattern.length == 5)
			.filter(p => p.digit == -1)
			.filter(p => p.set.isSubsetOf(digits[9].set))
			.forEach(p => {
				digits[5] = p;
				p.digit = 5
			});

//		parmis les len=5 inconnus
//		Le restant est le 2
		patterns.filter(p => p.pattern.length == 5)
			.filter(p => p.digit == -1)
			.forEach(p => {
				digits[2] = p;
				p.digit = 2
			});

		digits.forEach((v, i) => console.log(i, "=", v))
		
		const patternDecod = new Map(); // Lien pattern -> chiffre
		digits.forEach((v, i) => {
			console.log(i, "=", v);
			patternDecod.set(v.pattern, i)
		})

		let s = "";
		for (let e of outputs) s += patternDecod.get(e.split("").sort().join(""))
		if (debug) console.log("s", s);
	    
		result += parseInt(s);
    }
    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "08"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 26) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 416) throw new Error("B")
console.log("exo 1 / jdd OK");

let sample = ["acedgfb cdfbe gcdfa fbcad dab cefabd cdfgeb eafb cagedb ab | cdfeb fcadb cdfeb cdbaf"];
if (resolve2(sample, true) != 5353) throw new Error("C0")
console.log("exo 2 / sample 0 OK");

if (resolve2(linesSample, true) != 61229) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 1) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}