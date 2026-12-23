const fs = require('fs');

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input02f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

let sum = 0, sumPowers = 0

for (let i = 0; i < lines.length; i++) {
	let line = lines[i].trim();
    if (line.length == 0) break;
    console.log("----- line", line)
    line = line.split(":")[1]
    console.log("> line", line)
    
    let tirages = line.split(";")
    console.log("> tirages", tirages)
    
    let possible = true;
    let minBlue = 0, minRed = 0, minGreen = 0
    
    for (let t = 0; t < tirages.length; t++) {
		let boules = tirages[t].split(",")
		console.log(" > boules", boules)
		
		for (let b = 0; b < boules.length; b++) {
			[nb, type] = boules[b].trim().split(" ")
			console.log("   > nb", nb, ", type", type)
			nb = ~~nb
			
			// 12 red cubes, 13 green cubes, and 14 blue cubes
			if ((type == "red" && nb > 12) || (type == "green" && nb > 13) || (type == "blue" && nb > 14)) {
				possible = false;
			}
			if (type == "red") minRed = Math.max(nb, minRed)
			if (type == "green") minGreen = Math.max(nb, minGreen)
			if (type == "blue") minBlue = Math.max(nb, minBlue)
			console.log("   > minRed", minRed, ", minBlue", minBlue, ", minGreen", minGreen)
		}
		//if (!possible) break;
	}

	console.log("= minRed", minRed, ", minBlue", minBlue, ", minGreen", minGreen)

	let power = minRed * minBlue * minGreen;
	console.log(" > power", power)
	sumPowers += power 		
    
	if (possible) sum += i + 1
    
}

console.log("sum", sum)
console.log("sumPowers", sumPowers)