const fs = require('fs');
const YEAR = "2022"
const DAY = "23"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample1.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample1 = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}-sample2.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample2 = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');


if (resolve1(linesSample1, 10, true).nbSpaces != 25) throw new Error("A")
console.log("exo 1 / sample1 OK");

if (resolve1(linesSample2, 10, true).nbSpaces != 110) throw new Error("B")
console.log("exo 1 / sample2 OK");

if (resolve1(lines, 10, false).nbSpaces != 3788) throw new Error("C")
console.log("exo 1 / jdd OK");

if (resolve1(linesSample1, 10, true).round != 4) throw new Error("D")
console.log("exo 2 / sample1 OK");

if (resolve1(linesSample2, 30, true).round != 20) throw new Error("D")
console.log("exo 2 / sample2 OK");

if (resolve1(lines, 300_000, false).round != 921) throw new Error("E")
console.log("exo 2 / jdd OK");

function resolve1(lines, nbRoundsMax, debug) {
    //              0:N          1:NE         2:E,      3:SE       4:S        5:SW         6:W       7:NW
    let VECTORS = [{x:0, y:-1},{x:1, y:-1},{x:1, y:0},{x:1, y:1},{x:0, y:1},{x:-1, y:1},{x:-1, y:0},{x:-1, y:-1}]
    
    let DIRS = [[7, 0, 1], [3, 4, 5], [5, 6, 7], [1, 2, 3]];
    
    let elves = []
    for (let y = 0; y < lines.length; y++) {
        let line = lines[y].trim();        
        console.log("--line", line)
        for (let x = 0; x < line.length; x++) {
            if (line[x] == "#") elves.push({x: x, y: y})
        }
    }
    if (debug) console.log("elves", elves)
    
    let round = 1
    
    for (; round <= nbRoundsMax; round++) {
        console.log("------------- round", round)
        
        // First : propose a target
        
        let proposals = []
        let noMoves = true;
        for (let e of elves) {
            if (debug) console.log("---- e", e)
                                
            // Check if a elves is around
            let free = true
            for (let v = 0; v < 8; v++) {
                let x1 = VECTORS[v].x + e.x
                let y1 = VECTORS[v].y + e.y
                if (findElve(elves, x1, y1) != undefined) {
                    free = false
                }
            }
            if (free) {
                if (debug) console.log("> no move")
                continue
            }
            noMoves = false;

            for (let dir = 0; dir < 4; dir++) {
                let realDir = (round - 1 + dir) % 4;
                if (debug) console.log(" > dir", dir, "realDir", realDir)
                
                let freeSpace = true;
                for (let i of [0, 1, 2]) {
                    let x1 = VECTORS[DIRS[realDir][i]].x + e.x
                    let y1 = VECTORS[DIRS[realDir][i]].y + e.y
                    if (findElve(elves, x1, y1) != undefined) {
                        freeSpace = false
                        break;
                    }
                }
                
                if (freeSpace) {
                    let x1 = VECTORS[DIRS[realDir][1]].x + e.x
                    let y1 = VECTORS[DIRS[realDir][1]].y + e.y
                    let key = "" + x1 + ";" + y1;
                    if (proposals[key] == undefined) {
                        proposals[key] = [e];
                    } else {
                        proposals[key].push(e);
                    }
                    if (debug) console.log(" > propose", key, "proposals", proposals[key])
                    break;
                }
            }
        }
        
        if (noMoves) {
            console.log("No more move at round", proposals)
            break
        }
        
        // Secondly : go to the target
        
        for (let key in proposals) {
            let proposal = proposals[key]
            if (debug) console.log("proposal", proposals[key])
            if (proposal.length == 1) {
                let [x, y] = key.split(";").map(Number)
                let elve = proposal[0]
                elve.x = x
                elve.y = y
                if (debug) console.log("> move", elve)
            }
        }
        
        printElves(elves)
    }
    
    //printElves(elves)
    
    let perimeter = getPerimeter(elves)
    let nbLines = perimeter.max_y - perimeter.min_y + 1
    let nbCols = perimeter.max_x - perimeter.min_x + 1
    
    let nbSpaces = (nbLines * nbCols) - elves.length
    console.log("nbSpaces", nbSpaces, "nbLines", nbLines, "nbCols", nbCols)
    
    let result = {nbSpaces: nbSpaces, round: round}
    console.log("result", result)
    
    return result    
}

function findElve(elves, x, y) {
    for (let e of elves) if (e.x == x && e.y == y) return e;
}

function getPerimeter(elves) {
    let result = {min_x: 999_999, max_x: -999_999, min_y: 999_999, max_y: -999_999}
    for (let e of elves) {
        if (e.x < result.min_x) result.min_x = e.x
        if (e.x > result.max_x) result.max_x = e.x
        if (e.y < result.min_y) result.min_y = e.y
        if (e.y > result.max_y) result.max_y = e.y
    }
    return result
}

function printElves(elves) {
    let perimeter = getPerimeter(elves)
    let height = perimeter.max_y - perimeter.min_y + 3
    let width = perimeter.max_x - perimeter.min_x + 3
    
    let lines = Array(height)
    for (let y = 0; y < height; y++) lines[y] = Array(width).fill(".")
    
    for (let e of elves) lines[e.y - perimeter.min_y + 1][e.x - perimeter.min_x + 1] = "#"
     
    for (let y = 0; y < height; y++) console.log(lines[y].join(""))
}
