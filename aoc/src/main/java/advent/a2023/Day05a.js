const fs = require('fs');

const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input05f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

let seeds = lines[0].split(" ").map(Number)
seeds.shift()

for (let i = 2; i < lines.length; i++) {
  let newValues = new Array(seeds.length)
  for (let s = 0; s < seeds.length; s++) newValues[s] = seeds[s]
  
  i++
  console.log("----", seeds)

  let line = lines[i].trim()

  while (line.length > 0) {
    console.log("line", line)
    let to, from, len
    [to, from, len] = line.split(" ").map(Number)

    for (let s = 0; s < seeds.length; s++) {
      
      if (seeds[s] >= from && seeds[s] < from + len) {
		console.log("> seed", seeds[s])
        newValues[s] = to + seeds[s] - from
        console.log(" > newValue", newValues[s])
      }
      
    }
    
    i++
    if (i == lines.length) break
    line = lines[i].trim()
  }

  seeds = newValues
  console.log("- new seeds", seeds)
}

let min = 2999999999
for (let s = 0; s < seeds.length; s++) min = Math.min(min, seeds[s])
  
console.log("min (35/214922730) ", min)