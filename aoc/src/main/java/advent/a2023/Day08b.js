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
  
  // 01234567890123456
  // GSC = (CLG, RPF)
  let from = line.substr(0, 3)
  let left = line.substr(7, 3)
  let right = line.substr(12, 3)
  let node = {left: left, right: right}
  console.log("from", from, "node", node)
  NETW[from] = node
}

let nodes = []

for (node in NETW) {
	console.log("node", node)
	if (node.endsWith("A")) nodes.push(node)
}

console.log("nodes", nodes)

let terminalNodes = new Set()
let nbDirs = DIRS.length
let cycles =[]

let i = 0

while(i < 1_000_000) {
	let dir = DIRS[i % nbDirs]
	//console.log("--> i", i, i % DIRS.length, "dir", dir)
	
	let ctrZ = 0;
	
	for (let j = 0; j < nodes.length; j++) {
		let node = nodes[j]
		//console.log("> NETW[", node, "]", NETW[node])
		let next = dir == "L" ? NETW[node].left : NETW[node].right
		//console.log("> next", next)
		nodes[j] = next
		if (next.endsWith("Z")) {
			ctrZ++
			if (!terminalNodes.has(next)) {
				terminalNodes.add(next)
				cycles.push(i+1)
			}
		}
	}
	//if (ctrZ > 0) console.log("!!!! > nodes", nodes, "ctrZ", ctrZ, "cycles", cycles.length, cycles)
	if (terminalNodes.size == nodes.length) break
	
	i++
}

const gcd = (a, b) => (b == 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a / gcd(a, b)) * b;
const lcmAll = (ns) => ns.reduce(lcm, 1);

console.log("ppcm (6/17972669116327)", lcmAll(cycles))
