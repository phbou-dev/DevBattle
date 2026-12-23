const fs = require('fs');
const YEAR = "2022"
const DAY = "25"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

if (toSnafu(0) != "0") throw new Error("A")
if (toSnafu(1) != "1") throw new Error("A")
if (toSnafu(2) != "2") throw new Error("A")
if (toSnafu(3) != "1=") throw new Error("A")
if (toSnafu(4) != "1-") throw new Error("A")
if (toSnafu(5) != "10") throw new Error("A")
if (toSnafu(6) != "11") throw new Error("A")
if (toSnafu(7) != "12") throw new Error("A")
if (toSnafu(8) != "2=") throw new Error("A")
if (toSnafu(9) != "2-") throw new Error("A")
if (toSnafu(10) != "20") throw new Error("A")
if (toSnafu(15) != "1=0") throw new Error("A")
if (toSnafu(20) != "1-0") throw new Error("A")
if (toSnafu(2022) != "1=11-2") throw new Error("A")
if (toSnafu(12345) != "1-0---0") throw new Error("A")
if (toSnafu(314159265) != "1121-1110-1=0") throw new Error("A")

if (fromSnafu("1=-0-2") != 1747) throw new Error("A")


if (resolve1(linesSample, true) != "2=-1=0") throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != "2=0-2-1-0=20-01-2-20") throw new Error("A")
console.log("exo 1 / jdd OK");

//if (resolve2(linesSample, true) != 1) throw new Error("A")
//console.log("exo 2 / sample OK");
//
//if (resolve2(lines, false) != 1) throw new Error("A")
//console.log("exo 2 / jdd OK");

function resolve1(lines, debug) {
    
    let sum = 0;
    for (let line of lines) {
        
        console.log("--line", line)
        sum += fromSnafu(line.trim())

    }
    
    let result = toSnafu(sum)
    console.log("result", result)
    return result
}

function toSnafu(n) {
    if (n == 0) return "0"
    let snafu = ""

    while (n > 0) {
        let rest = n % 5;
        
        switch (rest) {
            case 0:
                snafu = "0" + snafu
                break;
            case 1:
                snafu = "1" + snafu
                n -= 1
                break;
            case 2:
                snafu = "2" + snafu
                n -= 2
                break;
            case 3:
                snafu = "=" + snafu
                n += 2
                break;
            case 4:
                snafu = "-" + snafu
                n += 1
                break;
        }
        
        n = n / 5
    }
    return snafu
} 


function fromSnafu(snafu) {
    let n = 0
    let w = 1
    let ufans = snafu.split("").reverse();
    
    for (let c of ufans) {
        
        switch (c) {
            case "1":
                n += w
                break;
            case "2":
                n += 2 * w
                break;
            case "=":
                n += -2 * w
                break;
            case "-":
                n += -1 * w
                break;
        }
        
        w *= 5
    }
    return n
}
