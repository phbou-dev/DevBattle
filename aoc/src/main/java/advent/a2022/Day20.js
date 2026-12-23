/*
On utilis e un tableau et la fonction splice.
Les nombre sont transformés en objet car il peut y avoir des doublons.
*/
function resolve1(lines, loop, factor, debug) {
    console.log("lines", lines.length);
    
    let origin = lines.map((x) => [Number(x)*factor]);
    let list = [...origin];   
    
    for (let i = 0; i < loop; i++) {
        for (let obj of origin) {
            let n = obj[0]
            if (n == 0) continue;
            if (debug) console.log("n", n, "list", list.join(", "));
            let pos = list.indexOf(obj);
            
            // On supprime le nombre de la liste
            list.splice(pos, 1);
            if (debug) console.log("> deleted> list", list.join(", "));
            
            // On l'ajoute à sa nouvelle position
            let newPos = pos + n;
            newPos = newPos % list.length;
            list.splice(newPos, 0, obj);
                    
            if (debug) console.log("> new list", list.join(", "));
        }
    }
    list = list.flat();
    
    let pos = list.indexOf(0);
    let pos1 = (pos + 1000) % list.length;
    let pos2 = (pos + 2000) % list.length;
    let pos3 = (pos + 3000) % list.length;
    
    console.log("> pos of zero", pos, "pos1", pos1, "pos2", pos2, "pos3", pos3);
    console.log("> values", list[pos], list[pos1], list[pos2], list[pos3]);
            
    let result = list[pos1] + list[pos2] + list[pos3];
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2022"
const DAY = "20"
let filePath = `../../../resources/a${YEAR}/input${DAY}a.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, 1, 1, true) != 3) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, 1, 1, false) != 8721) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve1(linesSample, 10, 811589153, true) != 1623178306) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve1(lines, 10, 811589153, false) != 831878881825) throw new Error("D")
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