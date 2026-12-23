
// Voir le resolve1b qui est bien plus simple
function resolve1(lines, debug) {
    
    let height = lines.length;
    let width = lines[0].trim().length;
    console.log("height", height, "width", width)
    
    let result = 0
    for (let line of lines) {
        line = line.trim();
        console.log("--line", line)
        result += countXmas(line)
        result += countXmas(line.split("").reverse().join(""))
    }

    for (let x = 0; x < width; x++) {
        let line = "";
        for (let y = 0; y < height; y++) {
            //console.log("--char", lines[y][x], "y", y, "x", x)
            line += lines[y][x]
        }
        console.log("--col", line, "x", x)
        result += countXmas(line)
        result += countXmas(line.split("").reverse().join(""))
    }

    for (let i = 0; i < 2 * width; i++) {
        console.log("--diag", i)
        let line = "";
        for (let x = width; x >= - width; x--) {
            let y = -x;
            
            let x1 = x + i;
            let y1 = y;
            //console.log("> x1", x1, "y1", y1)
            
            if (x1 >= 0 && x1 < width && y1 >= 0 && y1 < height) {
                console.log("   > x1", x1, "y1", y1)
                line += lines[y1][x1];
            }
        }
        
        result += countXmas(line)
        result += countXmas(line.split("").reverse().join(""))
    }

    for (let i = 0; i < 2 * width; i++) {
        console.log("--diag2", i)
        let line = "";
        for (let x = - width; x <= width; x++) {
            let y = x + width;
            
            let x1 = x + i;
            let y1 = y;
            //console.log("> x1", x1, "y1", y1)
            
            if (x1 >= 0 && x1 < width && y1 >= 0 && y1 < height) {
                console.log("   > x1", x1, "y1", y1)
                line += lines[y1][x1];
            }
        }
        
        result += countXmas(line)
        result += countXmas(line.split("").reverse().join(""))
    }
    
    console.log("result", result)
    return result
}

function countXmas(line, debug) {
    let count = 0;
    for (let e of line.matchAll(/XMAS/g)) count++
    console.log("line", line, "count", count)
    return count
}

function resolve1b(lines, debug) {
    
    let VECTORS = [{x: -1, y: -1}, {x: 0, y: -1}, {x: 1, y: -1},
                   {x: -1, y:  0},                {x: 1, y:  0},
                   {x: -1, y:  1}, {x: 0, y:  1}, {x: 1, y:  1}];
    
    let height = lines.length;
    let width = lines[0].trim().length;
    console.log("height", height, "width", width)
    let result = 0

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {

            for (let v = 0; v < 8; v++) {
                    
                let figure = ""
                for (let i = 0; i < 4; i++) {
                    
                    let x1 = x + VECTORS[v].x * i; 
                    let y1 = y + VECTORS[v].y * i;
                    
                    if (x1 >= 0 && x1 < width && y1 >= 0 && y1 < height) {
                        figure += lines[y1][x1];
                    } else {
                        break
                    }
                }
                
                console.log(">>>> x", x, "y", y, "figure", figure)
                if (figure == "XMAS") {
                    result++;
                    console.log("  > OK")
                }
            }
            
        }
    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    
    let COORDS = [{x: -1, y: -1}, {x: 1, y: -1}, {x: 0, y: 0}, {x: -1, y: 1}, {x: 1, y: 1}];
    let CHARS = ["MMASS", "SSAMM", "MSAMS", "SMASM"];
    
    let height = lines.length;
    let width = lines[0].trim().length;
    console.log("height", height, "width", width)
    let result = 0

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {

            let figure = ""
            for (let i = 0; i < 5; i++) {
                
                let x1 = x + COORDS[i].x;
                let y1 = y + COORDS[i].y;
                
                if (x1 >= 0 && x1 < width && y1 >= 0 && y1 < height) {
                    figure += lines[y1][x1];
                } else {
                    break
                }
            }
            
            console.log(">>>> x", x, "y", y, "figure", figure, CHARS.indexOf(figure))
            if (CHARS.indexOf(figure) > -1) {
                result++;
                console.log("  > OK")
            }

        }
    }
    
    console.log("result", result)
    return result
}


const fs = require('fs');
const YEAR = "2024"
const DAY = "04"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');


if (resolve1(linesSample, true) != 18) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 2593) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve1b(linesSample, true) != 18) throw new Error("A2")
console.log("exo 1 / sample OK");

if (resolve1b(lines, false) != 2593) throw new Error("B2")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 9) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 1950) throw new Error("D")
console.log("exo 2 / jdd OK");
