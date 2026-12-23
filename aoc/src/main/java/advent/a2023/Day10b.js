const fs = require('fs');

const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input10f.txt';
const FIRST_DIR = "U"
const REPLACE_S = "L"

/*
const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input10b.txt';
const FIRST_DIR = "D"
const REPLACE_S = "7" // "F", 7"
*/
const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

const plan = []
const plan2 = []

let x_in, y_in

for (let y = 0; y < lines.length; y++) {
  const line = lines[y].trim()
  console.log("---- line", line)
  let line2 = line.split("").join(" ")
  console.log(" >>> line2", line2)
  let pos = line2.indexOf("S")
  if (pos > -1) {
	  y_in = y * 2
	  x_in = pos
  }
  plan.push(line2.split(""))
  plan.push(" ".repeat(line2.length).split(""))
  plan2.push(line2.split(""))
  plan2.push(" ".repeat(line2.length).split(""))
}
console.error("plan")
for (let y = 0; y < plan.length; y++) console.error(plan[y].join(""))

plan[y_in][x_in] = REPLACE_S
let x = x_in, y = y_in, dir = FIRST_DIR

console.log("x_in", x_in, "y_in", y_in, "dir", dir)

while (true) {
	if (dir == "D") {
		y++
		if (plan[y][x] == " ") plan[y][x] = "|"
		else if (plan[y][x] == "|") dir = dir
		else if (plan[y][x] == "J") dir = "L"
		else if (plan[y][x] == "L") dir = "R"
		else throw("Problem A")
		
	} else if (dir == "U") {
		y--
		if (plan[y][x] == " ") plan[y][x] = "|"
		else if (plan[y][x] == "|") dir = dir
		else if (plan[y][x] == "7") dir = "L"
		else if (plan[y][x] == "F") dir = "R"
		else throw("Problem B")
		
	} else if (dir == "R") {
		x++
		if (plan[y][x] == " ") plan[y][x] = "-"
		else if (plan[y][x] == "-") dir = dir
		else if (plan[y][x] == "7") dir = "D"
		else if (plan[y][x] == "J") dir = "U"
		else throw("Problem C")
		
	} else {
		x--
		if (plan[y][x] == " ") plan[y][x] = "-"
		else if (plan[y][x] == "-") dir = dir
		else if (plan[y][x] == "F") dir = "D"
		else if (plan[y][x] == "L") dir = "U"
		else throw("Problem D")

	}
	plan2[y][x] = "*"
	if (x == x_in && y == y_in) break
	console.log("> x", x, "y", y, "dir", dir)
}

console.error("plan")
for (let y = 0; y < lines.length; y++) console.error(plan[y].join(""))
console.error("plan2")
for (let y = 0; y < lines.length; y++) console.error(plan2[y].join(""))

let pile = []

for (let x = 0; x < plan2[0].length; x++) {
	if (plan2[0][x] != "*") {
		plan2[0][x] = "O"
		pile.push({x: x, y: 0})
	}
	if (plan2[plan2.length - 1][x] != "*") {
		plan2[plan2.length - 1][x] = "O"
		pile.push({x: x, y: plan2.length - 1})
	}
}

for (let y = 0; y < plan2.length; y++) {
	if (plan2[y][0] != "*") {
		plan2[y][0] = "O"
		pile.push({x: 0, y: y})
	} 
	if (plan2[y][plan2[0].length - 1] != "*") {
		plan2[y][plan2[0].length - 1] = "O"
		pile.push({x: plan2[0].length - 1, y: y})
	}
}

console.error("plan2")
for (let y = 0; y < lines.length; y++) console.error(plan2[y].join(""))


function bfs_FloodFill(plan2, pile) {
    let vector = [[0, -1], [-1, 0], [1, 0], [0, 1]];

    let xMax = plan2[0].length;
    let yMax = plan2.length;

    while (pile.length > 0) {
        let noeud = pile.shift();

        for (let i = 0; i < vector.length; i++) {
            let x1 = noeud.x + vector[i][0];
            let y1 = noeud.y + vector[i][1];

            if (x1 >= 0 && x1 < xMax && y1 >= 0 && y1 < yMax) {
                if (plan2[y1][x1] != "O" && plan2[y1][x1] != "*") {
                    pile.push({ x: x1, y: y1});
                    plan2[y1][x1] = "O";
                }
            }
        }
    }

}

bfs_FloodFill(plan2, pile)
 
console.error("plan2 ap floodfill")
for (let y = 0; y < lines.length; y++) console.error(plan2[y].join(""))

let nb = 0
for (let y = 0; y < plan2.length; y++) {
  console.error(plan2[y].join(""))
  let lineNb = 0
  for (let x = 0; x < plan2[0].length; x++) {
	if (plan2[y][x] != "O" && plan2[y][x] != "*" && plan2[y][x] != " ") lineNb++
  }
  console.error(lineNb)
  nb += lineNb
}


// 520 est trop haut
console.error("nb (4/)", nb)
