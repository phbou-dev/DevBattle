//               0 Right        1 Down        2 Left         3 up
let VECTORS = [{x: 1, y: 0}, {x: 0, y: 1}, {x: -1, y: 0}, {x: 0, y: -1}]
let CODE_TO_DIR = []; CODE_TO_DIR["^"] = 3; CODE_TO_DIR["v"] = 1; CODE_TO_DIR[">"] = 0; CODE_TO_DIR["<"] = 2; 
let DIR_TO_CODE = ">v<^".split(""); 

let H, W, plan, blizzards

const fs = require('fs');
const YEAR = "2022"
const DAY = "24"
let fileContent = `#.#####
#.....#
#>....#
#.....#
#...v.#
#.....#
#####.#`
let linesSample0 = fileContent.split('\n');

let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

if (resolve1(linesSample0, true) != 10) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(linesSample, true) != 18) throw new Error("B")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 245) throw new Error("C")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, false) != 54) throw new Error("D")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 798) throw new Error("E")
console.log("exo 2 / jdd OK");


function resolve1(lines, debug) {
    
    parseEntry(lines, debug)
    
    let result = calculateTravelDuration(1, 0, W - 2, H - 1, debug)
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    
    parseEntry(lines, debug)
    
    let d1 = calculateTravelDuration(1, 0, W - 2, H - 1, debug)
    console.log("d1", d1)
    let d2 = calculateTravelDuration(W - 2, H - 1, 1, 0, debug)
    console.log("d2", d2)
    let d3 = calculateTravelDuration(1, 0, W - 2, H - 1, debug)
    console.log("d3", d3)
    
    let result = d1 + d2 + d3
    console.log("result", result)
    return result
}

function parseEntry(lines, debug) {
    blizzards = []
    
    H = lines.length
    W = lines[0].trim().length
    console.log("H", H, "W", W)
    plan = Array(H)
    
    for (let y = 0; y < H; y++) {
        let line = lines[y].trim();
        console.log("--line", line)
        plan[y] = line.split("")
        
        if (y > 0 && y < H - 1) {
            for (let x = 1; x < W - 1; x++) {
                if (line[x] != '.') {
                    let dir = CODE_TO_DIR[line[x]];
                    if (dir == undefined) throw new Error("invalid char: " + line[x] + " at line " + line + " for x: " + x)
                    let blizzard = {x: x, y: y, dir: dir}
                    blizzards.push(blizzard)
                }
            }
        }
        
    }    
}

function calculateTravelDuration(from_x, from_y, to_x, to_y, debug) {
        
    let round = 1
    let dp = newDp();
    dp[from_y][from_x] = "*"
     
    for (; round < 2000; round++) {
        console.log("----- round", round)
        for (let y = 1; y < H - 1; y++) {
            for (let x = 1; x < W - 1; x++) {
                plan[y][x] = '.'
            }
        }
        
        for (let blizzard of blizzards) {
            //console.log("b", blizzard)
            blizzard.x += VECTORS[blizzard.dir].x
            blizzard.y += VECTORS[blizzard.dir].y
            
            if (blizzard.dir == 0 && blizzard.x == W - 1) blizzard.x = 1
            if (blizzard.dir == 2 && blizzard.x == 0) blizzard.x = W - 2
            if (blizzard.dir == 1 && blizzard.y == H - 1) blizzard.y = 1
            if (blizzard.dir == 3 && blizzard.y == 0) blizzard.y = H - 2
            if (plan[blizzard.y][blizzard.x] == '.') {
                plan[blizzard.y][blizzard.x] = DIR_TO_CODE[blizzard.dir];
            } else {
                plan[blizzard.y][blizzard.x] = "2";
            }
        }
        
        let dp2 = newDp();
        for (let y = 0; y < H; y++) {
            for (let x = 0; x < W; x++) {
                //console.log("dp[y][x]", dp[y][x])
                if (dp[y][x] == '*') {
                    //console.log("a", "x", x, "y", y)
                    if (plan[y][x] == ".") dp2[y][x] = '*'
                    for (let v = 0; v < 4; v++) {
                        //console.log(" > VECTORS[v]", VECTORS[v])
                        let x1 = x + VECTORS[v].x
                        let y1 = y + VECTORS[v].y
                        if (isMoveValid(x1, y1)) {
                            //console.log("   > valid")
                            dp2[y1][x1] = '*'
                        } else {
                            //console.log("   > not valid")
                        }
                    }
                }
                
            }
        }
        
        
        for (let y = 0; y < H; y++) {
            let line = "";
            for (let x = 0; x < W; x++) {
                if (dp2[y][x] == "*") {
                    line += "*";
                } else {
                    line += plan[y][x];
                }                    
            }
            console.log(line);
        }
        
        if (dp2[to_y][to_x] == "*") {
            console.log("Exit reached")
            break;
        }  
        
        dp = dp2
    }

    return round
} 

function isMoveValid(x, y) { 
    return x >= 0 && x < W && y >= 0 && y < H && plan[y][x] == '.'
}

function newDp() {
    let dp = Array(H)
    for (let y = 0; y < H; y++) dp[y] = Array(W).fill(" ")
    return dp
}
