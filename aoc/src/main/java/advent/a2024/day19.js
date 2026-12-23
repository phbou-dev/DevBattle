/*

Problème de programmation dynamique classique.

Exo 1:
Pour le résoudre on construit un tableau (dp) de booléen de la même taille que la chaine de caractère.
Un "true" à la "n-ième" position indique qu'il existe au moins une combinaison pour arriver jusqu'à
ce caractère.
On positionne dp[0] = true car on peut arriver à la première position (indice = 0).
Pour chaque position "n" de la chaine de caractères, si dp[n] == true, on voit si une pattern
correspond et si c'est ok alors on positionne dp[n + longueur de la pattern] = true;

On s'arrète si n + longueur de la pattern == longueur de la chaine.

Exo 2:
Identique à l'exo 1 mais le table dp contient le nb de combinaison pour arriver à ce caractère.
Quand une pattern correspond on fait dp[n + longueur de la pattern] += dp[n];
Le tableau dp fait un poste de plus que la longueur de la chaine pour recuillir le résultat final.

*/

function resolve1(lines, debug) {
    
    let avails = lines[0].trim().split(", ")
    if (debug) console.log("avails: ", avails)
    
    let result = 0;
    
    for (let i = 2; i < lines.length; i++) {
        let line = lines[i].trim()
        console.log("----- line: ", line, "len", line.length)
        
        let dp = Array(line.length).fill(false)
        dp[0] = true;
        
        top: for (let k = 0; k < line.length; k++) {
          if (dp[k]) {
            if (debug) console.log(" > k", k, "rest", line.substring(k))
            for (let avail of avails) {
              //if (debug) console.log("  > avail", avail)
               if (k + avail.length <= line.length) {
                 //if (debug) console.log("   >> avail", avail)
                 
                 let possible = true;
                 for (let j = 0; j < avail.length; j++) {
                   if (line[k + j] != avail[j]) {
                     possible = false;
                     break;
                   }
                 }
                 
                 if (possible) {
                   if (debug) console.log("    > possible")
                   // si on va au bout alors on sort c'est ok
                   if (k + avail.length == line.length) {
                     result++
                     console.log(" ***** OK. result", result, "last", avail, avail.length)
                     break top;
                   }
                   
                   dp[k + avail.length] = true;
                 }
                 
               }
            }
          }
        }
        
    }
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    
    let avails = lines[0].trim().split(", ")
    if (debug) console.log("avails: ", avails)
    
    let result = 0;
    
    for (let i = 2; i < lines.length; i++) {
        let line = lines[i].trim()
        console.log("----- line: ", line, "len", line.length)
        
        let dp = Array(line.length + 1).fill(0)
        dp[0] = 1;
        
        top: for (let k = 0; k < line.length; k++) {
          if (dp[k] > 0) {
            if (debug) console.log(" > k", k, "rest", line.substring(k))
            for (let avail of avails) {
              //if (debug) console.log("  > avail", avail)
               if (k + avail.length <= line.length) {
                 //if (debug) console.log("   >> avail", avail)
                 
                 let possible = true;
                 for (let j = 0; j < avail.length; j++) {
                   if (line[k + j] != avail[j]) {
                     possible = false;
                     break;
                   }
                 }
                 
                 if (possible) {
                   if (debug) console.log("    > possible")
                   dp[k + avail.length] += dp[k];
                 }
                 
               }
            }
          }
        }
        
        if (debug) console.log("    > combis", dp[line.length])
        result += dp[line.length]
    }
    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "19"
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

if (resolve1(linesSample, true) != 6) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(linesSample2, true) != 1) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 251) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 16) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 616957151871345) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");