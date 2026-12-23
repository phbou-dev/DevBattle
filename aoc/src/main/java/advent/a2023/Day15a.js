const fs = require('fs');

hashString = (s) => {
	
	let res = 0
	for (let i = 0; i < s.length; i++) {
		let c = s.charCodeAt(i)
		res += c
		res *= 17
		res = res % 256
	}
	return res
}

findLens = (lenses, instr) => {
    let found = -1;
    for (let i = 0; i < lenses.length; i++) {
        let lens = lenses[i];
        if (lens.etiquet == instr.etiquet) {
            found = i;
            break;
        }
    }
    return found;
}


resolve1 = (filePath) => {
	
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const line = fileContent.trim();

	let sum = 0
	
	for (e of line.split(",")) sum += hashString(e)
	
	console.log("sum", sum)
	return sum
}


resolve2 = (filePath) => {
	
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const line = fileContent.trim();
	let boxes = new Array(256)
	for (let i = 0; i < 256; i++) boxes[i] = [] 
	
	for (e of line.split(",")) {
		let instr = {s: e}
		if (e.includes("-")) {
			instr.etiquet = e.substr(0, e.length - 1)
			instr.op = "-"
		} else {
			let splits = e.split("=") 
			instr.etiquet = splits[0]
			instr.op = "="
			instr.focale = ~~splits[1]
		}
		instr.box = hashString(instr.etiquet)
		console.log("> instr", instr)
		console.log("  > instr.box", instr.box)
		let lenses = boxes[instr.box]
		console.log("  > lenses", lenses)
					
		if (instr.op == '-') {
			
			let found = findLens(lenses, instr);
			console.log("    > found", found)
			console.log("    > before delete", lenses)
			if (found > -1) lenses.splice(found, 1)
			console.log("    > after  delete", lenses)
			
		} else {
			
			let found = findLens(lenses, instr);
			console.log("    > found", found)
			console.log("    > before change", lenses)
			if (found > -1) {
				lenses[found].focale = instr.focale
				lenses[found].s = instr.s
			} else {
				lenses.push(instr)
			}
			console.log("    > after  change", lenses)
			
		}
		//console.log("    > boxes", boxes)
	}

	let sum = 0
	
	for (let i = 0; i < 256; i++) {
		for (let j = 0; j < boxes[i].length; j++) {
			let val = (i + 1) * (j + 1) * boxes[i][j].focale
			console.log("val", val)
			sum += (i + 1) * (j + 1) * boxes[i][j].focale
		} 		
	} 
	
	console.log("sum", sum)
	return sum
}

console.assert(52 == hashString('HASH'), "HASH");
console.assert(30 == hashString('rn=1'), "rn=1");
console.assert(253 == hashString('cm-'), "cm-");

console.assert(1320 == resolve1('C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input15a.txt'), "Exemple");
console.assert(506891 == resolve1('C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input15f.txt'), "Exemple");

console.assert(145 == resolve2('C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input15a.txt'), "Exemple");
console.assert(230462 == resolve2('C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input15f.txt'), "Exemple");

console.log("done")
