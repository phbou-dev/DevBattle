const fs = require('fs');
const YEAR = "2022"
const DAY = "22"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');


if (resolve1(linesSample, true) != -1) throw new Error("A")
console.log("exo 1 / sample OK");

//if (resolve1(lines, false) != 1) throw new Error("A")
//console.log("exo 1 / jdd OK");
//
//if (resolve2(linesSample, true) != 1) throw new Error("A")
//console.log("exo 2 / sample OK");
//
//if (resolve2(lines, false) != 1) throw new Error("A")
//console.log("exo 2 / jdd OK");

function resolve1(lines, debug) {
    
    for (let line of lines) {
        
        console.log("--line", line)

    }
    
    let result = 0
    console.log("result", result)
    return result
}
