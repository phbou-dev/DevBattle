/**
 * Exo bidon, il faut juste éliminer les régions ou même si on optimise à fond ça ne tient pas.
 */

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());

	const regex = /^(\d+)x(\d+): (.+)$/g
	
	const shapes = new Map();
	const regions = [];
	
    while (true) {
		let line = lines.shift();
		if (line == undefined) break;
		
		if (line.match(/^\d+:/)) {
			const id = parseInt(line.substring(0, line.length - 1));
			const form = [];
			line = lines.shift();
			let surface = 0;
			while (line.length > 0) {
				surface += line.split("").reduce((a, c) => a + (c == "#" ? 1 : 0), 0)
				form.push(line);
				line = lines.shift();
			}
			const shape = {id, form, surface, total: form.length * form[0].length};
			shapes.set(id, shape);
			console.log("id", id, "shape", shape)
		} else {
			let groups = [...line.matchAll(regex)][0];
			let [width, len, qty] = groups.slice(1, 4)

			console.log("width", width, "len", len, "qty", qty)
			regions.push({width, len, qty: qty.split(" ").map(Number)})
		}
	}
	
	let result = 0    

	regions.forEach(region => {
		const regionSurface = region.width * region.len;
		
		let sumSurface = 0;
		let total = 0;
		
		for (let i = 0; i < region.qty.length; i++) {
			sumSurface += region.qty[i] * shapes.get(i).surface;
			total += region.qty[i] * shapes.get(i).total;
		}
		
		console.log("----", region)
		console.log("regionSurface", regionSurface, "sumSurface", sumSurface, "total", total);
		console.log("sumSurface", sumSurface <= regionSurface, "total", total <= regionSurface);
		if (total <= regionSurface) result++;
		
	})
    
	console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2025"
const DAY = "12"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 1) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != -1) throw new Error("B")
console.log("exo 1 / jdd OK");

//if (resolve2(linesSample, true) != -1) throw new Error("C")
//console.log("exo 2 / sample OK");

//if (resolve2(lines, false) != -1) throw new Error("D")
//console.log("exo 2 / jdd OK");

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