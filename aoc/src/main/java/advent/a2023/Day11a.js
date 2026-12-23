const fs = require('fs');

const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input11b.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');
for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()

let HEIGHT = lines.length
let WIDTH = lines[0].length

const emptyCols = new Array(WIDTH).fill(true)

let nbGalaxies = 0
for (let y = 0; y < HEIGHT; y++) {
  let line = lines[y]
  console.log("---- line", line)
  for (let x = 0; x < WIDTH; x++) {
	  if (lines[y][x] == "#") {
		   emptyCols[x] = false;
		   nbGalaxies++
	  }
  }
}

console.log("nbGalaxies", nbGalaxies)
console.log("emptyCols", emptyCols)

let galaxies = []
let sum = 0
let EXPANSION = 1_000_000

let y_reel = 0

for (let y = 0; y < HEIGHT; y++) {
  console.log("---- line (", y_reel, "/", y, ")", lines[y])
  let emptyLine = true
  let x_reel = 0 

  for (let x = 0; x < WIDTH; x++) {
	  if (emptyCols[x]) {
		   x_reel += EXPANSION - 1

	  } else if (lines[y][x] == "#") {
		  emptyLine = false
		  let newGalaxie = {x: x_reel, y: y_reel}
		  console.log(" > newGalaxie", newGalaxie)
		  
		  for (g of galaxies) sum += Math.abs(g.x - x_reel) + Math.abs(g.y - y_reel)
		  
		  galaxies.push(newGalaxie)
	  }
	  	  
	  x_reel++
  }
  if (emptyLine) y_reel += EXPANSION - 1
  y_reel++
}

console.log("sum (374/9556712)", sum)
console.log("sum 1_000_000 (/678626199476)", sum)
