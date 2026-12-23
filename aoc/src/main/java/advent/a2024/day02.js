
function resolve1(lines, debug) {
    
    let result = 0
    for (let line of lines) {
        console.log("--line", line)
        
        let nbs = line.split(" ").map(Number)
        if (isSafe(nbs)) result++

    }
    
    console.log("result", result)
    return result
}

function isSafe(nbs) {
    let bad = false
    let asc = 0
    let desc = 0
    for (let i = 1; i < nbs.length; i++) {
        if (nbs[i-1] < nbs[i]) {
            console.log(" > desc")
            asc = 1
        } else if (nbs[i-1] > nbs[i]) {
            console.log(" > desc")
            desc = 1
        } else {
            console.log(" > ==")
            desc = 1
        }
        if (Math.abs(nbs[i-1] - nbs[i]) < 1 || Math.abs(nbs[i-1] - nbs[i]) > 3) {
            bad = true
            break
        }
    }
    if (bad || (asc == desc)) {
        // bad
        console.log(" > bad", bad, asc, desc)
        return false
    } else {
        console.log(" > safe", bad, asc, desc)
        return true
    }    
}

function resolve2(lines, debug) {
    
    let sum = 0
    for (let line of lines) {
        console.log("--line", line)
        
        let nbs = line.split(" ").map(Number)
        
        if (isSafe(nbs)) {
            sum++
            console.log(" > safe")
        } else {
            
            let finallySafe = false
            for (let j = 0; j < nbs.length; j++) {
                let nbsClone = [...nbs]
                nbsClone.splice(j, 1)
                if (isSafe(nbsClone)) {
                    console.log(" > safe if delete", j)
                    finallySafe = true
                    break;
                } 
            }
            
            if (finallySafe) {
                console.log(" > safe")
                sum++
            } else {
                console.log(" > bad")
            }
        }

    }
    
    let result = sum
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "02"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');


if (resolve1(linesSample, true) != 2) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 334) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 4) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 400) throw new Error("D")
console.log("exo 2 / jdd OK");
