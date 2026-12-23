const fs = require('fs');

function bfs_FloodFill(plan, pile) {
	//               UP          RIGHT       DOWN        LEFT             
    let vector = [{x:0, y:-1}, {x:1, y:0}, {x:0, y:1}, {x:-1, y:0}];

    let xMax = plan[0].length;
    let yMax = plan.length;

    while (pile.length > 0) {
        let noeud = pile.shift();
        console.log("shift", noeud)
        //if (plan[noeud.y][noeud.x] == "#") continue;
        plan[noeud.y][noeud.x] = "#"

        for (let i = 0; i < vector.length; i++) {
            let x1 = noeud.x + vector[i].x;
            let y1 = noeud.y + vector[i].y;

            if (x1 >= 0 && x1 < xMax && y1 >= 0 && y1 < yMax) {
                if (plan[y1][x1] != "#") {
                    pile.push({ x: x1, y: y1});
                    console.log("> push", { y: y1, x: x1 })
                    plan[y1][x1] = "#";
                }
            }
        }
    }

}

resolve1 = (filePath) => {
	
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const lines = fileContent.split('\n');
	for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()
		
	for (let i = 0; i < lines.length; i++) {
		console.log("---- line", lines[i])
		let splits = lines[i].split(" ")
		lines[i] = {dir: splits[0], nb: ~~splits[1], color: splits[2]}
		console.log("                                           >", lines[i])
	}
	
	// Constantes
	
		
	//               UP          RIGHT       DOWN        LEFT             
    let vector = [{x:0, y:-1}, {x:1, y:0}, {x:0, y:1}, {x:-1, y:0}];
	let direction = {U: 0, R: 1, D: 2, L: 3}
	
	// On détermine les coordonnées max
	
	let x = 0
	let y = 0
	
	let max_x = Number.MIN_VALUE
	let max_y = Number.MIN_VALUE
	let min_x = Number.MAX_VALUE
	let min_y = Number.MAX_VALUE
	
	let prevDir = ""
	let nbViragesDroites = 0
	
	let virages = {RD : 1, RU : -1, LD : -1, LU : 1, DL : 1, DR : -1, UL : -1, UR : 1}
	
	for (let i = 0; i < lines.length; i++) {
		let dir = direction[lines[i].dir]
		console.log(">> line", lines[i], "dir", dir, "lines[i].nb", lines[i].nb, "vector.x", vector.x)
		x += vector[dir].x * lines[i].nb
		y += vector[dir].y * lines[i].nb
		console.log("> line", lines[i], "dir", dir, "x", x, "y", y)
		max_x = Math.max(max_x, x)
		max_y = Math.max(max_y, y)
		min_x = Math.min(min_x, x)
		min_y = Math.min(min_y, y)
		
		if (virages[prevDir + lines[i].dir] != undefined) nbViragesDroites += virages[prevDir + lines[i].dir]
		prevDir = lines[i].dir
	}

	nbViragesDroites += virages[prevDir + lines[0].dir]
	console.log("min/max: x", min_x, "/", max_x, "y", min_y, "/", max_y, "nbViragesDroites", nbViragesDroites)
			
	// calcule 1ere coords pour rester dans un quadrillage de nombre positifs ou null
	
	let start_x = Math.max(- min_x, 0)
	let start_y = Math.max(- min_y, 0)
	
	let W = max_x - min_x + 1
	let H = max_y - min_y + 1
			
	console.log("start_x", start_x, "start_y", start_y, "W", W, "H", H)
	
	let plan = new Array(H)
	for (let y = 0; y < H; y++) plan[y] = Array(W).fill(" ")
		
	// On creuse le pourtour
	
	x = start_x
	y = start_y
	plan[y][x] = "#"
	let dirCreuser = nbViragesDroites > 0 ? [1, 2, 3, 0] : [3, 0, 1, 2]
		
	for (let i = 0; i < lines.length; i++) {
		let dir = direction[lines[i].dir]
		
		for (let j = 0; j < lines[i].nb; j++) {
			x += vector[dir].x
			y += vector[dir].y
			console.log("creuse y", y, "x", x, "dir", dir)
			plan[y][x] = "#"
			
			let dirInterieure = dirCreuser[dir]
			console.log("> dirInterieure", dirInterieure)
			
			if (plan[y + vector[dirInterieure].y][x + vector[dirInterieure].x] != "#") {
				plan[y + vector[dirInterieure].y][x + vector[dirInterieure].x] = "."
			}
		}		
	}
	
	console.log("contour")
	for (let y = 0; y < H; y++) console.log(y, plan[y].join(""))
		
	// On creuse l'intérieur

	let pile = []
	
	for (let y = 0; y < H; y++) {
		for (let x = 0; x < W; x++) {
			if (plan[y][x] == ".") {
				pile.push({y: y, x: x})
				console.log(">> push", {y: y, x: x})
			}
		}
	}
				
	bfs_FloodFill(plan, pile)

	console.log("final")
	for (let y = 0; y < H; y++) console.log(y, plan[y].join(""))

		
	// On creuse l'intérieur

	let sum = 0
	
	for (let y = 0; y < H; y++) {
		for (let x = 0; x < W; x++) {
			if (plan[y][x] == "#") sum++
		}
	}
				
	console.log("return", sum)
	return sum
}

if (62 != resolve1('E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input18a.txt')) throw("Exemple")
if (106459 != resolve1('E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input18f.txt')) throw("Exemple")

console.log("done")
