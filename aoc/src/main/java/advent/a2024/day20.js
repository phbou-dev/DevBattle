
let VECTORS = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }]

let plan, times, H, W, DEBUG;

function resolve1(lines, MIN, debug) {
    DEBUG = debug;
    
    plan = []
    let x_start, y_start, x_end, y_end;
    
    W = lines[0].trim().length;
    H = lines.length;
    console.log("W", W, "H", H);
    
    for (let y = 0; y < H; y++) {
        let line = lines[y].trim();
        console.log("--line", line)
        
        plan.push(line.split(""))
        
        if (line.indexOf("S") > -1) {
            x_start = line.indexOf("S");
            y_start = y;
            plan[y][x_start] = ".";
        }
        
        if (line.indexOf("E") > -1) {
            x_end = line.indexOf("E");
            y_end = y;
            plan[y][x_end] = ".";
        }

    }
    for (let y = 0; y < H; y++) console.log("plan", y, plan[y].join(""))

    console.log("x_start", x_start, "y_start", y_start);
    console.log("x_end", x_end, "y_end", y_end);
    
    // Follow the corridor
    
    times = Array(H)
    for (let y = 0; y < H; y++) times[y] = Array(W);
    times[y_start][x_start] = 0;  
      
    let x = x_start, y = y_start, dir = -1, time = 0;
    while (true) {
        if (DEBUG) console.log(" > x", x, "y", y, "dir", dir, "time", time);
        
        let ctr = 0, nextDir;
        for (let i = 0; i < 4; i++) {
          if (i != dir) {
            let x2 = x + VECTORS[i].x;
            let y2 = y + VECTORS[i].y;
            if (plan[y2][x2] == ".") {
              ctr++;
              nextDir = i;
            }
          }
        }
        
        if (ctr != 1) throw new Error("Pb chemin: " + ctr)
        
        x = x + VECTORS[nextDir].x;
        y = y + VECTORS[nextDir].y;
        dir = (nextDir + 2) % 4;
 
        time++;
        times[y][x] = time;
        
        // Test si on est arrivé
        if (x == x_end && y == y_end) {
          console.log("END time", time)
          break;
        }
      
    }
    
    let result = 0    
    
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        if (plan[y][x] == "#") {
          
          let min = getMinOfNeighbors(x, y);
          if (min != undefined) {
            let max = getMaxOfNeighbors(x, y);
          
            let gain = max - min - 2;
            if (DEBUG) console.log("gain", x, "y", y, "=", gain, "min", min, "max", max);
            if (gain >= MIN) result++
          }
          
        }
        
      }
    }
        
    console.log("result", result)
    return result
    
}

function resolve2(lines, MAX_SIZE, MIN, debug) {
    DEBUG = debug;
    
    plan = []
    let x_start, y_start, x_end, y_end;
    
    W = lines[0].trim().length;
    H = lines.length;
    console.log("W", W, "H", H);
    
    for (let y = 0; y < H; y++) {
        const line = lines[y].trim();
        console.log("--line", line)
        
        plan.push(line.split(""))
        
        if (line.indexOf("S") > -1) {
            x_start = line.indexOf("S");
            y_start = y;
            plan[y][x_start] = ".";
        }
        
        if (line.indexOf("E") > -1) {
            x_end = line.indexOf("E");
            y_end = y;
            plan[y][x_end] = ".";
        }

    }
    for (let y = 0; y < H; y++) console.log("plan", y, plan[y].join(""))
    
    const plan2 = Array(H);
    for (let y = 0; y < H; y++) {
        plan2[y] = Array(W)
        for (let x = 0; x < W; x++) plan2[y][x] = plan[y][x];
    }

    console.log("x_start", x_start, "y_start", y_start);
    console.log("x_end", x_end, "y_end", y_end);
    
    // Follow the corridor to calculate the times array.
    
    times = Array(H)
    for (let y = 0; y < H; y++) times[y] = Array(W);
    times[y_start][x_start] = 0;  
      
    let x = x_start, y = y_start, dir = -1, time = 0;
    while (true) {
        if (DEBUG) console.log(" > x", x, "y", y, "dir", dir, "time", time);
        
        let ctr = 0, nextDir;
        for (let i = 0; i < 4; i++) {
          if (i != dir) {
            let x2 = x + VECTORS[i].x;
            let y2 = y + VECTORS[i].y;
            if (plan[y2][x2] == ".") {
              ctr++;
              nextDir = i;
            }
          }
        }
        
        if (ctr != 1) throw new Error("Pb chemin: " + ctr)
        
        x = x + VECTORS[nextDir].x;
        y = y + VECTORS[nextDir].y;
        dir = (nextDir + 2) % 4;
 
        time++;
        times[y][x] = time;
        plan2[y][x] = "*";
        
        // Test si on est arrivé
        if (x == x_end && y == y_end) {
          console.log("END time", time)
          break;
        }
      
    }
    for (let y = 0; y < H; y++) console.log("plan2", y, plan2[y].join(""))
    
    let result = 0    

    let cheatsCtr = Array(time + 1).fill(0);
    let soluce = new Set(); 

    for (let y = 1; y < H-1; y++) {
      for (let x = 1; x < W-1; x++) {

        if (times[y][x] != undefined) {
        
            // BFS in the walls
              
            const visited = Array(H)
            for (let i = 0; i < H; i++) visited[i] = Array(W).fill(false);
              
            const stack = [{x: x, y: y, size: 0}];
            visited[y][x] = true;            
            
            while (stack.length > 0) {
                          
              const cell = stack.shift();
              
              const dist = Math.abs(x - cell.x) + Math.abs(y - cell.y)
              if (dist != cell.size) {
                  console.log("pb. x", x, "y", y, "cell", cell, "dist", dist);
                  throw new Error("z")
              }
              
              //if (DEBUG) console.log("    > size ? cell.size", cell.size, "MAX_SIZE", MAX_SIZE, cell.size < MAX_SIZE);
              if (cell.size < MAX_SIZE) {
                  for (let i = 0; i < 4; i++) {
                      let x2 = cell.x + VECTORS[i].x;
                      let y2 = cell.y + VECTORS[i].y;
                      //if (DEBUG) console.log("    > follow ?. x2", x2, "y2", y2, isValid(x2, y2) ? visited[y2][x2] : "invalid");
                      
                      if (isInside(x2, y2) && !visited[y2][x2]) {
                          
                          if (times[y2][x2] != undefined) {
                              
                              let gain = times[y2][x2] - times[y][x] - cell.size - 1;
                      
                              if (gain >= MIN) {
                                  // if (DEBUG) console.log("  > gain:", gain, "cell", cell, gain, "min", min, "x2", x2, "y2", y2);
                                  result++
                                  const k = x+","+y+","+x2+","+y2; //+"="+gain;
                                  if (!soluce.has(k)) {
                                    if (DEBUG) console.log("  > gain:", gain, "cell", cell, gain, "x", x, "y", y, "x2", x2, "y2", y2, "k", k);
                                    soluce.add(k)
                                    cheatsCtr[gain]++;
                                  }
                              }

                          }
                          
                          if (cell.size < MAX_SIZE) {    
                              stack.push({x: x2, y: y2, size: cell.size + 1});
                          }
                          visited[y2][x2] = true;
                      }
                  }
              }
            
            }
        }
      }
    }
    
    if (debug) for (let i = MIN; i <= time; i++) console.log("cheatsCtr[", i, "]", cheatsCtr[i]);

    console.log("result", result)
    console.log("soluce", soluce.size)
    
    return result
    
}

function getMinOfNeighbors(x, y) {
  
    let ctr = 0;
    let min = Number.MAX_SAFE_INTEGER;
                    
    for (let i = 0; i < 4; i++) {
        let x2 = x + VECTORS[i].x;
        let y2 = y + VECTORS[i].y;
        
        //if (DEBUG) console.log("getMinOfNeighbors. x2", x2, "y2", isValid(x2, y2), plan[y2][x2], times[y2][x2]);
        
        if (isValid(x2, y2) && plan[y2][x2] == "." && times[y2][x2] != undefined) {
            ctr++;
            min = Math.min(min, times[y2][x2])
        }
    }
    
    if (ctr ==0) return;
    
    return min;  
}

function getMaxOfNeighbors(x, y) {
  
    let ctr = 0;
    let max = Number.MIN_SAFE_INTEGER;
                    
    for (let i = 0; i < 4; i++) {
        let x2 = x + VECTORS[i].x;
        let y2 = y + VECTORS[i].y;
        
        if (isValid(x2, y2) && plan[y2][x2] == "." && times[y2][x2] != undefined) {
            ctr++;
            max = Math.max(max, times[y2][x2])
        }
    }
    
    if (ctr ==0) return;
    
    return max;  
}

function isValid(x2, y2) {
  return x2 >= 0 && x2 < W && y2 >= 0 && y2 < H;
}

function isInside(x2, y2) {
  return x2 > 0 && x2 < W-1 && y2 > 0 && y2 < H-1;
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "20"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, 1, true) != 44) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, 100, false) != 1372) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, 2, 1, true) != 44) throw new Error("C")
console.log("exo 1 / sample OK");

if (resolve2(lines, 2, 100, false) != 1372) throw new Error("D")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, 20, 50, true) != 285) throw new Error("E")
console.log("exo 2 / sample OK");

if (resolve2(lines, 20, 100, false) != 979014) throw new Error("F")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");