
/*

Pour l'exo 2 voir la version java

*/

let DEBUG;

function resolve1(lines, debug) {
    DEBUG = debug;
    const adj = new Map()
    
    for (let line of lines) {
        console.log("--line", line)
        line = line.trim();
        let [a, b] = line.split("-")
        
        console.log("-- a", a, b)
        
        if (!adj.has(a)) adj.set(a, new Set());
        adj.get(a).add(b)
        
        if (!adj.has(b)) adj.set(b, new Set());
        adj.get(b).add(a)
    }
    
    const visited = new Set();
     
    for (let k of adj.keys()) {
      if (debug) console.log("try", k);
      if (k.startsWith("t")) {
        if (debug) console.log("> try", k);

        for (let a of adj.get(k).values()) {
          for (let b of adj.get(a).values()) {
            if (b != k && adj.get(b).has(k)) {
              let arr = [k, a, b];
              arr.sort();
              let id = arr.join(",")
              if (!visited.has(id)) {
                if (debug) console.log("  > found", id);
                visited.add(id);
              }
            }
          }
        }
        
      }
    }
    
    const result = visited.size;
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "23"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 7) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 1083) throw new Error("B")
console.log("exo 1 / jdd OK");

console.timeEnd("traitement");