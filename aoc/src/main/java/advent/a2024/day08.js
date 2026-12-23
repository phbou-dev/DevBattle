
function resolve1(lines, debug) {

    const W = lines[0].trim().length;
    const H = lines.length

    let antennasByFreq = []
        
    for (let y = 0; y < H; y++) {
        let line = lines[y]
        console.log("--line", line)
        line = line.trim();
        
        for (let x = 0; x < W; x++) {
            if (line[x] != '.') {
                let f = line[x]
                if (antennasByFreq[f] == undefined) antennasByFreq[f] = []
                antennasByFreq[f].push({x: x, y: y})
            }
        }
    }
    
    let antinodes = new Set()
        
    for (let f in antennasByFreq) {
        let antennas = antennasByFreq[f]
        let n = antennas.length
        console.log("--f", f, "=", antennas)
        
        for (let i = 0; i < n - 1; i++) {
            for (let j = i + 1; j < n; j++) {
                let x_vector = antennas[j].x - antennas[i].x;
                let y_vector = antennas[j].y - antennas[i].y;
                
                let x, y;
                
                x = antennas[i].x - x_vector
                y = antennas[i].y - y_vector
                if (x >= 0 && x < W && y >= 0 && y < H) {
                    console.log(" > x", x, "y", y)
                    antinodes.add(y * W + x)
                } 

                x = antennas[j].x + x_vector
                y = antennas[j].y + y_vector
                if (x >= 0 && x < W && y >= 0 && y < H) {
                    console.log(" > x", x, "y", y)
                    antinodes.add(y * W + x)
                } 
            }   
        }
    }
 
    let result = antinodes.size
   
    console.log("result", result)
    return result
}


function resolve2(lines, debug) {

    const W = lines[0].trim().length;
    const H = lines.length

    let antennasByFreq = []
    
    let antinodes = new Set()
            
    for (let y = 0; y < H; y++) {
        let line = lines[y]
        console.log("--line", line)
        line = line.trim();
        
        for (let x = 0; x < W; x++) {
            if (line[x] != '.') {
                let f = line[x]
                if (antennasByFreq[f] == undefined) antennasByFreq[f] = []
                antennasByFreq[f].push({x: x, y: y})
                antinodes.add(y * W + x)
            }
        }
    }
        
    for (let f in antennasByFreq) {
        let antennas = antennasByFreq[f]
        let n = antennas.length
        console.log("--f", f, "=", antennas)
        
        for (let i = 0; i < n - 1; i++) {
            for (let j = i + 1; j < n; j++) {
                let x_vector = antennas[j].x - antennas[i].x;
                let y_vector = antennas[j].y - antennas[i].y;
                
                let x, y;
                
                let k = 1
                while (true) {
                    x = antennas[i].x - x_vector * k
                    y = antennas[i].y - y_vector * k
                    if (!(x >= 0 && x < W && y >= 0 && y < H)) break;

                    console.log(" > x", x, "y", y)
                    antinodes.add(y * W + x)
                    k++ 
                }
                
                k = 1
                while (true) {
                    x = antennas[j].x + x_vector * k
                    y = antennas[j].y + y_vector * k
                    if (!(x >= 0 && x < W && y >= 0 && y < H)) break;

                    console.log(" > x", x, "y", y)
                    antinodes.add(y * W + x)
                    k++ 
                }
            }   
        }
    }
 
    let result = antinodes.size
   
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "08"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}-sample2.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample2 = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 14) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 252) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample2, true) != 9) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(linesSample, true) != 34) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 839) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");