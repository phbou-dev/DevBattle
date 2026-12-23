/*
Day 15: Warehouse Woes

Exo 1 et 2 :
On utilise une fonction récursive pour pousser les boites.

*/

//               RIGHT         DOWN          LEFT           UP 
let VECTORS = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }]
let DIRS = [];
DIRS[">"] = 0; DIRS["v"] = 1; DIRS["<"] = 2; DIRS["^"] = 3;

let plan, H, W, DEBUG;
    
function resolve1(lines, debug) {
    DEBUG = debug;
    
    plan = []
    let x_start, y_start;
        
    let moves = "";
    let part = 1;
    
    for (let line of lines) {
        console.log("--line", line)
        line = line.trim();
        
        if (line.length == 0) {
            part++;
            
        } else if (part == 1) {
            plan.push(line.split(""))
            W = line.length;
            
            if (line.indexOf("@") > -1) {
                x_start = line.indexOf("@");
                y_start = plan.length -1;
            }
            
        } else {
            moves += line;
        }

    }
    H = plan.length;
    console.log("W", W, "H", H);
    
    for (let line of plan) console.log("plan", line.join(""));
    console.log("x_start", x_start, "y_start", y_start);
    console.log("moves", moves);
    
    let x = x_start, y = y_start;
    
    for (let m of moves) {
        if (debug) console.log(">>> MOVE", m);
        let dir = DIRS[m];
        
        [x, y] = recurseMove(x, y, dir)
        
        if (debug) for (let line of plan) console.log(">", line.join(""));
    }
    
    for (let line of plan) console.log("final", line.join(""));
    
    let result = 0
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            if (plan[y][x] == "O") {
                result += y * 100 + x
            }
        }
    }
        
    console.log("result", result)
    return result
}

function recurseMove(x, y, dir) {
    if (DEBUG) console.log("recurseMove", x, y, dir)
    let x2 = x + VECTORS[dir].x;
    let y2 = y + VECTORS[dir].y;
    
    if (DEBUG) console.log(">", x2, y2, plan[y2][x2])
    
    if (plan[y2][x2] == "#") {
        return [x, y];
        
    } else {
        if (plan[y2][x2] == "O") recurseMove(x2, y2, dir)
        
        if (plan[y2][x2] == ".") {
            plan[y2][x2] = plan[y][x]
            plan[y][x] = ".";
            return [x2, y2];
        } else {
            return [x, y];
        }
    }
    
}
    
function resolve2(lines, debug) {
    
    plan = []
    let x_start, y_start;
        
    let moves = "";
    let part = 1;
    
    for (let line of lines) {
        console.log("--line", line)
        line = line.trim();
        
        if (line.length == 0) {
            part++;
            
        } else if (part == 1) {
            let line2 = ""
            for (let c of line) {
                if (c == "#") line2 += "##";
                else if (c == ".") line2 += "..";
                else if (c == "O") line2 += "[]";
                else line2 += "@.";
            } 
            
            plan.push(line2.split(""))
            W = line2.length;
            
            if (line2.indexOf("@") > -1) {
                x_start = line2.indexOf("@");
                y_start = plan.length -1;
            }
            
        } else {
            moves += line;
        }

    }
    H = plan.length;
    console.log("W", W, "H", H);
    
    for (let line of plan) console.log("plan", line.join(""));
    console.log("x_start", x_start, "y_start", y_start);
    console.log("moves", moves);
    
    let x = x_start, y = y_start;
    
    for (let m of moves) {
        if (debug) console.log(">>> MOVE", m);
        let dir = DIRS[m];
        
        let x2 = x + VECTORS[dir].x;
        let y2 = y + VECTORS[dir].y;
        
        if (DEBUG) console.log(">", x2, y2, plan[y2][x2])
        
        if (plan[y2][x2] == "#") {
            // Rien            
        } else {
            if (plan[y2][x2] != ".") recurseBoxMove(x2, y2, dir)
            
            if (plan[y2][x2] == ".") {
                plan[y2][x2] = plan[y][x]
                plan[y][x] = ".";
                x = x2;
                y = y2;
            }
        }
        
        if (debug) for (let line of plan) console.log(">", line.join(""));
    }
    
    for (let line of plan) console.log("final", line.join(""));
    
    let result = 0
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            if (plan[y][x] == "[") {
                result += y * 100 + x
            }
        }
    }
        
    console.log("result", result)
    return result
}

function recurseBoxMove(x, y, dir) {
    if (DEBUG) console.log("recurseBoxMove", x, y, dir, plan[y][x])
    
    if (plan[y][x] == "." || plan[y][x] == "#") return;
    
    if ((dir == 0 && plan[y][x] == "[") || (dir == 2 && plan[y][x] == "]")) {
        // "[" x, "]" x2, x3 ou // x3, "[" x2, "]" x
        let x2 = x + VECTORS[dir].x;
        let x3 = x2 + VECTORS[dir].x;
        recurseBoxMove(x3, y, dir)
        if (plan[y][x3] == '.') {
            plan[y][x3] = plan[y][x2];
            plan[y][x2] = plan[y][x];
            plan[y][x] = '.';
        }       
    } else {
        // x, y = 1ere partie de la caisse
        // x2, y2 = 2ème partie de la caisse
        // x3, y3 = case derrière la 1ere partie de la caisse
        // x4, y4 = case derrière la 1ere partie de la caisse
        let dir2 = plan[y][x] == "[" ? 0 : 2;
        let x2 = x + VECTORS[dir2].x;
        let y2 = y + VECTORS[dir2].y;

        let x3 = x + VECTORS[dir].x;
        let y3 = y + VECTORS[dir].y; 
        let x4 = x2 + VECTORS[dir].x;
        let y4 = y2 + VECTORS[dir].y;

        if (recurseCheckBoxMove(x3, y3, dir) && recurseCheckBoxMove(x4, y4, dir)) {
            recurseBoxMove(x3, y3, dir)
            recurseBoxMove(x4, y4, dir)
            if (plan[y3][x3] == '.' && plan[y4][x4] == '.') {
                plan[y3][x3] = plan[y][x];
                plan[y][x] = '.';
                plan[y4][x4] = plan[y2][x2];
                plan[y2][x2] = '.';            
            }
        }
        
    }    
}

function recurseCheckBoxMove(x, y, dir) {
    if (DEBUG) console.log("recurseBoxMove", x, y, dir, plan[y][x])
    
    if (plan[y][x] == ".") return true;
    if (plan[y][x] == "#") return false;
          
    // x, y = 1ere partie de la caisse
    // x2, y2 = 2ème partie de la caisse
    // x3, y3 = case derrière la 1ere partie de la caisse
    // x4, y4 = case derrière la 1ere partie de la caisse
    let dir2 = plan[y][x] == "[" ? 0 : 2;
    let x2 = x + VECTORS[dir2].x;
    let y2 = y + VECTORS[dir2].y;

    let x3 = x + VECTORS[dir].x;
    let y3 = y + VECTORS[dir].y; 
    let x4 = x2 + VECTORS[dir].x;
    let y4 = y2 + VECTORS[dir].y;
    return recurseCheckBoxMove(x3, y3, dir) && recurseCheckBoxMove(x4, y4, dir)
    
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "15"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}-sample2.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample2 = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}-sample3.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample3 = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 2028) throw new Error("A")
console.log("exo 1 / sample 1 OK");

if (resolve1(linesSample2, false) != 10092) throw new Error("A2")
console.log("exo 1 / sample 2 OK");

if (resolve1(lines, false) != 1465152) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample3, true) != 618) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(linesSample2, true) != 9021) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 1511259) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");