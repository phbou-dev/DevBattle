const fs = require('fs');

const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input13f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');
for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()

lineOfSymetrie = (t) => {
	console.log("lineOfSymetrie:\n" + t.join("\n"))
	for (let i = 1; i < t.length; i++) {
		console.log("> i", i)
		
		let symetrie = true;
		for (let j = 0; i - j - 1 >= 0 && i + j < t.length; j++) {
			console.log("  > i", i, "j", j, "i - j - 1", i - j - 1, "=", t[i - j - 1], "i + j", i + j, "=", t[i + j])
			if (t[i - j - 1] != t[i + j]) {
				console.log("    pas de symetrie en", i)
				symetrie = false;
				break
			}
		}
		if (symetrie) return i;
	}
	return 0
}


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

  let i_line = lineOfSymetrie(t)
  let i_col = lineOfSymetrie(inv)
  console.log("i_line", i_line, "i_col", i_col)
  let nb = i_col + 100 * i_line

  console.log("> t", t)
  console.log("> inv\n", inv.join("\n"))
  console.log("> nb", nb)
  sum += nb
}

console.log("sum (/)", sum)
