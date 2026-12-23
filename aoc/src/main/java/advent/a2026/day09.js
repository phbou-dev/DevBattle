/*

L R U D  
e i p o      
f g   w      
t h   n      
  t          

8 4 2 1
------------------------
1 1      -  12
1   1    J  10 
1     1  7   9 
  1 1    L   6
  1   1  F   5
    1 1  |   3
*/

const CODE = "#  | FL  7J -  .";
const NB_BITS = "0112122312232334".split("").map(Number);
const WALL = 0, VERTIC = 3, HORIZ = 12; J = 10, _7 = 9, L = 6, F = 5;
const TO_DOWN = 0b0001, TO_UP = 0b0010, TO_RIGHT = 0b0100, TO_LEFT = 0b1000;
const NOT_TO_DOWN = 0b1110, NOT_TO_UP = 0b1101, NOT_TO_RIGHT = 0b1011, NOT_TO_LEFT = 0b0111;

function resolve1(lines, debug) {
	let grid = parseInput(lines);
    
    let WIDTH = grid[0].length;
    let HEIGHT = grid.length;
    if (debug) print(grid);

    while (true) {
        let update = false;
        for (let y = 0; y < HEIGHT; y++) {
            for (let x = 0; x < WIDTH; x++) {
                if (debug) console.log("y", y, "x", x);
                if (grid[y][x] == 0) continue;
                if (NB_BITS[grid[y][x]] == 2) continue;
                let before = grid[y][x];

                // Deduction par soustraction
                let value = 0b1111;                
                if (y == 0 || (grid[y-1][x] & TO_DOWN) == 0) value &= NOT_TO_UP;
                if (y == HEIGHT-1 || (grid[y+1][x] & TO_UP) == 0) value &= NOT_TO_DOWN;
                if (x == 0 || (grid[y][x-1] & TO_RIGHT) == 0) value &= NOT_TO_LEFT;
                if (x == WIDTH-1 || (grid[y][x+1] & TO_LEFT) == 0) value &= NOT_TO_RIGHT;

                if (NB_BITS[value] == 2) {
                    grid[y][x] = value;
                } else {
                    // Déduction par addition
                    value = 0;                
                    if (y > 0        && NB_BITS[grid[y-1][x]] == 2 && (grid[y-1][x] & TO_DOWN) == TO_DOWN) value |= TO_UP;
                    if (y < HEIGHT-1 && NB_BITS[grid[y+1][x]] == 2 && (grid[y+1][x] & TO_UP) == TO_UP) value |= TO_DOWN;
                    if (x > 0        && NB_BITS[grid[y][x-1]] == 2 && (grid[y][x-1] & TO_RIGHT) == TO_RIGHT) value |= TO_LEFT;
                    if (x < WIDTH-1  && NB_BITS[grid[y][x+1]] == 2 && (grid[y][x+1] & TO_LEFT) == TO_LEFT) value |= TO_RIGHT;
                    if (NB_BITS[value] == 2) {
                        grid[y][x] = value;
                    }

                }
                
                if (before != grid[y][x]) {
                    update = true;
                    if (debug) print(grid);
                }
            }
        }
        if (!update) break;
    }
    
    let result = evaluate(grid);
    console.log("result", result)
    return result
}

function parseInput(lines) {
    return lines.map(line => {
        let arr = [];
        for (let c of line.trim().split("")) arr.push(CODE.indexOf(c));
        return arr;        
    });
}

function evaluate(grid) {
    let costs = new Array(16).fill(0);
    costs[VERTIC] = 2;
    costs[HORIZ] = 3;
    costs[F] = 5;
    costs[_7] = 7;            
    costs[L] = 11;    
    costs[J] = 13;

    let cost = 0;
    for (let y = 0; y < grid.length; y++) {
        for (let x = 0; x < grid[y].length; x++) {
            cost += costs[grid[y][x]] * (1 + y + (x * 1_000));
        }
    }
    return cost;
}

function print(grid) {
    console.log("grid:")
    for (let y = 0; y < grid.length; y++) {
        let line = "";
        for (let x = 0; x < grid[y].length; x++) {
            line += CODE[grid[y][x]];
        }
        console.log(line);
    }
    console.log("");
}

function resolve2(lines, debug) {
}

const fs = require('fs');
const YEAR = "2026"
const DAY = "09"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 290521) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 7958330233) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != -1) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != -1) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(from, to, step) {
	if (to == undefined) {
		to = from;
		from = 0;
	}
	if (step == undefined) step = 1;
		 
	let arr=[];
	for(let i=from;i<to;i+=step)arr.push(i);
	return arr;
}