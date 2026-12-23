const fs = require('fs');
/*
const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input10a2.txt';
const FIRST_DIR = "D"
const REPLACE_S = "F"
*/
const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input10f.txt';
const FIRST_DIR = "U"
const REPLACE_S = "L"

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

const plan = []
const plan2 = []

let x_in, y_in

for (let y = 0; y < lines.length; y++) {
  const line = lines[y].trim()
  console.log("---- line", line)
  let pos = line.indexOf("S")
  if (pos > -1) {
	  y_in = y
	  x_in = pos
  }
  plan.push(line.trim().split(""))
}

console.log("x_in", x_in, "y_in", y_in)
plan[y_in][x_in] = REPLACE_S
let x = x_in, y = y_in, dir = FIRST_DIR

for (let y = 0; y < lines.length; y++) plan2[y] = lines[y].trim().split("")

let nb = 0

while (true) {
	if (dir == "D") {
		y++
		if (plan[y][x] == "|") dir = dir
		else if (plan[y][x] == "J") dir = "L"
		else if (plan[y][x] == "L") dir = "R"
		else throw("Problem A")
		
	} else if (dir == "U") {
		y--
		if (plan[y][x] == "|") dir = dir
		else if (plan[y][x] == "7") dir = "L"
		else if (plan[y][x] == "F") dir = "R"
		else throw("Problem B")
		
	} else if (dir == "R") {
		x++
		if (plan[y][x] == "-") dir = dir
		else if (plan[y][x] == "7") dir = "D"
		else if (plan[y][x] == "J") dir = "U"
		else throw("Problem C")
		
	} else {
		x--

		if (plan[y][x] == "-") dir = dir
		else if (plan[y][x] == "F") dir = "D"
		else if (plan[y][x] == "L") dir = "U"
		else throw("Problem D")

	}
	plan2[y][x] = "*"
	if (x == x_in && y == y_in) break
	nb++
	console.log("> x", x, "y", y)
}

for (let y = 0; y < lines.length; y++) console.error(plan2[y].join(" "))

console.log("nb (4/8/6947)", Math.ceil(nb/2))
