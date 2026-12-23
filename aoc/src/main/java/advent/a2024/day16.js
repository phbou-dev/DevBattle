/*

C'est un Dijkstra caché.
Le départ, l'arrivé et les intersections sont des noeuds du graphe.
La particuliarité est que les noeud sont cadruplés par direction et qu'il existe un arc avec un cout
pour aller d'une direction à une autre (1000 pour aller sur des directions adjacentes et 2000 pour
la direction opposée).

Le code ci-dessous ne créé par le graphe séparément du Dijkstra mais fait tout en même temps. Ce qui
le rend peut lisible.
Il aurait été préférable de séparer les 2 codes.

Pour l'exo 1 on ne crééer pa vraiment de noeuds mais pour l'exo 2 on en créé afin de stocker les
noeuds précédents et les chemins pour y arriver.

*/

//               RIGHT             DOWN            LEFT             UP 
let VECTORS = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }]
let DIRS = [];
DIRS[">"] = 0; DIRS["v"] = 1; DIRS["<"] = 2; DIRS["^"] = 3;

let plan, H, W, DEBUG;

function resolve1(lines, debug) {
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
    
    let crossings = Array(H) // TODO : crossing
    for (let y = 0; y < H; y++) crossings[y] = Array(W).fill(false);
    
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (plan[y][x] == ".") {
          let ctr = 0;
          for (let v = 0; v < 4; v++) {
            if (plan[y + VECTORS[v].y][x + VECTORS[v].x] == '.') ctr++;
          }
          if (ctr > 2) {
            if (DEBUG) console.log("node x", x, "y", y);
            crossings[y][x] = true;
          }  
        }
      }
    }
    
    // BFS avec priority queue
    
    let stack = []
    stack.push({x: x_start, y: y_start, dir: 0, cost: 0});
    let visited = new Set();
    
    let minCost = 999_999_999;
    
    while (stack.length > 0) {
      let node = stack.shift();
      if (DEBUG) console.log("--- node:", node);
      
      let k = node.x + ";" + node.y + ";" + node.dir;
      if (DEBUG) console.log(" > k:", k);
      
      if (visited.has(k)) {
        if (DEBUG) console.log(" > already");
        continue;
      }
      visited.add(k)
      
      // Turn left
      let dirL = (node.dir + 3) % 4;
      k = node.x + ";" + node.y + ";" + dirL;
      if (!visited.has(k)) {
        if (DEBUG) console.log(" > add turn left", k);
        priorityStack(stack, {x: node.x, y: node.y, dir: dirL, cost: node.cost + 1_000});
      }
      
      // Turn right
      let dirR = (node.dir + 1) % 4;
      k = node.x + ";" + node.y + ";" + dirR;
      if (!visited.has(k)) {
        if (DEBUG) console.log(" > add turn right", k);
        priorityStack(stack, {x: node.x, y: node.y, dir: dirR, cost: node.cost + 1_000});
      }
      
      // Follow the corridor in front if possible
      if (plan[node.y + VECTORS[node.dir].y][node.x + VECTORS[node.dir].x] == ".") {
        if (DEBUG) console.log("> in front", plan[node.y + VECTORS[node.dir].y][node.x + VECTORS[node.dir].x]);
      
        let x = node.x, y = node.y, dir = node.dir, cost = node.cost;
        while (true) {
          if (DEBUG) console.log(" > x", x, "y", y, "dir", dir);
          let x2 = x + VECTORS[dir].x;
          let y2 = y + VECTORS[dir].y;
          
          if (DEBUG) console.log("  > x2", x2, "y2", y2, "cell", plan[y2][x2]);
          
          if (plan[y2][x2] == ".") {
            cost++;
            x = x2, y = y2;
            
          } else { // On est sur un mur, on cherche la nouvelle direction
            
            let found = false;
            for (let newDir of [(dir + 1) % 4, (dir + 3) % 4]) {
              let x3 = x + VECTORS[newDir].x;
              let y3 = y + VECTORS[newDir].y;
              if (DEBUG) console.log("   > test coude x3", x3, "y3", y3, "=", plan[y3][x3]);
              if (plan[y3][x3] == ".") {
                cost += 1_001;
                dir = newDir;
                x = x3;
                y = y3;
                found = true;
                break;
              }
            }
            if (DEBUG) console.log("   > found", found);
            
            // Pas de directions trouvés = cul de sac : on sort
            if (!found) break;            
            
          }
            
          // Test si on est arrivé
          if (x == x_end && y == y_end) {
            console.log("END cost", cost)
            minCost = Math.min(minCost, cost)
            break;
          }
                      
                      
          // Test si on est sur un croisement
          if (DEBUG) console.log("  > crossing", crossings[y][x]);
            
          if (crossings[y][x]) {
            k = x + ";" + y + ";" + dir;
            if (!visited.has(k)) {
              if (DEBUG) console.log(" > add node", k);
              priorityStack(stack, {x: x, y: y, dir: dir, cost: cost});
            }
            break;              
          }
          
        }
      }
            
    }
    
    let result = minCost
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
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
    
    let nodes = []
    let crossings = Array(H)
    for (let y = 0; y < H; y++) crossings[y] = Array(W).fill(false);
    
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (plan[y][x] == ".") {
          let ctr = 0;
          for (let v = 0; v < 4; v++) {
            if (plan[y + VECTORS[v].y][x + VECTORS[v].x] == '.') ctr++;
          }
          if (ctr > 2) {
            if (DEBUG) console.log("node x", x, "y", y);
            crossings[y][x] = true;
            
            for (let dir of [0,1,2,3]) {
              nodes[x + ";" + y + ";" + dir] = {minCost: 999_999_999, fromNodes: [], fromPaths: []}
            }
            
          }  
        }
      }
    }
    
    for (let dir of [0,1,2,3]) {
      nodes[x_start + ";" + y_start + ";" + dir] = {minCost: 999_999_999, fromNodes: [], fromPaths: []}
      nodes[x_end + ";" + y_end + ";" + dir] = {minCost: 999_999_999, fromNodes: [], fromPaths: []}
    }
    nodes[x_start + ";" + y_start + ";0"] = {minCost: 0, fromNodes: [], fromPaths: []}
    nodes["E"] = {minCost: 999_999_999, fromNodes: [], fromPaths: []}
    
    // BFS avec priority queue
    
    let stack = []
    stack.push({x: x_start, y: y_start, dir: 0, cost: 0});
    let visited = new Set();
    
    let minCost = 999_999_999;
    
    while (stack.length > 0) {
      let node = stack.shift();
      if (DEBUG) console.log("--- node:", node);
      
      let k = node.x + ";" + node.y + ";" + node.dir;
      //if (DEBUG) console.log(" > k:", k);
      
      if (visited.has(k)) {
        if (DEBUG) console.log(" > already");
        continue;
      }
      visited.add(k)
      
      // Turn left
      let dirL = (node.dir + 3) % 4;
      let kL = node.x + ";" + node.y + ";" + dirL;
      if (!visited.has(kL)) {
        if (DEBUG) console.log(" > add turn left", kL);
        priorityStack(stack, {x: node.x, y: node.y, dir: dirL, cost: node.cost + 1_000});
      }
      addPathToNode(nodes, kL, node.cost + 1_000, k, []);
      
      // Turn right
      let dirR = (node.dir + 1) % 4;
      let kR = node.x + ";" + node.y + ";" + dirR;
      if (!visited.has(kR)) {
        if (DEBUG) console.log(" > add turn right", kR);
        priorityStack(stack, {x: node.x, y: node.y, dir: dirR, cost: node.cost + 1_000});
      }
      addPathToNode(nodes, kR, node.cost + 1_000, k, []);
      
      // Follow the corridor in front if possible
      if (plan[node.y + VECTORS[node.dir].y][node.x + VECTORS[node.dir].x] == ".") {
        let fromNode = k;
        if (DEBUG) console.log("> in front", plan[node.y + VECTORS[node.dir].y][node.x + VECTORS[node.dir].x]);
        let path = [];
      
        let x = node.x, y = node.y, dir = node.dir, cost = node.cost;
        path.push({x: x, y: y});
                
        while (true) {
          //if (DEBUG) console.log(" > x", x, "y", y, "dir", dir);
          let x2 = x + VECTORS[dir].x;
          let y2 = y + VECTORS[dir].y;
          
          //if (DEBUG) console.log("  > x2", x2, "y2", y2, "cell", plan[y2][x2]);
          
          if (plan[y2][x2] == ".") {
            cost++;
            x = x2, y = y2;
            path.push({x: x, y: y});
            
          } else { // On est sur un mur, on cherche la nouvelle direction
            
            let found = false;
            for (let newDir of [(dir + 1) % 4, (dir + 3) % 4]) {
              let x3 = x + VECTORS[newDir].x;
              let y3 = y + VECTORS[newDir].y;
              //if (DEBUG) console.log("   > test coude x3", x3, "y3", y3, "=", plan[y3][x3]);
              if (plan[y3][x3] == ".") {
                cost += 1_001;
                dir = newDir;
                x = x3;
                y = y3;
                path.push({x: x, y: y});
                found = true;
                break;
              }
            }
            //if (DEBUG) console.log("   > found", found);
            
            // Pas de directions trouvés = cul de sac : on sort
            if (!found) break;            
            
          }
            
          // Test si on est arrivé
          if (x == x_end && y == y_end) {
            console.log("END cost", cost)
            minCost = Math.min(minCost, cost)
            addPathToNode(nodes, "E", cost, fromNode, path);
            break;
          }
                      
                      
          // Test si on est sur un croisement
          //if (DEBUG) console.log("  > crossing", crossings[y][x]);
            
          if (crossings[y][x]) {
            k = x + ";" + y + ";" + dir;
            if (!visited.has(k)) {
              if (DEBUG) console.log(" > crossing: add node", k, "path", path);
              priorityStack(stack, {x: x, y: y, dir: dir, cost: cost});
            }
            
            addPathToNode(nodes, k, cost, fromNode, path);
            
            break;              
          }
          
        }
      }
            
    }
    
    for (let k in nodes) {
      console.log("nodes[", k, "] = ")
      console.log("    minCost: ", nodes[k].minCost)
      console.log("    fromNodes: ", nodes[k].fromNodes)
      console.log("    fromPaths: ", nodes[k].fromPaths)
    }
    
    let cells = new Set();
    backTrackPath(cells, nodes, "E")
    
    let result = cells.size
    console.log("minCost", minCost)
    console.log("result", result)
    return result
}

function backTrackPath(cells, nodes, k) {
  console.log("backTrackPath", k, nodes[k])
  let node = nodes[k];
  
  for (let path of node.fromPaths) {
    for (let cell of path) {
      cells.add(cell.x + ";" + cell.y);
    }
  }
  
  for (let prev of node.fromNodes) backTrackPath(cells, nodes, prev);
}

function addPathToNode(nodes, k, cost, fromNode, path) {
  console.log("-- nodes[", k, "] = ", nodes[k])
    let node = nodes[k];
    if (node.minCost >= cost) {
      if (node.minCost > cost) {
        node.minCost = cost;
        node.fromNodes = [];
        node.fromPaths = [];
      }
      node.fromNodes.push(fromNode);
      node.fromPaths.push(path);
    }
    console.log(" > nodes[", k, "] = ", nodes[k])
}

function priorityStack(stack, node) {
//  if (DEBUG) console.log("stack AV", stack);
  let index = -1;
  
  for (let i = 0; i < stack.length; i++) {
    let e = stack[i];
    if (e.cost > node.cost) {
      index = i;
      break;
    }
  }
//  if (DEBUG) console.log(" > index", index);
  
  if (index == -1) {
    stack.push(node);
  } else {
    stack.splice(index, 0, node)
  }
  
//  if (DEBUG) console.log("stack AP", stack);
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "16"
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

if (resolve1(linesSample, true) != 7036) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(linesSample2, true) != 11048) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 88416) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 45) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(linesSample2, true) != 64) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve2(lines, false) != 442) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");