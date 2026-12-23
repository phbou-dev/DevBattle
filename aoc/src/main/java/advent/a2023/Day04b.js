const fs = require('fs');

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input04f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

let sum = 0
let nbCartes = Array(lines.length)
for (let i = 0; i < lines.length; i++) nbCartes[i] = 1

for (let i = 0; i < lines.length; i++) {
	let line = lines[i].trim();
    if (line.length == 0) break;
    console.log("----- line (", i, "/", lines.length, ") =", line)
    
    let s = line.split(" ")
    let set = new Set()
    let part = 1
    let points = 0
    
    for (let j = 2; j < s.length; j++) {
    	let e = s[j]
		console.log("e:"+e+".")
		if (e.length > 0) {
			if (e == "|") {
				part = 2
			} else if (part == 1) {
				set.add(e)
			} else {
				if (set.has(e)) {
					points++
					console.log(" > has:"+e+".")
				}
			}
		}
	}
	sum += nbCartes[i]
	console.log("points", points, "nbCartes[i]", nbCartes[i], "sum", sum)
	
	for (let j = i + 1; j < Math.min(lines.length, i + points + 1); j++) {
		nbCartes[j] += nbCartes[i]
		console.log(" > nbCartes[", j, "] +=", nbCartes[i], " =", nbCartes[j])
	}
}

console.log("sum (30/)", sum)
