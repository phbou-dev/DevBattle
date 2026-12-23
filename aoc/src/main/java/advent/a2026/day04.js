

// Deprecated : la fonction a été optimisée par la suite. 
function resolve1V1(lines, debug) {
	lines = lines.map(line => line.trim());
    
    let result = 0;
    
    for (let line of lines) {
        if (debug) console.log("--line", line);

        // On fait une Map avec pour chaque caractère, la liste des emplacements dans le code barre.
                
        let map = new Map();

        for (let i = 0; i < line.length; i++) {
            let c = line[i];
            if (c == "?") continue;
            if (map.has(c)) {
                map.get(c).push(i);
            } else {
                map.set(c, [i]);
            }            
        }
        if (debug) console.log("map", map);
        
        // Cas simple ou il n'y a qu'un caractère ou uniquement des "?".
         
        if (map.size <= 1) {
            if (debug) console.log(">>> 1");
            result++;
            continue;
        }
        
        // On teste toutes les tailles possibles de la solution
        
        for (let test = map.size; test <= line.length; test++) {
            
            // Toutes les solutions de taille inférieure à la taille de la ligne ont été testées sans succès.
            // La solution de taille égale à la taille de la ligne est obligatoirement bonne
            if (test == line.length) { 
                if (debug) console.log(">>>> forced", test);
                result += test;
                break;   
            }
                        
            if (debug) console.log("> test", test);
            let soluce = line.substring(0, test).split("");
            
            let isMatching = true;
            for (const [c, positions] of map) {

                for (let i = 0; i < positions.length; i++) {
                    let incr = positions[i] % test;
                    if (soluce[incr] != '?' && soluce[incr] != c) {
                        isMatching = false;
                        break;
                    }
                    soluce[incr]= c;
                }

                if (!isMatching) break;  
            }
            if (isMatching) {
                if (debug) console.log(">>>>", test, "soluce", soluce.join(""));
                result += test;
                break;                
            }
        }
        
    }
    
    console.log("result", result)
    return result
}

function resolve1(lines, debug) {
    lines = lines.map(line => line.trim());
    
    let result = 0;
    
    for (let line of lines) {
        if (debug) console.log("--line", line);
        
        let soluceLength = line.length; // By default est toujours valable
        let soluce;

        // On teste toutes les tailles possibles de la solution        
        for (let test = 1; test < line.length; test++) {
            if (debug) console.log("> test", test);
            soluce = line.substring(0, test).split("");
            
            let isMatching = true;

            // On va balayer le reste de la chaine pour voir si la solution est compatible
            for (let i = test; i < line.length; i++) {
                if (line[i] == '?') continue;
                let pos = i % test;
                //if (debug) console.log("  > i", i, "pos", pos, "line[i]", line[i], "soluce", soluce.join(""));
                if (soluce[pos] != '?' && soluce[pos] != line[i]) {
                    isMatching = false;
                    //if (debug) console.log("    > break");
                    break;
                }
                soluce[pos]= line[i];
            }

            if (isMatching) {
                soluceLength = test;
                break;
            }
        }
        
        if (debug) console.log(">>>", soluceLength, "soluce", soluce.join(""));
        result += soluceLength;
    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    lines = lines.map(line => line.trim());

    let oneLine = "";

    for (let line of lines) oneLine += line;
    let result = resolve1([oneLine], debug);        
        
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2026"
const DAY = "04"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-inputa2.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let linesA2 = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 16) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 8041) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesA2, true) != 16) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 1601) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(from, to, step) {
	if (to == undefined) {
		to = from;
		from = 0;
	}
	if (step == undefined) step = 1;
		 
	let arr=[];
	for(let i=from;i<to;i+=step)arr.push(i);
	return arr;
}