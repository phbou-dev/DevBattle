const fs = require('fs');

const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input12f.txt';
const REPEAT = 5

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');
for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()

let sum = 0

for (let i = 0; i < lines.length; i++) {
  let line = lines[i].trim()
  console.log("---- line", line)

  let raw, groupsSize
  [raw, groupsSize] = line.split(" ")
  
  if (REPEAT > 1) {

  	let t = []
  	for (let j = 0; j < REPEAT; j++) t.push(raw)
	raw = t.join("?")

  	t = []
  	for (let j = 0; j < REPEAT; j++) t.push(groupsSize)
	groupsSize = t.join(",")
	
  }
  console.log("raw", raw, "groupsSize", groupsSize)
  let groups = groupsSize.split(",").map(Number)

  let nb = 0
  
  let db = new Array(raw.length + 1)
  for (let j = 0; j < raw.length; j++) db[j] = new Array(raw.length).fill(0)
  
  // Ligne de démarrage
  
  for (let j = 0; j < raw.length; j++) {
	  if (raw[j] == "?" || raw[j] == "#") db[0][j] = 1
	  if (raw[j] == "#") break
  }
  console.log(">0:", db[0].join("")) 

  for (let g = 1; g <= groups.length; g++) {
	  let size = groups[g - 1]
	  console.log(" > groupe", g, "size", size)
	  for (let j = 0; j < raw.length; j++) {
		  if (db[g - 1][j] > 0) {
			  console.log("   > check pos", j)
			  
			  // Check si on peut positionner le groupe
			  let possible = true;
			  for (let k = 0; k < size; k++) {
				  if (j + k >= raw.length || raw[j + k] == '.') {
					  console.log("     > A", k)
					  possible = false;
				  }
			  }
			  if (j + size < raw.length && raw[j + size] == '#') {
				  console.log("     > B")
				  possible = false;
			  }
			  
			  if (possible) {
				  console.log("     > possible")
				  if (g < groups.length) {
					  console.log("     > pas le dernier groupe")
		  		      
		  		      for (let k = j + size + 1; k < raw.length; k++) {
						  if (raw[k] == "?" || raw[k] == "#") db[g][k] += db[g - 1][j]
						  if (raw[k] == "#") break
					  }
					  
				  } else {
					  console.log("     > dernier groupe")
					  
					  // vérif qu'il n'y a rien jusqu'à la fin du raw
					  let videJusquaLaFin = true
		  		      for (let k = j + size; k < raw.length; k++) {
						  if (raw[k] == "#") videJusquaLaFin = false
					  }
					  
					  if (videJusquaLaFin) nb += db[g - 1][j]
				  }
				  
			  } else {
				  console.log("     > PAS possible")
			  }
			  
		  }
	  }
	  console.log(">", g, ":", db[g].join(",")) 
  }
  	
  console.log("> nb", nb)
  sum += nb
  
}

// 821296802605 : too low

console.log("sum (21/7221)", sum)
console.log("sum REPEAT 5 (525152/7139671893722)", sum)