
function resolve1(lines, debug) {

    let result = 0
        
    for (let line of lines) {
        console.log("--line", line)
        line = line.trim();
        let parts = line.split(": ")
        let value = parseInt(parts[0])
        
        let numbers = parts[1].split(" ").map(Number)
        let nbOp = numbers.length - 1
        
        let nbCombis = 2 ** nbOp
        
        let ok = false;
        for (let i = 0; i < nbCombis; i++) {
            let v = i
            let value2 = numbers[0]
            
            for (let j = 0; j < nbOp; j++) {
                if ((v & 0b1) == 0) value2 += numbers[j + 1];
                else value2 *= numbers[j + 1];
                v = v >> 1
            }
            if (debug) console.log(" > value2", value2)
            
            if (value == value2) {
                console.log("   > OK", "value2", value2)
                ok = true;
                break;
            }
        }
        
        if (ok) result += value;

    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {

    let result = 0
        
    for (let line of lines) {
        console.log("--line", line)
        line = line.trim();
        let parts = line.split(": ")
        let value = parseInt(parts[0])
        
        let numbers = parts[1].split(" ").map(Number)
        let nbOp = numbers.length - 1
        
        let nbCombis = 3 ** nbOp
        
        let ok = false;
        for (let i = 0; i < nbCombis; i++) {
            if (debug) console.log(">>")
            let v = i // Vecteur binaire des opérateurs
            let value2 = numbers[0]
            
            for (let j = 0; j < nbOp; j++) {
                let op = v % 3
                if (op == 0) {
                    value2 += numbers[j + 1];
                } else if (op == 1) {
                    value2 *= numbers[j + 1];
                } else {
                    value2 = parseInt(("" + value2) + ("" + numbers[j + 1]))
                }
                if (value2 > value) break; // Optimisation : fait gagner 10% de temps
                v = Math.trunc(v / 3)
            }
            if (debug) console.log(" > value2", value2)
            
            if (value == value2) {
                console.log("   > OK", "value2", value2)
                ok = true;
                break;
            }
        }
        
        if (ok) result += value;

    }
    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "07"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 3749) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 21572148763543) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 11387) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 581941094529163) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");
