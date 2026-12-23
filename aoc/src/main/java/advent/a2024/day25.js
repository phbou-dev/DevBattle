
function resolve1a(lines, debug) {
    
    const keys = []
    const locks = []
    
    for (let i = 0; i < lines.length; i += 8) {
        const values = Array(5).fill(0);
        
        if (lines[i][0] == "#") {
          if (debug) console.log("--lock");
          if (debug) for (let j = 0; j < 7; j++) console.log(">", lines[i + j]);
          for (let j = 1; j < 6; j++) {
            for (let k = 0; k < 5; k++) {
              if (lines[i + j][k] == "#") values[k] = j;
            }
          }
          if (debug) console.log("=", values.join(","));
          locks.push(values);
          
        } else {
          if (debug) console.log("--key");
          if (debug) for (let j = 0; j < 7; j++) console.log(">", lines[i + j]);
          for (let j = 1; j < 6; j++) {
            for (let k = 0; k < 5; k++) {
              if (lines[i + 6 - j][k] == "#") values[k] = j;
            }
          }
          if (debug) console.log("=", values.join(","));
          keys.push(values);          
        }
    }
    
    console.log("keys", keys.length)
    console.log("locks", locks.length)
    
    let result = 0
        
    for (let k of keys) {
      for (let l of locks) {
        let overlap = false;
        for (let i = 0; i < 5; i++) {
          if (l[i] + k[i] > 5) {
            overlap = true;
            break;
          }
        }
        if (!overlap) result++;  
      }
    }
    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "25"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1a(linesSample, true) != 3) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1a(lines, false) != 1) throw new Error("B")
console.log("exo 1 / jdd OK");

//if (resolve2(linesSample, true) != 1) throw new Error("C")
//console.log("exo 2 / sample OK");

//if (resolve2(lines, false) != 1) throw new Error("D")
//console.log("exo 2 / jdd OK");

console.timeEnd("traitement");