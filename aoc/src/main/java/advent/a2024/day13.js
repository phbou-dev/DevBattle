
/*
Exo 1 :
Combinatoire simple avec 2 boucles imbriqués.

Exo 2 :
En réalité le problème est une équation à 2 inconnus classiques.
*/

function resolve1(lines, debug) {

    let result = 0
        
    for (let i = 0; i < lines.length; i += 4) {
        console.log("--line1", lines[i])
        console.log("--line2", lines[i + 1])
        console.log("--line3", lines[i + 2])
        
        let l1 = [...lines[i].matchAll(/Button A: X\+(\d+), Y\+(\d+)/g)][0]
        let [ax, ay] = l1.slice(1, 3).map(Number)
        
        let l2 = [...lines[i + 1].matchAll(/Button B: X\+(\d+), Y\+(\d+)/g)][0]
        let [bx, by] = l2.slice(1, 3)
        
        let l3 = [...lines[i + 2].matchAll(/Prize: X=(\d+), Y=(\d+)/g)][0]
        let [X, Y] = l3.slice(1, 3)
        
        console.log("ax", ax, "ay", ay, "bx", bx, "by", by, "X", X, "Y", Y)
        
        let found = false;
        let min = 999_999_999;
        
        top: for (let i = 1; i <= 100; i++) {
          let x_value = bx * i
          let y_value = by * i
          if (x_value > X || y_value > Y) break;

          for (let j = 1; j <= 100; j++) {
            if ((x_value + ax * j) == X && (y_value + ay * j) == Y) {
              min = Math.min(min, i + 3 * j); 
              found = true;  
              console.log("> A", j, "B", i)
            }
            
            if ((x_value + ax * j) > X || (y_value + ay * j) > Y) break;
            
          }
                    
        }
        
        if (found) result += min;
        
    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, add, debug) {

    let result = 0
        
    for (let i = 0; i < lines.length; i += 4) {
        console.log("--line1", lines[i])
        console.log("--line2", lines[i + 1])
        console.log("--line3", lines[i + 2])
        
        let l1 = [...lines[i].matchAll(/Button A: X\+(\d+), Y\+(\d+)/g)][0]
        let [ax, ay] = l1.slice(1, 3).map(Number)
        
        let l2 = [...lines[i + 1].matchAll(/Button B: X\+(\d+), Y\+(\d+)/g)][0]
        let [bx, by] = l2.slice(1, 3).map(Number)
        
        let l3 = [...lines[i + 2].matchAll(/Prize: X=(\d+), Y=(\d+)/g)][0]
        let [X, Y] = l3.slice(1, 3).map(Number)
        
        X += add;
        Y += add;
        
        console.log("ax", ax, "ay", ay, "bx", bx, "by", by, "X", X, "Y", Y)  
        
        let B = ((ay * X) - (ax * Y)) / ((bx * ay) - (by * ax))
        console.log("B", B)
        
        let A = (X - (bx * B)) / ax
        console.log("A", A)    
            
        if (Math.trunc(A) == A && Math.trunc(B) == B) result += A * 3 + B;
        
    }
    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "13"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 480) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 36250) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, 0, true) != 480) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve2(lines, 0, false) != 36250) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(lines, 10000000000000, false) != 83232379451012) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");