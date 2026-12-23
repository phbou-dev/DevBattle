
let VECTORS = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }]

let plan, H, W;

function resolve1(lines, size, nbPoints, debug) {
    H = W = size;
    let points = [];
    
    for (let line of lines) {
        console.log("--line", line)
        let [x, y] = line.trim().split(",").map(Number);
        points.push({x: x, y: y})
    }

    plan = Array(H);
    for (let y = 0; y < H; y++) plan[y] = Array(W).fill(".");
    
    for (let i = 0; i < nbPoints; i++) plan[points[i].y][points[i].x] = "#";
    for (let y = 0; y < H; y++) console.log("plan", plan[y].join(""));
  
    let x = 0, y = 0;
    let result = Number.MAX_SAFE_INTEGER;
    let stack = [{x: x, y: y, dist: 0}]
    let visited = Array(H)
    for (let y = 0; y < H; y++) visited[y] = Array(W).fill(false)
    visited[y][x] = true
    
    while (stack.length > 0) {
      
      let cell = stack.shift();

      if (debug) console.log("cell", cell, plan[cell.y][cell.x]);
      
      if (cell.x == W - 1 && cell.y == H - 1) {
        result = cell.dist
        break;
      }
      
      for (let i = 0; i < 4; i++) {
        let x2 = cell.x + VECTORS[i].x
        let y2 = cell.y + VECTORS[i].y
        if (debug) {
          //console.log(" > x2", x2, "y2", y2)
          //if (x2 >= 0 && x2 < W && y2 >= 0 && y2 < H) console.log(visited[y2][x2], Math.abs(plan[cell.y][cell.x] - plan[y2][x2]));
        }
        
        if (x2 >= 0 && x2 < W && y2 >= 0 && y2 < H
            && !visited[y2][x2] && plan[y2][x2] == ".") {
          visited[y2][x2] = true;
          stack.push({x: x2, y: y2, dist: cell.dist + 1})    
        }
      }
      
    }  

    console.log("result", result)
    return result
}

function resolve2(lines, size, debug) {
  H = W = size;
  let points = [];
    
  for (let line of lines) {
      console.log("--line", line)
      let [x, y] = line.trim().split(",").map(Number);
      points.push({x: x, y: y})
  }

  plan = Array(H);
  for (let y = 0; y < H; y++) plan[y] = Array(W).fill(".");
    
  for (let i = 0; i < points.length; i++) {
       
    plan[points[i].y][points[i].x] = "#";
    if (debug) for (let y = 0; y < H; y++) console.log("plan", plan[y].join(""));
  
    let x = 0, y = 0;
    let found = false;
    let stack = [{x: x, y: y, dist: 0}]
    let visited = Array(H)
    for (let y = 0; y < H; y++) visited[y] = Array(W).fill(false)
    visited[y][x] = true
    
    while (stack.length > 0) {
      
      let cell = stack.shift();

      if (debug) console.log("cell", cell, plan[cell.y][cell.x]);
      
      if (cell.x == W - 1 && cell.y == H - 1) {
        found = true;
        break;
      }
      
      for (let i = 0; i < 4; i++) {
        let x2 = cell.x + VECTORS[i].x
        let y2 = cell.y + VECTORS[i].y
        if (debug) {
          //console.log(" > x2", x2, "y2", y2)
          //if (x2 >= 0 && x2 < W && y2 >= 0 && y2 < H) console.log(visited[y2][x2], Math.abs(plan[cell.y][cell.x] - plan[y2][x2]));
        }
        
        if (x2 >= 0 && x2 < W && y2 >= 0 && y2 < H
            && !visited[y2][x2] && plan[y2][x2] == ".") {
          visited[y2][x2] = true;
          stack.push({x: x2, y: y2, dist: cell.dist + 1})    
        }
      }
      
    }  

    if (!found) {
      result = points[i].x + "," + points[i].y;
      break;
    }
  }
  
  console.log("result", result)
  return result;
  
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "18"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, 7, 12, true) != 22) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, 71, 1024, false) != 348) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, 7, true) != "6,1") throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, 71, false) != "54,44") throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");