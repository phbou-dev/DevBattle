const fs = require('fs');

//----------------------------------------
//
// Voir la version java
//
//----------------------------------------

function insertByDistanceMin(pile, newNode) {
	//console.log("> newNode", newNode)
	let inserted = false;
	for (let i = 0; i < pile.length; i++) {
		if (newNode.cost < pile[i].cost) {
			pile.splice(i, 0, newNode)
			inserted = true
			break
		}	
	}
	if (!inserted) pile.push(newNode);
	//console.log(" > pile", pile)
}

function bfs(plan, lines) {
	
	//               UP          RIGHT       DOWN        LEFT             
    let vector = [{x:0, y:-1}, {x:1, y:0}, {x:0, y:1}, {x:-1, y:0}];

    let W = plan[0].length;
    let H = plan.length;
    
    let visited = Array(H)
    for (let y = 0; y < H; y++) {
		visited[y] = []
		for (let x = 0; x < W; x++) visited[y][x] = []
	}
    
    let direction = Array(H)
    for (let i = 0; i < H; i++) direction[i] = new Array(W).fill(-1)
    
    let pile = []
    pile.push({x:0, y: 0, nb: 0, cost: 0})

	let min = Number.MAX_VALUE
	
	let ctr = 0
    while (pile.length > 0) {
		ctr++
		//if ((ctr % 1_000) == 0) console.log("ctr", ctr)
		//if (ctr > 20) return
		
        let noeud = pile.shift();
        //console.log("> shift:", noeud)
        if (noeud.y == H - 1 && noeud.x == W - 1) {
			if (noeud.cost < min) {
				min = noeud.cost
				console.log("min", min)				
			}
		}
        
        // Système anti-boucle
        
        let boucle = false
        let updated = false
        
        for (let visit of visited[noeud.y][noeud.x]) {
        	if (visit.dir == noeud.dir && visit.nb == noeud.nb) {
				if (visit.cost <= noeud.cost) {
					//console.log("  > ignore", visit)
					boucle = true
				} else {
					visit.cost = noeud.cost
					//console.log("  > accept with lower cost", visit)
					updated = true;
				}
			}
        	if (visit.dir == noeud.dir && visit.nb < noeud.nb) {
				if (visit.cost < noeud.cost) {
					//console.log("  >> ignore", visit)
					boucle = true
				}
			}
		}
		
		if (!updated) {
        	visited[noeud.y][noeud.x].push({dir: noeud.dir, nb: noeud.nb, cost: noeud.cost});
        }
        		
		if (boucle) {
			//console.log("  > ignore")
			continue
		}
		
		direction[noeud.y][noeud.x] = noeud.dir

        //console.log("  > visited[", noeud.y, "][", noeud.x, "]=", visited[noeud.y][noeud.x])
                    
        for (let i = 0; i < vector.length; i++) {
			if (i == noeud.dir && noeud.nb == 3) continue // Pas plus de 3 fois la même direction
			if (i == ((noeud.dir + 2) % 4)) continue // Pas de retour arrière
			
            let x1 = noeud.x + vector[i].x;
            let y1 = noeud.y + vector[i].y;

            if (x1 >= 0 && x1 < W && y1 >= 0 && y1 < H) {
                //if (plan[y1][x1] != "O" && plan[y1][x1] != "*") {
					//console.log("  > dir", i)
                    let newNode = {
						x: x1,
						y: y1,
						dir : i,
						cost: noeud.cost + plan[y1][x1],
						nb: (noeud.dir == i ? noeud.nb + 1 : 1)
					}
					insertByDistanceMin(pile, newNode)
                //}
            }
        }
    }
    
//	let x = W -1
//	let y = H -1
//
//    let DIRS = "^>v<"
//
//    let plan2 = Array(H)
//    for (let i = 0; i < H; i++) plan2[i] = lines[i].split("")
//        	
//	while (x != 0 || y != 0) {
//		console.log(DIRS[direction[y][x]])
//		plan2[y][x] = DIRS[direction[y][x]] 
//		let dirInverse = (direction[y][x] + 2) % 4
//		x = x + vector[dirInverse].x
//		y = y + vector[dirInverse].y
//		console.log("x", x , "y", y)
//	}
//    
//    for (let i = 0; i < H; i++) console.log(plan2[i].join(""))
    
    console.log("ctr", ctr)
    return min;
}


resolve1 = (filePath) => {
	
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const lines = fileContent.split('\n');
	for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()
	
	let W = lines[0].length
	let H = lines.length
		
	for (let i = 0; i < lines.length; i++) console.log("---- line", lines[i])
	
	let plan = Array(H)
	for (let i = 0; i < lines.length; i++) plan[i] = lines[i].split("").map(Number)
	
	let nb = bfs(plan, lines)
	console.log("return", nb)
	return nb
}

if (102 != resolve1('E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input17a.txt')) throw("Exemple")

if (936 != resolve1('E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input17f.txt')) throw("Final")

console.log("done")
