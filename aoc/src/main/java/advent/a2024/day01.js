const fs = require('fs');
const YEAR = "2024"
const DAY = "01"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

// 8h17
if (resolve1(linesSample, true) != 11) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 1651298) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 31) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 21306195) throw new Error("D")
console.log("exo 2 / jdd OK");

function resolve1(lines, debug) {
    
    let left = []
    let right = []
    for (let line of lines) {
        console.log("--line", line)
        let splits = line.split("   ").map(Number)
        left.push(splits[0])
        right.push(splits[1])
    }

    left.sort((a, b) => a - b)
    right.sort((a, b) => a - b)
    
    let sum = 0;
    for (let i = 0; i < lines.length; i++) {
        console.log(">", left[i], right[i])
        sum += Math.abs(left[i] - right[i])
    }
    
    let result = sum
    console.log("result", result)
    return result
}


function resolve2(lines, debug) {
    
    let left = []
    let right = []
    for (let line of lines) {
        console.log("--line", line)
        let splits = line.split("   ").map(Number)
        left.push(splits[0])

        if (right[splits[1]] == undefined) {
            right[splits[1]] = 0
        }
        right[splits[1]]++;
    }
    
    let sum = 0;
    for (let i = 0; i < lines.length; i++) {
        console.log(">", left[i], right[left[i]])
        if (right[left[i]] != undefined) sum += left[i] * right[left[i]]
    }
    
    let result = sum
    console.log("result", result)
    return result
}
