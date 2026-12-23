const fs = require('fs');

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input01b.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

let sum = 0

for (let i = 0; i < lines.length; i++) {
	let line = lines[i];
    if (line.length == 0) break;
    console.log("----- line", line)
    
    let first, last
    for (let j = 0; j < line.length; j++) {
		console.log("j", j, "line[j]", line[j])
		if (line[j] >= '0' && line[j] <= '9') {
			last = line[j]
			if (first == undefined) first = line[j]
		}
	}
	let nb = first + last
	console.log(" > nb", nb)
	sum += ~~nb
    
}

console.log("sum", sum)