const fs = require('fs');

const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input08f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

const DIRS = lines[0].trim().split("")
console.log("DIRS.length", DIRS.length)

const NETW = []

for (let i = 2; i < lines.length; i++) {
  const line = lines[i].trim()
  console.log("---- line", line)
  
  // 0234567890123456
  // GSC = (CLG, RPF)
  let from = line.substr(0, 3)
  let left = line.substr(7, 3)
  let right = line.substr(12, 3)
  let node = {left: left, right: right}
  console.log("from", from, "node", node)
  NETW[from] = node
}


let node = "AAA"
let i = 0
while(i < 1_000_000) {
	let dir = DIRS[i % DIRS.length]
	console.log("--> i", i, i % DIRS.length,"> NETW[", node, "]", NETW[node], "dir", dir)
	let next = dir == "L" ? NETW[node].left : NETW[node].right
	console.log("> next", next)
	if (next == "ZZZ") break
	node = next
	
	i++
}

console.log("nb (/)", i+1)
