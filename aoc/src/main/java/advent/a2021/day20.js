/*
Puzzle assez simple mais avec une petite astuce.

La solution de l'exo 1 requiert de recopier la grille fournie dans une grille plus grande et d'appliquer
itérativement les transformation mais pour
l'exo 2, même en aggrandissant beaucoup la grille, on ne trouve pas le bon résultat.
En visualisant les transformations, on constate qu'il y a une sorte d'auto-génération de valeurs
invalides en provenance des bords. 

On remarque dans l'ennoncé qu'il n'y a pas d'explications comment calculer la transformation pour les
cellules du bord. Quelle valeur faut-il prendre quand la cellule voisine se trouve en dehors de la grille ?

La solution est qu'il faut prendre l'infini.
A l'infini, les carrés sont uniformes du type : ...      ou  ###
                                                ...      ou  ### 
					      					    ...      ou  ###
Cela donne les indexs de transformations 0 ou 511.

Le nouveau caractère à l'infini sera alors regles[0] ou regles[511];
Ce nouveau caractère devra être re-calculé à chaque itération.

*/
const VECTORS = [
	{x:-1, y:-1}, {x:0, y:-1}, {x:1, y:-1},
    {x:-1, y:0},  {x:0, y:0},  {x:1, y:0},
	{x:-1, y:1},  {x:0, y:1},  {x:1, y:1}
];
	
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
	const PADDING = 10;    
	const RULES = lines.shift();
	lines.shift();
	
	const baseGrid = [];
    for (let line of lines) {
        if (debug) console.log("--line", line);
		baseGrid.push(line);
    }

	const HEIGHT = baseGrid.length + PADDING * 2;
	const WIDTH = baseGrid[0].length + PADDING * 2;
	
	let grid = [];
	
	for (let i of range(PADDING)) grid.push(".".repeat(WIDTH));
	 
	for (let y = 0; y < baseGrid.length; y++) {
		grid.push(".".repeat(PADDING) + baseGrid[y] + ".".repeat(PADDING));
	}
		
	for (let i of range(PADDING)) grid.push(".".repeat(WIDTH));
	
	grid.forEach(l => console.log(l));
		
	let lastCounter;
	
	for (let i of range(2)) {
		console.log("---- Iteration", i);
		const newGrid = [...Array(HEIGHT)].map(l => Array(WIDTH).fill("."));
		
		lastCounter = 0;
		for (let y of range(HEIGHT)) {
			for (let x of range(WIDTH)) {
				
				let index = "";
				for (let v of VECTORS) {
					const x2 = x + v.x;
					const y2 = y + v.y;

					if (x2 >= 0 && x2 < WIDTH && y2 >= 0 && y2 < HEIGHT) {
					    index += (grid[y2][x2] == "." ? "0" : "1");
					} else {
						index += "0";
					}
					
				}
				//if (debug) console.log("x", x, "y", y, "index", index, parseInt(index, 2), RULES[parseInt(index, 2)])
				index = parseInt(index, 2);
				newGrid[y][x] = RULES[index];
				
				//if (x >= PADDING && x < WIDTH - PADDING && y >= PADDING && y < HEIGHT - PADDING) {
				const BORDER = 1;
				if (x >= BORDER && x < WIDTH - BORDER && y >= BORDER && y < HEIGHT - BORDER) {
					if (RULES[index] == "#") lastCounter++;
				}
			}
		}
		
		newGrid.forEach(l => console.log(l.join("")));
		console.log("lastCounter", lastCounter);
		grid = newGrid;
	}
	    
    let result = lastCounter;
    console.log("result", result)
    return result
}
	
function resolve2(lines, nbIterations, debug) {
	lines = lines.map(line => line.trim());
	const PADDING = nbIterations + 10;    
	const rules = lines.shift();
	
	lines.shift();
	
	const baseGrid = [];
    for (let line of lines) {
        if (debug) console.log("--line", line);
		baseGrid.push(line);
    }

	const HEIGHT = baseGrid.length + PADDING * 2;
	const WIDTH = baseGrid[0].length + PADDING * 2;
	
	let grid = [];
	
	for (let i of range(PADDING)) grid.push(".".repeat(WIDTH));
	 
	for (let y = 0; y < baseGrid.length; y++) {
		grid.push(".".repeat(PADDING) + baseGrid[y] + ".".repeat(PADDING));
	}
		
	for (let i of range(PADDING)) grid.push(".".repeat(WIDTH));
	
	grid.forEach(l => console.log(l));
		
	let lastCounter;
	let infinite = "0";
	
	for (let i of range(nbIterations)) {
		console.log("---- Iteration", i, "infinite", infinite);
		const newGrid = [...Array(HEIGHT)].map(l => Array(WIDTH).fill("."));
		
		lastCounter = 0;
		for (let y of range(HEIGHT)) {
			for (let x of range(WIDTH)) {
				
				let index = "";
				for (let v of VECTORS) {
					const x2 = x + v.x;
					const y2 = y + v.y;

					if (x2 >= 0 && x2 < WIDTH && y2 >= 0 && y2 < HEIGHT) {
					    index += (grid[y2][x2] == "." ? "0" : "1");
					} else {
						index += infinite;
					}
					
				}
				//if (debug) console.log("x", x, "y", y, "index", index, parseInt(index, 2), RULES[parseInt(index, 2)])
				index = parseInt(index, 2);
				newGrid[y][x] = rules[index];
				
				const BORDER = 1;
				//if (x >= BORDER && x < WIDTH - BORDER && y >= BORDER && y < HEIGHT - BORDER) {
					if (rules[index] == "#") lastCounter++;
				//}
			}
		}
		
		newGrid.forEach(l => console.log(l.join("")));
		console.log("lastCounter", lastCounter);
		grid = newGrid;

		// Recalcul de la valeur vers l'infini

		console.log("recalcul infinite", infinite.repeat(9), parseInt(infinite.repeat(9), 2), rules[parseInt(infinite.repeat(9), 2)]);
		const c = rules[parseInt(infinite.repeat(9), 2)];
		infinite = (c == "." ? "0" : "1");

	}
	    
    let result = lastCounter;
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "20"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 35) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 5044) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, 2, true) != 35) throw new Error("A2")
console.log("exo 1 / sample OK");

if (resolve2(lines, 2, false) != 5044) throw new Error("B2")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, 50, true) != 3351) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, 50, false) != 18074) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}