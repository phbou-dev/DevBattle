const fs = require('fs');

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input03f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

let sum = 0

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
		
		let symbol = false;
		global: for (let x = minX; x <= maxX; x++) {
			for (let y = minY; y <= maxY; y++) {
				if (!lines[y][x].match(/[0-9\.]/)) {
					console.log("    > match x", x, "y", y);
					symbol = true
					break global;
				}
			}
		}
		if (symbol) sum += ~~e[0]

	}
}

console.log("sum (4361/540131) ", sum)
