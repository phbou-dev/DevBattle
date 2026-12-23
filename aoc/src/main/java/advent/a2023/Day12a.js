const fs = require('fs');

const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input12f.txt';
const REPEAT = 1

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');
for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()

let sum = 0

for (let i = 0; i < lines.length; i++) {
  let line = lines[i].trim()
  line = line.replaceAll(".", "o")
  console.log("---- line", line)

  let raw, groupsSize
  [raw, groupsSize] = line.split(" ")
  if (REPEAT > 1) {
  	raw = raw.repeat(REPEAT)
  	let t = []
  	for (let j = 0; j < REPEAT; j++) t.push(groupsSize)
	groupsSize = t.join(",")
  }
  console.log("raw", raw, "groupsSize", groupsSize)
  	
  let groups = groupsSize.split(",").map(Number).map(g => "#".repeat(g))
  let condCount = groupsSize.split(",").map(Number).reduce((a,b) => a+b)
  let regex = "^o*" + groups.join("o+") + "o*$"
  console.log("condCount", condCount, "regex", regex)
    
  let unkn = []
  for (let k = 0; k < raw.length; k++) {
    if (raw[k] == "?") unkn.push(k)
  }
  console.log("unkn", unkn)

  raw = raw.split("")
  let damagedCount = raw.reduce((a,v) => v == "#" ? a+1: a, 0)
  let bitsCount = condCount - damagedCount
  console.log("damagedCount", damagedCount, "bitsCount", bitsCount) 
   
  let nb = 0
  for (let k = 0; k < 2 ** unkn.length; k++) {
    let v = k
    for (let b = 0; b < unkn.length; b++) {
      if ((v & 1) == 1) {
        raw[unkn[b]] = '#'
      } else {
        raw[unkn[b]] = 'o'
      }
      v >>= 1
    }
    
    let chaine = raw.join("")
     
    //console.log("k", k, "chaine", chaine)
    if (chaine.match(regex)) {
      //console.log(" ok")
      nb++
    } else {
      //console.log(" non")
    }
    
  }
  console.log("> nb", nb)
  sum += nb
  
}

console.log("sum (21/7221)", sum)
