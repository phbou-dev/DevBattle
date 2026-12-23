
const TRANSFO = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];

function hasTransfo(v1, v2) {
	const transfos = [];	
	for (let t of TRANSFO) {
		if (	   Math.abs(v1[0]) == Math.abs(v2[t[0]])
				&& Math.abs(v1[1]) == Math.abs(v2[t[1]])
				&& Math.abs(v1[2]) == Math.abs(v2[t[2]])) {
            transfos.push([t[0], t[1], t[2], (v1[0] == v2[t[0]] ? 1 : -1), (v1[1] == v2[t[1]] ? 1 : -1), (v1[2] == v2[t[2]] ? 1 : -1)]);
		}            
    }
	return transfos;
}

function findCommonBeacons(s1, s2) {
	const debug = false;

	const commonBeacons = new Map();
	
	for (let b1 of s1.beacons) {
		if (debug) console.log("-------- checking beacon", b1.coords);
		for (let b2 of s2.beacons) {
			//console.log("> checking beacon", b2.coords, b2.coords);
	        const commonTransfos = new Map();
			for (let v1 of b1.vectors) {
				for (let v2 of b2.vectors) {
					const transfos = hasTransfo(v1, v2);
					for (let t of transfos) {
						let key = "[" + t.join(", ") + "]";
						if (!commonTransfos.has(key)) commonTransfos.set(key, {count: 1, t});
						else commonTransfos.get(key).count++;
					}
					//if (transfos.length > 0) console.log(">> find vectors", v1, v2, "= transfos", transfos);
				}
			}
			commonTransfos.forEach((value, key) => {
				if (debug) console.log("-> commonTransfos", key, "value", value.count);
				if (value.count >= 5) {
					if (debug) console.log("found identical beacons", b1.coords, b2.coords, "with transfo", key);
					if (!commonBeacons.has(key)) commonBeacons.set(key, {transfo: value.t, pairs: [[b1.coords, b2.coords]]});
					else commonBeacons.get(key).pairs.push([b1.coords, b2.coords]);
				}
			});
		}
	}
	
	for (let k of commonBeacons.keys()) {
		const v = commonBeacons.get(k);
		//if (debug) 
		console.log("common beacon group: transfo", v.transfo, "pairs:", v.pairs.length, "sample:", v.pairs[0]);
		v.pairs.forEach(p => console.log(" >", p[0], "<->", p[1]));
		return {transfo: v.transfo, sample: v.pairs[0]};
	};

}					

function applyTransfo(scannerBase, scanner, rule) {
	const debug = true;
	
	scanner.coords = [
		rule.sample[0][0] - (rule.transfo[rule.transfo[0] + 3] * rule.sample[1][rule.transfo[0]]),
        rule.sample[0][1] - (rule.transfo[rule.transfo[1] + 3] * rule.sample[1][rule.transfo[1]]),
        rule.sample[0][2] - (rule.transfo[rule.transfo[2] + 3] * rule.sample[1][rule.transfo[2]])
	];
	if (debug) console.log("scanner", scanner.id, "coords set to", scanner.coords);
	
	for (let beacon of scanner.beacons) {
		const oldCoords = beacon.coords.slice();
		beacon.coords = [
			scanner.coords[0] + (rule.transfo[rule.transfo[0] + 3] * oldCoords[rule.transfo[0]]),
			scanner.coords[1] + (rule.transfo[rule.transfo[1] + 3] * oldCoords[rule.transfo[1]]),
			scanner.coords[2] + (rule.transfo[rule.transfo[2] + 3] * oldCoords[rule.transfo[2]])
		];
	    if (debug) console.log(" > beacon", oldCoords, "transformed to", beacon.coords);
	}
	//calculateVectors(scanner.beacons);		
}

function calculateVectors(beacons) {
	for (let b of beacons) b.vectors = [];
	
	for (let i of range(beacons.length - 1)) {
		for (let j = i + 1; j < beacons.length; j++) {
			const vector = [
					beacons[j].coords[0] - beacons[i].coords[0],
					beacons[j].coords[1] - beacons[i].coords[1],
					beacons[j].coords[2] - beacons[i].coords[2]
			];
			beacons[i].vectors.push(vector);
			beacons[j].vectors.push(vector.map(v => -v));
		}
	}
}

function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
	
	const regex = /^--- scanner (\d+) ---$/g

	const scanners = [];
	
    while (lines.length > 0) {
		let line = lines.shift();
        if (debug) console.log("--line", line);

		let groups = [...line.matchAll(regex)][0]
		let [scannerId] = groups.slice(1, 2)
		console.log("scannerId", scannerId);
		
		const beacons = [];
		
		line = lines.shift();
		while (line.length > 0) {
			beacons.push({coords: line.split(",").map(Number), vectors: []});
			line = lines.shift();
		} 

		calculateVectors(beacons);
	    scanners.push({id: scannerId, beacons});
    }

	scanners[0].coords = [0, 0, 0]; 

	// Tests unitaires sur des paires de scanners connues

	/*
	let s1 = 0; let s2 = 1;
	console.log("compare scanners", s1, "and", s2);
	let rule = findCommonBeacons(scanners[s1], scanners[s2]);
	console.log("rule", rule);
	applyTransfo(scanners[s1], scanners[s2], rule)
	
	if (scanners[s2].coords.join(",") != "68,-1246,-43") throw new Error("Y0");

	s1 = 1; s2 = 4;
	console.log("compare scanners", s1, "and", s2);
	rule = findCommonBeacons(scanners[s1], scanners[s2]);
	console.log("rule", rule);
	applyTransfo(scanners[s1], scanners[s2], rule)
	
	if (scanners[s2].coords.join(",") != "-20,-1133,1061") throw new Error("Y1");
	*/

	// On teste toutes les paires de scanners

	//while (true) {
	for (let i = 0; i < scanners.length; i++) {
		
		for (let s1 = 0; s1 < scanners.length - 1; s1++) {
			if (scanners[s1].coords == undefined) continue;
			
			for (let s2 = s1 + 1; s2 < scanners.length; s2++) {
				if (scanners[s2].coords != undefined) continue;
				
				console.log("#######################################");
				console.log("Compare scanners", s1, "and", s2);
				console.log("#######################################");
				const rule = findCommonBeacons(scanners[s1], scanners[s2]);
				if (rule != undefined) {
					console.log("rule", rule);
					applyTransfo(scanners[s1], scanners[s2], rule)
				}

			}
		}
	}
	
	for (let s of scanners) console.log("scanner", s.id, "at", s.coords);

	const allBeacons = new Set();
	for (let s of scanners) {
		s.beacons.forEach(b => {
			allBeacons.add(b.coords.join(","));
		});
	}

    let result = allBeacons.size;
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "19"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 79) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != -1) throw new Error("B")
console.log("exo 1 / jdd OK");

//if (resolve2(linesSample, true) != -1) throw new Error("C")
//console.log("exo 2 / sample OK");

//if (resolve2(lines, false) != -1) throw new Error("D")
//console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}

/*

const vectorsLength = new Set();
const vectorsByLength = new Map();

for (let i of range(beacons.length - 1)) {
	for (let j = i + 1; j < beacons.length; j++) {
		const len = Math.abs(beacons[i][0] - beacons[j][0]) + Math.abs(beacons[i][1] - beacons[j][1]) + Math.abs(beacons[i][2] - beacons[j][2]);
		if (!vectorsByLength.has(len)) vectorsByLength.set(len, []);
		vectorsByLength.get(len).push([beacons[i], beacons[j]]);
		if (vectorsLength.has(len)) console.log("duplicate len", len, "for beacons", beacons[i], beacons[j]);
		vectorsLength.add(len);
	}
}

vectorsByLength.forEach((pairs, len) => {
	if (pairs.length > 1) {
		console.log("len", len, "has", pairs.length, "pairs:", pairs);
	}
});

//console.log("vectorsLength", vectorsLength)

scanners.push({id: scannerId, beacons, vectorsLength})


for (let s1 = 0; s1 < scanners.length - 1; s1++) {
	for (let s2 = s1 + 1; s2 < scanners.length; s2++) {
		console.log("compare scanners", s1, "and", s2, "=",
			 scanners[s1].vectorsLength.intersection(scanners[s2].vectorsLength).size);
	}
}

*/