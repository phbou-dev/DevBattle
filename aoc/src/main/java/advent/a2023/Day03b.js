const fs = require('fs');

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input03f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

let engrenages = []

for (let i = 0; i < lines.length; i++) {
	let line = lines[i].trim();
    if (line.length == 0) break;
    console.log("----- line (", i, "/", lines.length, ") =", line)
    
    for (e of line.matchAll(/\d+/g)) {
		console.log("> e[0]", e[0], "index", e.index);
		
		let minX = Math.max(0, e.index - 1)
		let maxX = Math.min(line.length - 1, e.index + e[0].length) 

		let minY = Math.max(0, i - 1)
		let maxY = Math.min(lines.length - 1, i + 1) 

		console.log("  > minX", minX, "maxX", maxX, "minY", minY, "maxY", maxY);
		
		global:
		for (let x = minX; x <= maxX; x++) {
			for (let y = minY; y <= maxY; y++) {
				if (!lines[y][x].match(/[0-9\.]/)) {
					console.log("    > match x", x, "y", y);
					if (lines[y][x] == "*") {
						let key = "x" + x + "y" + y
						console.log("     > key", key, "engrenages[key]", engrenages[key]);
						if (engrenages[key] == undefined) {
							engrenages[key] = [~~e[0]]
						} else {
							engrenages[key].push(~~e[0])
						}
					}
					break global;
				}
			}
		}

	}
}

let sum = 0
for (key in engrenages) {
	if (engrenages[key].length > 1) {
		if (engrenages[key].length > 2) {
			console.error("erreur: ", key)
			return;
		}
		console.log("-> key", key, "engrenages[key]", engrenages[key]);
		sum += engrenages[key][0] * engrenages[key][1]
	}
}

console.log("sum (467835/86879020) ", sum)
