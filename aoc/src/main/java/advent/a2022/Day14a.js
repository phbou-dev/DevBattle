const fs = require('fs');

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2022/input14f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

printCarte = (carte, maxProf, start, end) => {
	console.log("carte:")
	for (let i = 0; i <= maxProf+1; i++) {
		console.log(carte[i].slice(start, end+1).join(""))
	}
}

let carte = new Array(175)
for (let i = 0; i < carte.length; i++) carte[i] = ".".repeat(1000).split("")
carte[0][500] = "+"

let maxDist = 0; let minDist = 9999; let maxProf = 0; let minProf = 9999;

for (let i = 0; i < lines.length; i++) {
	let line = lines[i];
    if (line.length == 0) break;
    
    let coords = line.trim().split(" -> ")
    console.log("coords", coords)

	let prof, dist
	    
    for (let j = 0; j < coords.length; j++) {
		[coordsDist, coordsProf] = coords[j].split(",").map(Number)
		
		maxDist = Math.max(maxDist, coordsDist)
		minDist = Math.min(minDist, coordsDist)
		maxProf = Math.max(maxProf, coordsProf)
		minProf = Math.min(minProf, coordsProf)
		
		if (j == 0) {
			prof = coordsProf
			dist = coordsDist
			console.log("prof", prof, "dist", dist)
			
		} else {

			if (coordsProf > prof) for (let k = prof; k <= coordsProf; k++) carte[k][dist] = "#"
			if (coordsProf < prof) for (let k = coordsProf; k <= prof; k++) carte[k][dist] = "#"

			if (coordsDist > dist) for (let k = dist; k <= coordsDist; k++) carte[prof][k] = "#"
			if (coordsDist < dist) for (let k = coordsDist; k <= dist; k++) carte[prof][k] = "#"

			prof = coordsProf
			dist = coordsDist
		}
		
	}
}

console.log("minDist", minDist, "maxDist", maxDist, "minProf", minProf, "maxProf", maxProf)

carte[maxProf + 2] = '#'.repeat(1000).split("")

printCarte(carte, maxProf+2, minDist-1, maxDist+1)

let nbGrains = 0;
let exo = '1'

while (true) {
	let dist = 500
	let prof = 0;
	
	let bloq
	
	if (carte[prof][dist] == 'O') {
		break;
	}
	
	while (true) {
		if (carte[prof + 1][dist] == '.') {
			prof++
		} else if (carte[prof + 1][dist - 1] == '.') {
			prof++
			dist--
		} else if (carte[prof + 1][dist + 1] == '.') {
			prof++
			dist++
		} else {
			carte[prof][dist] = 'O'
			bloq = true
			break
		}			
		
		if (exo == '1' && prof > maxProf) {
			bloq = false
			break
		}
	}

	if (exo == '1' && !bloq) break	
	
	nbGrains++
	
	if (nbGrains % 10 == 0) printCarte(carte, maxProf+2, minDist-1, maxDist+1)
	//if (nbGrains > 20) break;
}

printCarte(carte, maxProf+2, minDist-1, maxDist+1)

console.log("nbGrains", nbGrains)

// exo 1 : 1133
// exo 2 : 27566
