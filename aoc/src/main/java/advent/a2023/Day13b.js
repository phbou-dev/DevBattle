const fs = require('fs');

nbCharsDifference = (a, b) => {
	if (a.length != b.length) throw("Erreur")
	let nb = 0;
	for (let i = 0; i < a.length; i++) {
		if (a[i] != b[i]) nb++
	}
	return nb
}

lineOfSymetrieWithModification = (t) => {
	console.log("lineOfSymetrie:\n" + t.join("\n"))
	for (let i = 1; i < t.length; i++) {
		//console.log("> i", i)
		
		let nbTotalDeCarDifferent = 0
		for (let j = 0; i - j - 1 >= 0 && i + j < t.length; j++) {
			//console.log("  > i", i, "j", j, "i - j - 1", i - j - 1, "=", t[i - j - 1], "i + j", i + j, "=", t[i + j])
			let nb = nbCharsDifference(t[i - j - 1], t[i + j])
			//console.log("    > nb", nb)
			
			nbTotalDeCarDifferent += nb
			if (nbTotalDeCarDifferent > 1) {
				//console.log("    pas de symetrie en", i)
  				break
			}
		}
		if (nbTotalDeCarDifferent == 1) return i;
	}
	return 0
}

resolve = (filePath) => {
	
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const lines = fileContent.split('\n');
	for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()

	let sum = 0
	
	for (let i = 0; i < lines.length; i++) {
	  let line = lines[i].trim()
	  console.log("---- line", line)
	
	  let t = []
	  let inv = new Array(line.length).fill("")
	    
	  while (line.length > 0) {
		  t.push(line)
		  for (let j= 0; j < line.length; j++) inv[j] += line[j]
		  	  	  
		  i++
		  line = lines[i].trim()
	      console.log(" > line", line)
	  }   
	
	  let i_line = lineOfSymetrieWithModification(t)
	  let i_col = lineOfSymetrieWithModification(inv)
	  console.log("i_line", i_line, "i_col", i_col)
	  let nb = 100 * i_line + i_col
	
	  console.log("> t", t)
	  sum += nb
	  console.log("> nb", nb, "sum", sum)
	}
	console.log("return", sum)
	return sum
}

//"sum (400/31539)"
console.assert(400 == resolve('C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input13a.txt'), "Exemple");
//console.log(resolve('C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input13f.txt'), "Final");
console.assert(31539 == resolve('C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input13f.txt'), "Final");

console.log("done")