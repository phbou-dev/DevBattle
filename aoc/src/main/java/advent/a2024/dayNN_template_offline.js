let fileContentSample = `line0
line1
line2`
let linesSample = fileContentSample.split('\n');

let fileContent = `line10
line11
line12`
let lines = fileContent.split('\n');

function resolve1(lines, debug) {
    
    for (let line of lines) {
        console.log("--line", line)
        //line = line.trim();

    }
    
    let result = -1
    console.log("result", result)
    return result
}

console.time("traitement");

if (resolve1(linesSample, true) != -1) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != -1) throw new Error("B")
console.log("exo 1 / jdd OK");

//if (resolve2(linesSample, true) != 1) throw new Error("C")
//console.log("exo 2 / sample OK");

//if (resolve2(lines, false) != 1) throw new Error("D")
//console.log("exo 2 / jdd OK");

console.timeEnd("traitement");
