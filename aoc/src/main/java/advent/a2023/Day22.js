const fs = require('fs');

bfs = (i, bricks) => {
	//console.log("---- bfs", i)
	let fall = Array(bricks.length).fill(false)
	let pile = [i]
	let nb = 0;
	fall[i] = true
			
	while (pile.length > 0) {
		let b = pile.shift()
		//console.log("> pile", b, "bricksOnTop", bricks[b].bricksOnTop)
		
		for (onTop of bricks[b].bricksOnTop) {
			//console.log("  > onTop", onTop, "bricksBelow", bricks[onTop].bricksBelow)
			
			if (!fall[onTop]) {

				let ctrDeleted = 0;
				for (below of bricks[onTop].bricksBelow) {
					if (fall[below]) ctrDeleted++
				}
			
				if (bricks[onTop].bricksBelow.size == ctrDeleted) {
					pile.push(onTop)
					fall[onTop] = true
					nb++
					//console.log("  > push", onTop, "nb", nb)
				} else {
					//console.log("  > supported", onTop, "ctrDeleted", ctrDeleted)
				}
			} else {
				//console.log("  > Already", onTop, "nb", nb)
			}
		}	
	}
	return nb
}

resolve = (filePath) => {
	var MAX_Z = 1_200
	
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const lines = fileContent.split('\n');
	for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()

	let bricks = [{to: [-1,-1,-1]}]
	let max_x = 0
	let max_y = 0
	
	for (let i = 0; i < lines.length; i++) {
		//console.log("---- line", lines[i])
		let brick = {
			from: lines[i].split("~")[0].split(",").map(Number),
			to: lines[i].split("~")[1].split(",").map(Number),
			bricksOnTop: new Set()
		}
		//console.log(" > brick", brick)
		max_x = Math.max(brick.from[0], brick.to[0], max_x)
		max_y = Math.max(brick.from[1], brick.to[1], max_y)
		
		bricks.push(brick)
	}	
	
	//console.log("max_x", max_x, "max_y", max_y)
	
	bricks.sort((a, b) => a.to[2] - b.to[2])
		
	let stack = new Array(max_x + 1)
	for (let x = 0; x <= max_x; x++) {
		stack[x] = Array(max_y + 1)
		for (let y = 0; y <= max_y; y++) stack[x][y] = Array(MAX_Z + 1).fill(0) 
	}		
		
	for (let i = 1; i < bricks.length; i++) {
		let brick = bricks[i]
		//console.log(i, " > ", brick)
		
		// La brique descend jusqu'au sol
		// On en profite pour faire la liste des briques en dessous
		let z = MAX_Z-1
		
		brick.bricksBelow = new Set()
		for (; z > 0; z--) {
			for (let x = brick.from[0]; x <= brick.to[0]; x++) {
				for (let y = brick.from[1]; y <= brick.to[1]; y++) {
					if (stack[x][y][z] > 0) brick.bricksBelow.add(stack[x][y][z])
				}
			}
			if (brick.bricksBelow.size > 0) {
				//console.log(" > touch at", z, "bricks", brick.bricksBelow)
				break;
			}
		}
		
		let min_z = z + 1				
		//console.log(" > fall at", min_z, "upon", brick.bricksBelow)

		// On note son altitude et on met à jour son z des coordonnées
		
		let height = brick.to[2] - brick.from[2]
		if (height < 0) throw("height: " + height)
		brick.from[2] = min_z
		brick.to[2] = min_z + height
		if (brick.to[2] >= MAX_Z) throw("brick.to[2]: " + brick.to[2])

		// On ajoute cette brique dans les cases de la pile
				
		for (let x = brick.from[0]; x <= brick.to[0]; x++) {
			for (let y = brick.from[1]; y <= brick.to[1]; y++) {
				for (let z = brick.from[2]; z <= brick.to[2]; z++) {
					stack[x][y][z] = i
					//console.log("   > cell", x, y, z, "=", i)
				}
			}
		}
		
		//console.log(" > brick", brick)
	}
	
	for (let i = 1; i < bricks.length; i++) {
		let brick = bricks[i]
		// On ajoute cette brique aux briques du dessous
		for (let b of brick.bricksBelow) bricks[b].bricksOnTop.add(i)
	}

	let nbCanBeDesintegrated = 0;
	for (let i = 1; i < bricks.length; i++) {
		let brick = bricks[i]
		//console.log("--", i, String.fromCharCode(64 + i), "top", brick.bricksOnTop)
				
		brick.canBeDesintegrated = true
		
		for (let topBrick of brick.bricksOnTop) {
			//console.log(" > topBrick", topBrick, "below", bricks[topBrick].bricksBelow)
			if (bricks[topBrick].bricksBelow.size == 0) throw("a")
			if (bricks[topBrick].bricksBelow.size < 2) {
				//console.log("   >> can't BeDesintegrated")
				brick.canBeDesintegrated = false
				//break
			}
		}
		
		if (brick.canBeDesintegrated) {
			//console.log(" > ***** CAN BE DESINTEGRATED") //, brick)
			nbCanBeDesintegrated++
		} else {
			//console.log(" > can't be desintegrated") //, brick)
		}
		
		//console.log("")
	}

	
	let sum = 0;
	for (let i = 1; i < bricks.length; i++) {
		let brick = bricks[i]
		if (!brick.canBeDesintegrated) {
			//console.log("--", i, String.fromCharCode(64 + i))
			sum += bfs(i, bricks)
		}	
	}

	console.log("return", nbCanBeDesintegrated, sum)
	return [nbCanBeDesintegrated, sum]
}
let t

t = resolve('../../../resources/a2023/input22a.txt')
if (t[0] != 5) throw("Exemple 1")
if (t[1] != 7) throw("Exemple 2")

t = resolve('../../../resources/a2023/input22b.txt')
if (t[0] != 4) throw("Test 1")
if (t[1] != 5) throw("Test 2")

t = resolve('../../../resources/a2023/input22f.txt')
if (t[0] != 391) throw("Final 1")
if (t[1] != 69601) throw("Final 2")

console.log("done")
