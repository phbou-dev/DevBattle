
let VECTORS = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }]
let W, H, plan, visited;
/*
Exo 1 : BFS classique

Exo 2 :
Comme le nb de faces = nb d'angles, on va chercher le nb d'angles.
Pour chaque cellules de la zone, on regarde s'il y a un angle dans chacun des 4 coins.
Par exemple pour le coin sud-est, les 3 positions suivant n'ont pas d'angles :

OX    OO    OO
OX    XX    OO 

Les autres cas indiquent un angles dans le coin SE sauf pour le cas suivant ou  il y a en réalité
2 angles :

OX
XO

*/

function resolve1(lines, debug) {

  W = lines[0].trim().length;
  H = lines.length
  console.log("W", W, "H", H);

  // Read the plan

  plan = Array(H)

  for (let y = 0; y < H; y++) {
    const line = lines[y]
    console.log("line", line)
    plan[y] = line;
  }

  visited = Array(H)
  for (let y = 0; y < H; y++) visited[y] = Array(W).fill(false)

  let result = 0
  let ctr = 0;
  
  // On balaye toutes les cellules et si la cellule n'a pas déjà été visitée alors on fait un BFS
  // à partir d'elle.
      
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      
      if (!visited[y][x]) {
        let [area, perimeter] = bfs(x, y, debug)
        result += area * perimeter;
        ctr++
      }
      
    }
  }

  console.log("ctr", ctr)
  console.log("result", result)
  return result
}

function bfs(x, y, debug) {
  console.log("bfs> x", x, "y", y, "type", plan[y][x]);
  
  let area = 0
  let perimeter = 0
  let type = plan[y][x];
  
  let stack = [{x: x, y: y}]
  visited[y][x] = true
  
  while (stack.length > 0) {
    
    let cell = stack.shift()
    if (debug) console.log("cell", cell, plan[cell.y][cell.x]);
    
    area++
    
    for (let i = 0; i < 4; i++) {
      let x2 = cell.x + VECTORS[i].x
      let y2 = cell.y + VECTORS[i].y
      if (!isValid(x2, y2) || plan[y2][x2] != type) {
        perimeter++;
      }
    }    
    
    for (let i = 0; i < 4; i++) {
      let x2 = cell.x + VECTORS[i].x
      let y2 = cell.y + VECTORS[i].y
      
      if (isValid(x2, y2) && !visited[y2][x2] && plan[y2][x2] == type) {
        visited[y2][x2] = true;
        stack.push({x: x2, y: y2});
      }
      
    }
    
  }  
  
  console.log("= area", area, "perimeter", perimeter)
  return [area, perimeter];
}

function resolve2(lines, debug) {

  W = lines[0].trim().length;
  H = lines.length
  console.log("W", W, "H", H);

  // Read the plan

  plan = Array(H)

  for (let y = 0; y < H; y++) {
    const line = lines[y]
    console.log("line", line)
    plan[y] = line;
  }

  visited = Array(H)
  for (let y = 0; y < H; y++) visited[y] = Array(W).fill(false)

  let result = 0
  let ctr = 0
  let nbCells = 0
  
  // On balaye toutes les cellules et si la cellule n'a pas déjà été visitée alors on fait un BFS
  // à partir d'elle.
      
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      
      if (!visited[y][x]) {
        let [area, faces] = bfs2(x, y, debug)
        result += area * faces;
        ctr++;
        nbCells += area;
      }
      
    }
  }

  if (nbCells != W * H) throw new Error("Pb nbCells")

  console.log("ctr", ctr)
  console.log("result", result)
  return result
}

// Liste des 4 coins:
// pos : est la position relative du coin
// adj : sont les positions relatives des 2 cellules adjacentes à la cellule courrante
// opp : est la position relative de la cellule opposées à la cellule courrante

let ANGLES = [
  {pos:{x: 0, y: 1}, adj: [{x:  0, y:  1}, {x: -1, y:  0}], opp: {x: -1, y:  1}}, // SW
  {pos:{x: 0, y: 0}, adj: [{x: -1, y:  0}, {x:  0, y: -1}], opp: {x: -1, y: -1}}, // NW
  {pos:{x: 1, y: 0}, adj: [{x:  0, y: -1}, {x:  1, y:  0}], opp: {x:  1, y: -1}}, // NE
  {pos:{x: 1, y: 1}, adj: [{x:  1, y:  0}, {x:  0, y:  1}], opp: {x:  1, y:  1}} // SE
]

function bfs2(x, y, debug) {
  console.log("bfs> x", x, "y", y, "type", plan[y][x]);
  
  let area = 0
  let type = plan[y][x];
  
  let stack = [{x: x, y: y}]
  visited[y][x] = true
  
  // Le BFS permet de stocker la liste les cellules appartenant à la zone car 
  // on ne se base pas sur le code d'une cellule pour savoir si elle appartient
  // à la zone en cours d'étude. 
  //
  // Le cas problématique est celui du double angle car il faut savoir si la cellule opposée
  // appartient à la zone ou pas :
  //
  // OX
  // XO

  let cells = []
  
  while (stack.length > 0) {
    
    let cell = stack.shift()
    if (debug) console.log("cell", cell, plan[cell.y][cell.x]);
    cells.push(cell);
        
    area++
   
    for (let i = 0; i < 4; i++) {
      let x2 = cell.x + VECTORS[i].x
      let y2 = cell.y + VECTORS[i].y
      
      if (isValid(x2, y2) && !visited[y2][x2] && plan[y2][x2] == type) {
        visited[y2][x2] = true;
        stack.push({x: x2, y: y2});
      }
      
    }
    
  }  
  
  // Calcul du nb d'angles.
  // Comme un angle peut être compté plusieurs fois, on se sert d'un tableau pour dédoublonner
  // les angles.
  
  let angles = [];
  
  for (let cell of cells) {    
    for (let i = 0; i < 4; i++) {
      let x2 = cell.x + ANGLES[i].adj[0].x
      let y2 = cell.y + ANGLES[i].adj[0].y
      let x3 = cell.x + ANGLES[i].adj[1].x
      let y3 = cell.y + ANGLES[i].adj[1].y
      let x4 = cell.x + ANGLES[i].opp.x
      let y4 = cell.y + ANGLES[i].opp.y
      
      // Cas du double angle
      
      if (!belong(x2, y2, cells) && !belong(x3, y3, cells) && belong(x4, y4, cells)) {
        
        if (debug) console.log(" > angle 2", i, belong(x2, y2, cells), belong(x3, y3, cells), belong(x4, y4, cells));
        
        let k = "" + (cell.x + ANGLES[i].pos.x) + ";" + (cell.y + ANGLES[i].pos.y);  
        if (debug) console.log("   > add", k)
        angles[k] = 2
      
      // Cas ou il n'y a pas d'angles
       
      } else if (
        (belong(x2, y2, cells) && belong(x3, y3, cells) && belong(x4, y4, cells))
        || (belong(x2, y2, cells) && !belong(x3, y3, cells) && !belong(x4, y4, cells))
        || (!belong(x2, y2, cells) && belong(x3, y3, cells) && !belong(x4, y4, cells))
        ) {
        
        if (debug) console.log(" > angle not", i, belong(x2, y2, cells), belong(x3, y3, cells), belong(x4, y4, cells));
      
      // Détection d'un angle
         
      } else {
        
        if (debug) console.log(" > angle yes", i, belong(x2, y2, cells), belong(x3, y3, cells), belong(x4, y4, cells));
        
        let k = "" + (cell.x + ANGLES[i].pos.x) + ";" + (cell.y + ANGLES[i].pos.y);  
        if (debug) console.log("   > add", k)
        angles[k] = 1
      }
    }    
  }
  
  let nbAngles = 0;
  for (let angle in angles) nbAngles += angles[angle]
  if (nbAngles < 4) throw new Error("Pb")
  if (area < 1) throw new Error("Pb")
  console.log("= area", type, "area", area, "faces", nbAngles)
  
  if (nbAngles % 2 == 1) throw new Error("Pb")
  
  return [area, nbAngles];
}

function isValid(x, y) {
  return x >= 0 && x < W && y >= 0 && y < H;
}

function belong(x, y, cells) {
  for (let cell of cells) if (cell.x == x && cell.y == y) return true;
  return false;
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "12"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}-sample2.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample2 = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 772) throw new Error("A1")
console.log("exo 1 / sample 1 OK");

if (resolve1(linesSample2, true) != 1930) throw new Error("A2")
console.log("exo 1 / sample 2 OK");

if (resolve1(lines, false) != 1437300) throw new Error("B")
console.log("exo 1 / jdd OK");

//--------------------------------------------
 
if (resolve2(`AAAA
BBCD
BBCC
EEEC`.split('\n'), true) != 80) throw new Error("C1")

if (resolve2(`EEEEE
EXXXX
EEEEE
EXXXX
EEEEE`.split('\n'), true) != 236) throw new Error("C2")

if (resolve2(`OOOOO
OXOXO
OOOOO
OXOXO
OOOOO`.split('\n'), true) != 436) throw new Error("C3")

if (resolve2(`OXX
XOX
XXX`.split('\n'), true) != 10 * 7 + 4 + 4) throw new Error("C3")

if (resolve2(linesSample2, true) != 1206) throw new Error("D")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 849332) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");