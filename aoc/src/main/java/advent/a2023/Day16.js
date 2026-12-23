const fs = require('fs');

function calculateNbTiles(H, W, lines, depart) {
	let energie = new Array(H)
	for (let i = 0; i < H; i++) energie[i] = new Array(W).fill(0)
	
    let plan = new Array(H);
    for (let i = 0; i < lines.length; i++) plan[i] = lines[i].split("");

    //               up              left            down            right         
    let vector = [{ x: 0, y: -1 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 0 }];
    let bits = [1, 2, 4, 8];
    let DIRS = "^<v>";
    let pile = [depart];
    let nb = 0;

    while (pile.length > 0) {
        let noeud = pile.shift();
        //console.log("> noeud", noeud)
        if (noeud.y < 0 || noeud.y >= H) continue;
        if (noeud.x < 0 || noeud.x >= W) continue;
        //console.log("  > lines[noeud.y][noeud.x]", lines[noeud.y][noeud.x])
        if (energie[noeud.y][noeud.x] == 0) nb++;
        //else console.log("nrj", energie[noeud.y][noeud.x], "bit", bits[noeud.dir])
        if ((energie[noeud.y][noeud.x] & bits[noeud.dir]) != 0) {
            //console.log("> continue", energie[noeud.y][noeud.x] & bits[noeud.dir])
            continue;
        }
        energie[noeud.y][noeud.x] = energie[noeud.y][noeud.x] | bits[noeud.dir];
        //console.log("> nrj", energie[noeud.y][noeud.x])
        if (lines[noeud.y][noeud.x] == ".") plan[noeud.y][noeud.x] = DIRS[noeud.dir];
        //for (let i = 0; i < lines.length; i++) console.log(plan[i].join(""), lines[i])
        if (lines[noeud.y][noeud.x] == "."
            || (lines[noeud.y][noeud.x] == "-" && (noeud.dir == 1 || noeud.dir == 3))
            || (lines[noeud.y][noeud.x] == "|" && (noeud.dir == 0 || noeud.dir == 2))) {
            pile.push({ x: noeud.x + vector[noeud.dir].x, y: noeud.y + vector[noeud.dir].y, dir: noeud.dir });

        } else if (lines[noeud.y][noeud.x] == "/") {
            let dir;
            if (noeud.dir == 0) dir = 3;
            if (noeud.dir == 1) dir = 2;
            if (noeud.dir == 2) dir = 1;
            if (noeud.dir == 3) dir = 0;
            pile.push({ x: noeud.x + vector[dir].x, y: noeud.y + vector[dir].y, dir: dir });

        } else if (lines[noeud.y][noeud.x] == "\\") {
            let dir;
            if (noeud.dir == 0) dir = 1;
            if (noeud.dir == 1) dir = 0;
            if (noeud.dir == 2) dir = 3;
            if (noeud.dir == 3) dir = 2;
            pile.push({ x: noeud.x + vector[dir].x, y: noeud.y + vector[dir].y, dir: dir });

        } else if (lines[noeud.y][noeud.x] == "|") {
            pile.push({ x: noeud.x + vector[0].x, y: noeud.y + vector[0].y, dir: 0 });
            pile.push({ x: noeud.x + vector[2].x, y: noeud.y + vector[2].y, dir: 2 });

        } else if (lines[noeud.y][noeud.x] == "-") {
            pile.push({ x: noeud.x + vector[1].x, y: noeud.y + vector[1].y, dir: 1 });
            pile.push({ x: noeud.x + vector[3].x, y: noeud.y + vector[3].y, dir: 3 });

        } else {
            throw ("A");
        }
        //console.log("pile", pile)
    }
    //for (let i = 0; i < lines.length; i++) console.log(plan[i].join(""));

    //console.log("nb", nb);
    if (nb == 0) throw("Exception " + depart)
    return nb;
}

resolve1 = (filePath) => {
	
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const lines = fileContent.split('\n');
	for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()
	
	let W = lines[0].length
	let H = lines.length
		
	for (let i = 0; i < lines.length; i++) console.log("---- line", lines[i])

	let nb = calculateNbTiles(H, W, lines, { x: 0, y: 0, dir: 3 });
	console.log("return", nb)
	return nb
}

resolve2 = (filePath) => {

	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const lines = fileContent.split('\n');
	for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()

	let W = lines[0].length
	let H = lines.length

	for (let i = 0; i < lines.length; i++) console.log("---- line", lines[i])

	let max = 0
	for (let x = 0; x < W; x++) {
		max = Math.max(max, calculateNbTiles(H, W, lines, { x: x, y: 0, dir: 2 }))
		max = Math.max(max, calculateNbTiles(H, W, lines, { x: x, y: H - 1, dir: 0 }))

		if (x < W - 1) {
			max = Math.max(max, calculateNbTiles(H, W, lines, { x: x, y: 0, dir: 3 }))
			max = Math.max(max, calculateNbTiles(H, W, lines, { x: x, y: H - 1, dir: 3 }))
		}
		if (x > 0) {
			max = Math.max(max, calculateNbTiles(H, W, lines, { x: x, y: 0, dir: 1 }))
			max = Math.max(max, calculateNbTiles(H, W, lines, { x: x, y: H - 1, dir: 1 }))
		}
	}

	for (let y = 1; y < H - 1; y++) {
		max = Math.max(max, calculateNbTiles(H, W, lines, { x: 0, y: y, dir: 2 }))
		max = Math.max(max, calculateNbTiles(H, W, lines, { x: 0, y: y, dir: 0 }))
		max = Math.max(max, calculateNbTiles(H, W, lines, { x: W - 1, y: y, dir: 0 }))
		max = Math.max(max, calculateNbTiles(H, W, lines, { x: W - 1, y: y, dir: 2 }))
		max = Math.max(max, calculateNbTiles(H, W, lines, { x: 0, y: y, dir: 1 }))
		max = Math.max(max, calculateNbTiles(H, W, lines, { x: W - 1, y: y, dir: 3 }))
	}

	console.log("return", max)
	return max
}

console.assert(46 == resolve1('E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input16a.txt'), "Exemple");
console.assert(7979 == resolve1('E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input16f.txt'), "Final");

console.assert(51 == resolve2('E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input16a.txt'), "Exemple 2");
console.assert(8437 == resolve2('E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input16f.txt'), "Final 2");

console.log("done")
