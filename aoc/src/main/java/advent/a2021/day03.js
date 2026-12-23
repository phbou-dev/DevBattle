
function resolve1(lines, debug) {
    
	let nb = lines[0].trim().length;
	let ctrs = Array(nb).fill(0);
	let tot = lines.length;
	
    for (let line of lines) {
        if (debug) console.log("--line", line)
        line = line.trim();

		for (let i = 0; i < nb; i++) ctrs[i] += ~~line[i];
    }
    
	let g = "";
	let e = "";
	let mid = tot >> 1;
	for (let i = 0; i < nb; i++) {
		if (ctrs[i] > mid) {
			g += "1";
			e += "0"
		} else {
			g += "0";
			e += "1";	
		}
	}
	
	console.log("g", g, "e", e)
	console.log("g", parseInt(g, 2), "e", parseInt(e, 2))
	
    let result = parseInt(g, 2) * parseInt(e, 2)
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
	
	let N = lines[0].trim().length;
	lines = lines.map(line => line.trim());
		
	let arr = lines;
	
	for (let i = 0; i < N; i++) {
		if (debug) console.log("i", i, "arr", arr.join(","));
		const arr0 = []; const arr1 = [];
	 
    	for (let e of arr) {
			if (e[i] == "0") arr0.push(e);
			else arr1.push(e)
		}
		
		if (debug) console.log("> ", "arr0", arr0.join(","), "arr1", arr1.join(","));
		
		if (arr1.length >= arr0.length) arr = arr1;
		else arr = arr0;
    }
	if (debug) console.log("==>", arr.join(","));
	
	console.log("or", arr[0], "=", parseInt(arr[0], 2));
	let or = parseInt(arr[0], 2);

	//----
		
	arr = lines;

	for (let i = 0; i < N; i++) {
		if (debug) console.log("i", i, "arr", arr.join(","));
		const arr0 = []; const arr1 = [];
	 
		for (let e of arr) {
			if (e[i] == "0") arr0.push(e);
			else arr1.push(e)
		}
		
		if (debug) console.log("> ", "arr0", arr0.join(","), "arr1", arr1.join(","));
		
		if (arr0.length <= arr1.length) arr = arr0;
		else arr = arr1;
		if (arr.length == 1) break;
	}
	if (debug) console.log("==>", arr.join(","));

	console.log("co2r", arr[0], "=", parseInt(arr[0], 2));
	co2r = parseInt(arr[0], 2);
	
	//----
		
    let result = or * co2r;
    console.log("result", result)
    return result
}
const fs = require('fs');
const YEAR = "2021"
const DAY = "03"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 198) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 3549854) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 230) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 1) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");