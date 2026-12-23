
const fs = require('fs');
const YEAR = "2024"
const DAY = "06"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');


//               RIGHT         DOWN          LEFT           UP 
let VECTORS = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }]
let saveHisto;
let plan, x_start, y_start;
    
function resolve1(lines, debug) {

    const W = lines[0].trim().length;
    const H = lines.length

    // Read the plan

    plan = Array(H)

    let x = 0;
    let y = 0;

    for (let i = 0; i < H; i++) {
      const line = lines[i]
      console.log("line", line)
      plan[i] = line.trim().split("");

      let pos = line.indexOf("^")
      if (pos > -1) {
        plan[i][pos] = "."
        x = pos
        y = i
        x_start = x
        y_start = y
      }
    }

    // Initialize the history of moves

    const histo = Array(H)
    for (let y = 0; y < H; y++) {
      histo[y] = Array(W)
      for (let x = 0; x < W; x++) {
        histo[y][x] = false
      }
    }

    // Move in the plan

    let dir = 3
    histo[y][x] = true

    let result = 1
    top: while (true) {
      let x2 = x + VECTORS[dir].x
      let y2 = y + VECTORS[dir].y
      
      if (x2 < 0 || x2 >= W || y2 < 0 || y2 >= H) break top;
      
      while (plan[y2][x2] == "#") {
        dir = (dir + 1) % 4
        x2 = x + VECTORS[dir].x
        y2 = y + VECTORS[dir].y
      
        if (x2 < 0 || x2 >= W || y2 < 0 || y2 >= H) break top;

      }

      x = x2
      y = y2
      if (debug) console.log("x", x, "y", y)
      if (!histo[y][x]) {
        result++;
        histo[y][x] = true;
      }

    }

    saveHisto = histo;
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {

  const W = lines[0].trim().length;
  const H = lines.length
  
  resolve1(lines, debug)

  // Create the cells list
  let cells = []
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (saveHisto[y][x]) cells.push({x: x, y: y});
    }
  }
  
  let result = 0;

  for (let cell of cells) {
    if (x_start == cell.x && y_start == cell.y) continue; // Can't put new object at the start location
    
    console.log("isLoop ?", cell)
    const histo = Array(H)
    for (let y = 0; y < H; y++) {
        histo[y] = Array(W)
        for (let x = 0; x < W; x++) {
            histo[y][x] = Array(4).fill(false)
        }
    }

    // Add temporaly an obstacle in this cell
    plan[cell.y][cell.x] = "#"
    
    let x = x_start
    let y = y_start
    let dir = 3
    histo[y][x][dir] = true
    
    let isLoop = false
    
    top: while (true) {
      let x2 = x + VECTORS[dir].x
      let y2 = y + VECTORS[dir].y
      
      if (x2 < 0 || x2 >= W || y2 < 0 || y2 >= H) break top;
      
      while (plan[y2][x2] == "#") {
        dir = (dir + 1) % 4
        x2 = x + VECTORS[dir].x
        y2 = y + VECTORS[dir].y
      
        if (x2 < 0 || x2 >= W || y2 < 0 || y2 >= H) break top;
      }

      x = x2
      y = y2
      if (debug) console.log("x", x, "y", y)
      
      if (histo[y][x][dir]) {
        isLoop = true
        console.log(" > isLoop", cell)
        break top
      }
      
      histo[y][x][dir] = true
  
    }
    
    // Delete the added obstacle in this cell
    plan[cell.y][cell.x] = "."
    
    if (isLoop) result++;
    
  }
  
  console.log("result", result)
  return result
}

if (resolve1(linesSample, true) != 41) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 5145) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 6) throw new Error("C")
console.log("exo 2 / sample OK");

console.time("traitement");

if (resolve2(lines, false) != 1523) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");
