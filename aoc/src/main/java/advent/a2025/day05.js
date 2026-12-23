
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
	const intervals = [];

	let result = 0
	
	while (true) {
		const line = lines.shift();
		if (line.length == 0) break;
		intervals.push(line.split("-").map(Number));
	}
	    
    for (let line of lines) {
        if (debug) console.log("--line", line);
		const n = parseInt(line);
		
		for (let e of intervals) {
			if (n >= e[0] && n <= e[1]) {
				result++;
				break;
			}
		}

    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
	lines = lines.map(line => line.trim());
	const intervals = [];
	
	while (true) {
		const line = lines.shift();
		if (line.length == 0) break;
		let [from, to] = line.split("-").map(Number);
		addInterval(intervals, {from, to});
	}

	if (debug) print(intervals)
	let result = sum(intervals)
   
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2025"
const DAY = "05"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 3) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 811) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 14) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 338189277144473) throw new Error("D")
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

function addInterval(intervals, added) {
	const toDelete = [];
	
	for (let i = 0; i < intervals.length; i++) {
		const interval = intervals[i];
		
		// 5 cas:
		// 1/ aucune intersection : RAS
		if (added.to < interval.from || added.from > interval.to) {
			// ignore
					
		// 2/ Le nouvel intervale est inclus dans l'intervale déjà connu : on l'ignore	
		} else if (added.from >= interval.from && added.to <= interval.to) {
			return;
			
		// 3/ Le nouvel intervale englobe l'intervale déjà connu : on supprime l'intervale déjà connu	
		} else if (interval.from >= added.from && interval.to <= added.to) {
			toDelete.unshift(i);

		// 4/ Il y a une intersection entre la partie haute du nouvel intervale et la basse basse de l'intervale déjà connu
		//    -> on tronque le nouvel intervale	
		} else if (added.to >= interval.from && added.from < interval.from) {
			added.to = interval.from - 1;

		// 5/ Il y a une intersection entre la partie basse du nouvel intervale et la basse haute de l'intervale déjà connu
		//    -> on tronque le nouvel intervale	
		} else if (added.from <= interval.to && added.to > interval.to) {
			added.from = interval.to + 1;
		}
	}
	
	toDelete.forEach(i => intervals.splice(i, 1))
	
	intervals.push(added);
}

function sum(intervals) {
  return intervals.reduce((a, c) => a + (c.to - c.from) + 1, 0);
}

function print(intervals) {
  console.log("intervals:");
  intervals.forEach(e => console.log(">", e))
}
