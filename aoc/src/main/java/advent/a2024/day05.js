
function resolve1(lines, debug) {
    
    let afters = []
    let updates = []
    let part = 1;
    
    for (let line of lines) {
        line = line.trim();
        console.log("--line", line)
        
        if (line.length == 0) {
            part = 2;
        } else if (part == 1) {
            let [from, to] = line.split("|").map(Number)
            
            if (afters[from] == undefined) afters[from] = new Set()
            afters[from].add(to)
        } else {
            updates.push(line.split(",").map(Number))
            if (debug) console.log("-- ++++")
        }
    }
    
    let result = 0
    
    if (debug) console.log("updates", updates)
    
    for (let update of updates) {
        if (debug) console.log("-- update: ", update.join(","))
        
        let valid = true;
        for (let i = 0; i < update.length - 1; i++) {
            if (debug) console.log("  >", update[i], afters[update[i]], update[i+1])
            if (afters[update[i]] != undefined && afters[update[i]].has(update[i+1])) {
                if (debug) console.log("  > OK")
                // ok
            } else {
                valid = false;
                if (debug) console.log("  > ko")
                break;
            }
        }
        
        if (valid) {
            if (debug) console.log("> valid");
            result += update[update.length >> 1]
        }
    }
        
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    
    let afters = []
    let updates = []
    let part = 1;
    
    for (let line of lines) {
        line = line.trim();
        console.log("--line", line)
        
        if (line.length == 0) {
            part = 2;
        } else if (part == 1) {
            let [from, to] = line.split("|").map(Number)
            
            if (afters[from] == undefined) afters[from] = new Set()
            afters[from].add(to)
        } else {
            updates.push(line.split(",").map(Number))
            if (debug) console.log("-- ++++")
        }
    }
    
    let result = 0
    
    if (debug) console.log("updates", updates)
    
    for (let update of updates) {
        if (debug) console.log("-- update: ", update.join(","))
        
        let valid = true;
        for (let i = 0; i < update.length - 1; i++) {
            if (debug) console.log("  >", update[i], afters[update[i]], update[i+1])
            if (afters[update[i]] != undefined && afters[update[i]].has(update[i+1])) {
                if (debug) console.log("  > OK")
            } else {
                valid = false;
                if (debug) console.log("  > ko")
                break;
            }
        }
        
        if (valid) {
            if (debug) console.log("> valid");
        } else {
            let N = update.length
            let visited = Array(N).fill(false)
            let soluce = Array(N).fill(0)
            recurse(debug, afters, update, visited, soluce, 0, N)
            if (debug) console.log("soluce", soluce)
            result += soluce[update.length >> 1]
        }
    }
        
    console.log("result", result)
    return result
}

function recurse(debug, afters, update, visited, soluce, depth, N) {
    if (debug) console.log(".".repeat(depth+1), "recurse: soluce", soluce, "depth", depth)
    if (depth == N) return true
    
    let foundOne = false;
/*

    Solution avec un bloc spécifique au premier passage puis un bloc pour les suivants.
    Le code qui suit ne fait qu'un seul bloc.

    if (depth == 0) {
        for (let i = 0; i < N; i++) {
            //if (debug) console.log(".".repeat(depth+1), ">", update[i])
            if (afters[update[i]] != undefined) {
                if (debug) console.log(".".repeat(depth+1), ">", update[i])
                visited[i] = true
                soluce[depth] = update[i]
                foundOne = recurse(debug, afters, update, visited, soluce, depth + 1, N)
                visited[i] = false
                if (foundOne) break
            }            
        }
    } else {
        let prev = soluce[depth - 1]
        if (debug) console.log(".".repeat(depth+1), "- prev", prev)
        for (let i = 0; i < N; i++) {

            if (debug) console.log(".".repeat(depth+1), "?", !visited[i], afters[prev])
            if (!visited[i] && afters[prev] != undefined
                     && afters[prev].has(update[i])) {
                if (debug) console.log(".".repeat(depth+1), ">>", update[i])
                visited[i] = true
                soluce[depth] = update[i]
                foundOne = recurse(debug, afters, update, visited, soluce, depth + 1, N)
                visited[i] = false
                if (foundOne) break
            }            
        }

    }    
*/    

    let prev = soluce[depth - 1] // undefined if depth == 0
    if (debug) console.log(".".repeat(depth+1), "- prev", prev)
    for (let i = 0; i < N; i++) {

        if (debug) console.log(".".repeat(depth+1), "?", !visited[i], afters[prev])
        if (prev == undefined || (!visited[i] && afters[prev] != undefined
                 && afters[prev].has(update[i]))) {
            if (debug) console.log(".".repeat(depth+1), ">>", update[i])
            visited[i] = true
            soluce[depth] = update[i]
            foundOne = recurse(debug, afters, update, visited, soluce, depth + 1, N)
            visited[i] = false
            if (foundOne) break
        }
                    
    }

    return foundOne
} 

const fs = require('fs');
const YEAR = "2024"
const DAY = "05"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');


if (resolve1(linesSample, true) != 143) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 5948) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 123) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 3062) throw new Error("D")
console.log("exo 2 / jdd OK");
