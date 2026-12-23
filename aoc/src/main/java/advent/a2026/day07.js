
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
        
    const regexAt = /^(\w+) is at (\d+),(\d+)$/g
    const regexFrom = /^(\w+) is (\S+),(\S+) from (\w+)$/g
    const regexBetween = /^(\w+) is between (\w+) and (\w+)$/g
    
    let points = new Map();
    for (let line of lines) {
        if (debug) console.log("--line", line);
        if (line.match(regexAt)) {
            let groups = [...line.matchAll(regexAt)][0];
            let [id, x, y] = groups.slice(1, 4)
            console.log("line AT: id", id, "x", x, "y", y)
            points.set(id, {type: "AT", x: parseInt(x), y: parseInt(y)});
        } else if (line.match(regexFrom)) {
            let groups = [...line.matchAll(regexFrom)][0];
            let [id, dx, dy, from] = groups.slice(1, 5)
            console.log("line FROM: id", id, "dx", dx, "dy", dy, "from", from);
            points.set(id, {type: "FROM", x: undefined, dx, dy, children: [from]});
        } else if (line.match(regexBetween)) {
            let groups = [...line.matchAll(regexBetween)][0];
            let [id, c1, c2] = groups.slice(1, 4)
            console.log("line BETWEEN: id", id, "c1", c1, "c2", c2);
            points.set(id, {type: "BETWEEN", x: undefined, children: [c1, c2]});
        } else {
            console.log("line:", line);
            throw new Error("Invalid Line")
        }
        
    }
    
    let shovelPoint = recurse(points, "SHOVEL", debug);    
    
    let result = "" + shovelPoint.x + "," + shovelPoint.y;
    console.log("result", result)
    return result
}

function recurse(points, id, debug) {
    if (debug) console.log("recurse:", id);
    let point = points.get(id);
    if (debug) console.log("> point", point);
    let undef = (point.x == undefined);
    if (debug) console.log(">> ", undef, (point.x == undefined), (point.type == undefined));
        
    if (undef) {
        if (point.type == "FROM") {
            let pointFrom = recurse(points, point.children[0], debug);
            point.x = eval("" + pointFrom.x + point.dx);
            point.y = eval("" + pointFrom.y + point.dy);
        }
        if (point.type == "BETWEEN") {
            let point1 = recurse(points, point.children[0], debug);
            let point2 = recurse(points, point.children[1], debug);
            point.x = Math.floor((point1.x + point2.x) / 2);
            point.y = Math.floor((point1.y + point2.y) / 2);
        }
    }
    return {x: point.x, y: point.y};
}

function resolve2(lines, targetValue, debug) {
    /*
    Après ajout parrallèlépipède : coords found: 373 + synonyms: 101 = 474 vs points count: 773, target: { value: 'GHRCRD' }
    */
   
    lines = lines.map(line => line.trim());
    let target = {value: targetValue}
        
    const regexAt = /^(\w+) is at (\d+),(\d+)$/g
    const regexFrom = /^(\w+) is (\S+),(\S+) from (\w+)$/g
    const regexBetween = /^(\w+) is between (\w+) and (\w+)$/g
    
    let deletedPoints = new Set();
    let knownCoords = new Map();
    let instrs = [];
    
    for (let line of lines) {
        if (debug) console.log("--line", line);
        if (line.match(regexAt)) {
            let groups = [...line.matchAll(regexAt)][0];
            let [id, x, y] = groups.slice(1, 4)
            if (knownCoords.has(id)) console.log("*** point en double", id);
            if (debug) console.log("line AT: id", id, "x", x, "y", y)
   
            knownCoords.set(id, {x: parseInt(x), y: parseInt(y)});
        
        } else if (line.match(regexFrom)) {
            let groups = [...line.matchAll(regexFrom)][0];
            let [id, dx, dy, from] = groups.slice(1, 5)
            if (debug) console.log("line FROM: id", id, "dx", dx, "dy", dy, "from", from);
            
            instrs.push({id, type: "FROM", dx: parseInt(dx), dy: parseInt(dy), from});
        
        } else if (line.match(regexBetween)) {
            let groups = [...line.matchAll(regexBetween)][0];
            let [id, c1, c2] = groups.slice(1, 4)
            if (debug) console.log("line BETWEEN: id", id, "c1", c1, "c2", c2);
            
            instrs.push({id, type: "BETWEEN", children: [c1, c2]});
            
        } else {
            console.log("line:", line);
            throw new Error("Invalid Line")
        }
        
    }
    console.log("points", countPoints(instrs, debug));
    
    let newInstrs;
    let iteration = 0;
    let loopsWithNoUpdates = 0;
    
    while (!knownCoords.has(target.value)) {
        iteration++;
        if (debug) console.log("------- iteration", iteration, "target", target);
        
        findSynonyms(instrs, knownCoords, deletedPoints, target, debug);
        correspondingFromAndBetween(instrs)
        findParrallelepipedes(instrs, knownCoords, debug)

        newInstrs = [];
        let updated = 0; 
        
        for (let instr of instrs) {
            if (debug) console.log("-- instruction", instr);
            
            if (instr.type == "FROM") {
                if (knownCoords.has(instr.id) && knownCoords.has(instr.from)) {
                    if (debug) console.log("  > both known, nothing to do");
                    // both known, nothing to do
                } else if (knownCoords.has(instr.id) && !knownCoords.has(instr.from)) {
                    let point = knownCoords.get(instr.id);
                    let x = point.x - instr.dx;
                    let y = point.y - instr.dy;
                    knownCoords.set(instr.from, {x, y});
                    updated++;
                    if (debug) console.log("  > Heuristic F1 reverse FROM > set id", instr.from, {x, y}, "/", point);
                } else if (!knownCoords.has(instr.id) && knownCoords.has(instr.from)) {
                    let pointFrom = knownCoords.get(instr.from);
                    let x = pointFrom.x + instr.dx;
                    let y = pointFrom.y + instr.dy;
                    knownCoords.set(instr.id, {x, y});
                    updated++;
                    if (debug) console.log("  > Heuristic F2 FROM set id", instr.from, {x, y}, "/", pointFrom);
                } else {
                    if (debug) console.log("  > from", knownCoords.get(instr.from), "to", knownCoords.get(instr.id));
                    newInstrs.push(instr);
                }

            }
            
            if (instr.type == "BETWEEN") {
                if (knownCoords.has(instr.id) && knownCoords.has(instr.children[0]) && knownCoords.has(instr.children[1])) {
                    if (debug) console.log("  > all known, nothing to do");
                    // all known, nothing to do
                    
                } else if (!knownCoords.has(instr.id) && knownCoords.has(instr.children[0]) && knownCoords.has(instr.children[1])) {
                    let point1 = knownCoords.get(instr.children[0]);
                    let point2 = knownCoords.get(instr.children[1]);
                    let x = Math.floor((point1.x + point2.x) / 2);
                    let y = Math.floor((point1.y + point2.y) / 2);
                    knownCoords.set(instr.id, {x, y});
                    updated++;
                    if (debug) console.log("  > Heuristic B1 set id", instr.id, {x, y});
                                        
                } else if (knownCoords.has(instr.id) && knownCoords.has(instr.children[0]) && !knownCoords.has(instr.children[1])) {
                    let point1 = knownCoords.get(instr.id);
                    let point2 = knownCoords.get(instr.children[0]);
                    let dx = point1.x - point2.x;
                    let dy = point1.y - point2.y;
                    let x = point1.x + dx;
                    let y = point1.y + dy;
                    knownCoords.set(instr.children[1], {x, y});
                    updated++;
                    if (debug) console.log("  > Heuristic B2 set id", instr.children[1], {x, y});
                                        
                } else if (knownCoords.has(instr.id) && !knownCoords.has(instr.children[0]) && knownCoords.has(instr.children[1])) {
                    let point1 = knownCoords.get(instr.id);
                    let point2 = knownCoords.get(instr.children[1]);
                    let dx = point1.x - point2.x;
                    let dy = point1.y - point2.y;
                    let x = point1.x + dx;
                    let y = point1.y + dy;
                    knownCoords.set(instr.children[0], {x, y});
                    updated++;
                    if (debug) console.log("  > Heuristic B3 set id", instr.children[0], {x, y});
                } else {
                    if (debug) console.log("  > id=", knownCoords.get(instr.id), "/", knownCoords.get(instr.children[0]), "-", knownCoords.get(instr.children[1]));
                    newInstrs.push(instr);
                }                    
            }
            
        }
        
        if (updated > 0) {
            loopsWithNoUpdates = 0;
        } else {
            loopsWithNoUpdates++;
        }
        if (updated == 0 && loopsWithNoUpdates > 5) {
            console.log("key;x;y");
            knownCoords.forEach((v, k) => console.log("" + k + ";" + v.x + ";" + v.y));
            newInstrs.forEach(instr => console.log("newInstrs:", instr))
            console.log("No updates in loop. coords found: " + knownCoords.size);
            console.log("+ synonyms: " + deletedPoints.size, "=", knownCoords.size + deletedPoints.size);
            console.log("vs points count: " + countPoints(instrs, debug));
            console.log("target:", target);
            throw new Error("No updates in loop. found: " + knownCoords.size);
        } else {
            console.log("No updates in loop. coords found: " + knownCoords.size);
        }
        //instrs = newInstrs;
    }
    let point = knownCoords.get(target.value);
    let result = "" + point.x + "," + point.y;
    console.log("result", result)
    return result
}

function countPoints(instrs, debug) {
    let points = new Set();
    instrs.forEach(instr => {
        points.add(instr.id);
        if (instr.type == "FROM") points.add(instr.from);
        if (instr.type == "BETWEEN") points.add(instr.children[0]).add(instr.children[1]);
    });
    return points.size 
}

function findSynonyms(instrs, knownCoords, deletedPoints, target, debug) {
    if (debug) console.log("--------- findSynonyms");
    
    while (true) {
        let synonym = findASynonym(instrs, knownCoords, debug);
        if (synonym == undefined) break;
             
        if (knownCoords.has(synonym[1]) && !knownCoords.has(synonym[0])) {
            synonym = [synonym[1], synonym[0]];
            if (debug) console.log("  > reverse synonym because", synonym[1], "is known =>", synonym);
        }
        replaceSynonym(instrs, knownCoords, deletedPoints, synonym, debug);
        if (synonym[1] == target.value) {
            console.log("TARGET", target.value);
            target.value = synonym[0];
            console.log("replace by", target.value);
        }
    }
        
}

function findASynonym(instrs, knownCoords, debug) {
    
    // Look for synonyms in knownCoords
    
    let keys = [...knownCoords.keys()]
    
    for (let i = 0; i < keys.length - 1; i++) {
        for (let j = i+1; j < keys.length; j++) {
            if (i == j)  continue;
            let value1 = knownCoords.get(keys[i]);
            let value2 = knownCoords.get(keys[j]);
            if (value1.x == value2.x && value1.y == value2.y) {
                let synonym = [keys[i], keys[j]];
                console.log("Synonym with knownCoords", synonym, value1, value2);
                return synonym;
            }
        }
    }
    
    // Look for synonyms in BETWEEN instructions
    
    for (let i = 0; i < instrs.length - 1; i++) {
        for (let j = i+1; j < instrs.length; j++) {
            if (i == j)  continue;
            let instr1 = instrs[i];
            let instr2 = instrs[j];
            if (instr1.type != "BETWEEN") continue;
            if (instr2.type != "BETWEEN") continue;
            if (instr1.id != instr2.id) continue;
            
            for (let a of [0, 1]) {
                 for (let b of [0, 1]) {
                     if (instr1.children[a] == instr2.children[b]
                            && instr1.children[1 - a] != instr2.children[1 - b]) {
                         let synonym = [instr1.children[1 - a], instr2.children[1 - b]];  
                         console.log("Synonym with betwwen", synonym, instr1, instr2);
                         return synonym;
                     }
                 }
            }
            
        }
    }
    
    // Look for synonyms in FROM instructions
    
    for (let i = 0; i < instrs.length - 1; i++) {
        for (let j = i+1; j < instrs.length; j++) {
            if (i == j)  continue;
            let instr1 = instrs[i];
            let instr2 = instrs[j];
            if (instr1.type != "FROM") continue;
            if (instr2.type != "FROM") continue;

            if (instr1.id == instr2.id && instr1.from != instr2.from && instr1.dx == instr2.dx && instr1.dy == instr2.dy) {
                let synonym = [instr1.from, instr2.from];  
                console.log("Synonym with from(v1)", synonym, instr1, instr2);
                return synonym;
            }
             
            if (instr1.id != instr2.id && instr1.from == instr2.from && instr1.dx == instr2.dx && instr1.dy == instr2.dy) {
                let synonym = [instr1.id, instr2.id];  
                console.log("Synonym with from(v2)", synonym, instr1, instr2);
                return synonym;
            }
            // TODO unused                          
            if (instr1.id == instr2.from && instr1.from != instr2.id && instr1.dx == -instr2.dx && instr1.dy == -instr2.dy) {
                let synonym = [instr1.from, instr2.id];  
                console.log("Synonym with from(v3)", synonym, instr1, instr2);
                return synonym;
            }
             
            if (instr1.id != instr2.from && instr1.from == instr2.id && instr1.dx == -instr2.dx && instr1.dy == -instr2.dy) {
                let synonym = [instr1.id, instr2.from];  
                console.log("Synonym with from(v4)", synonym, instr1, instr2);
                return synonym;
            }
             
            if (instr1.id == instr2.from && instr1.from != instr2.id && instr1.dx == instr2.dx && instr1.dy == instr2.dy) {
                console.log("between hidden(v1)", synonym, instr1, instr2);
                throw new Error("between hidden(v1)");
            }

            if (instr1.id != instr2.from && instr1.from == instr2.id && instr1.dx == instr2.dx && instr1.dy == instr2.dy) {
                console.log("between hidden(v2)", synonym, instr1, instr2);
                throw new Error("between hidden(v2)");
            }
            
        }
    }
    
}

/**
 * Remove synonym[1] and replace synonym[1] by synonym[0] in instrs
 */

function replaceSynonym(instrs, knownCoords, deletedPoints, synonym, debug) {
    if (debug) console.log("    > replaceSynonym", synonym[1], "by", synonym[0]);
     
    for (let instr of instrs) {
        let selected = false;
        if (instr.id == synonym[1]) {
            instr.id = synonym[0];
            selected = true;
        }
        if (instr.type == "FROM") {
            if (instr.from == synonym[1]) {
                instr.from = synonym[0];
                selected = true;
            }
        } 
        if (instr.type == "BETWEEN") {
            if (instr.children[0] == synonym[1]) {
                instr.children[0] = synonym[0];
                selected = true;
            }
            if (instr.children[1] == synonym[1]) {
                instr.children[1] = synonym[0];
                selected = true;
            }
        }
        if (debug && selected) console.log("      > replace", instr);
    }
    
    if (knownCoords.has(synonym[1])) {
        if (!knownCoords.has(synonym[0])) knownCoords.set(synonym[0], knownCoords.get(synonym[1]))
        console.log("knownCoords.set", synonym[0], "=", knownCoords.get(synonym[1]));
        knownCoords.delete(synonym[1]);
        console.log("delete coords", synonym[1]);
    }
    deletedPoints.add(synonym[1]);
}

// TODO : bizarre que ça n'existe pas. A tester.
function correspondingFromAndBetween(instrs) {
    for (let i = 0; i < instrs.length - 1; i++) {
        for (let j = i+1; j < instrs.length; j++) {
            if (i == j)  continue;
            let instr1 = instrs[i];
            let instr2 = instrs[j];
            if (instr1.type != "FROM") continue;
            if (instr2.type != "BETWEEN") continue;
            let set = new Set();
            set.add(instr2.id).add(instr2.children[0]).add(instr2.children[1]);
            
            if (set.has(instr1.id) && set.has(instr1.from)) {
                console.log("Corresponding FROM and BETWEEN", instr1, instr2);
                throw new Error("Corresponding FROM and BETWEEN");
            }
        }
    }            
}

function findParrallelepipedes(instrs, knownCoords, debug) {
    
    // Recherche parrallopipèdes
    /*
                  A      C      B
                   \      \      \
                    \      \      \
                     D      E      F
                     
       Si AD et BF sont parrallele et que C est le centre de AB et E le centre de DF
       alors on connait le vecteur de C à E.
    */               

    for (let i = 0; i < instrs.length - 1; i++) {
        for (let j = i+1; j < instrs.length; j++) {
            if (i == j)  continue;
            let instr1 = instrs[i];
            let instr2 = instrs[j];
            if (instr1.type != "FROM") continue;
            if (instr2.type != "FROM") continue;

            if (Math.abs(instr1.dx) == Math.abs(instr2.dx) && Math.abs(instr1.dy) == Math.abs(instr2.dy)
                   && instr1.id != instr2.id && instr1.from != instr2.from
                   && instr1.id != instr2.from && instr1.from != instr2.id) {
                console.log("Parallepipede ?", instr1, instr2);
                
                let parallele;
                if (instr1.dx == instr2.dx && instr1.dy == instr2.dy) {
                    parallele = {
                        points: [{from: instr1.from, to: instr1.id}, {from: instr2.from, to: instr2.id}],
                        vector: {dx: instr1.dx, dy: instr1.dy}
                    }
                }
                if (instr1.dx == -instr2.dx && instr1.dy == -instr2.dy) {
                    parallele = {
                        points: [{from: instr1.from, to: instr1.id}, {from: instr2.id, to: instr2.from}],
                        vector: {dx: instr1.dx, dy: instr1.dy}
                    }
                }
                 if (parallele != undefined) {
                    console.log(">", parallele);
                    console.log("coords", parallele.points[0].from, "=", knownCoords.get(parallele.points[0].from));
                    console.log("coords", parallele.points[0].to, "=", knownCoords.get(parallele.points[0].to));
                    console.log("coords", parallele.points[1].from, "=", knownCoords.get(parallele.points[1].from));
                    console.log("coords", parallele.points[1].to, "=", knownCoords.get(parallele.points[1].to));
                    
                    let foundBetween = [undefined, undefined];
                    for (let k = 0; k < instrs.length; k++) {
                        let instr = instrs[k];
                        if (instr.type != "BETWEEN") continue;
                        if ((parallele.points[0].from == instr.children[0] && parallele.points[1].from == instr.children[1])
                                || (parallele.points[0].from == instr.children[1] && parallele.points[1].from == instr.children[0])) {
                            foundBetween[0] = instr;
                            console.log("coords", instr.id, "=", knownCoords.get(instr.id));
                        }
                        if ((parallele.points[0].to == instr.children[0] && parallele.points[1].to == instr.children[1])
                                || (parallele.points[0].to == instr.children[1] && parallele.points[1].to == instr.children[0])) {
                            foundBetween[1] = instr;
                            console.log("coords", instr.id, "=", knownCoords.get(instr.id));
                        }
                    }
                    console.log("foundBetween", foundBetween);

                    if (foundBetween[0] != undefined && foundBetween[1] != undefined) {
                        let fromInstr = {
                            type: "FROM", id: foundBetween[1].id, from: foundBetween[0].id,
                            dx: parallele.vector.dx, dy: parallele.vector.dy};
                        addFrom(instrs, fromInstr)
                    }
                    
                }
            }
        }
    }
    
}

function addFrom(instrs, fromInstr) {
    const found = instrs.find((element) => element.type == "FROM"
            && ((element.id == fromInstr.id && element.from == fromInstr.from)
                    || (element.id == fromInstr.from && element.from == fromInstr.id)));
    if (!found) {
        console.log("add instr", fromInstr)
        instrs.push(fromInstr);
    }
}

const fs = require('fs');
const YEAR = "2026"
const DAY = "07"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

//if (resolve1(linesSample, true) != "10185,13797") throw new Error("A")
//console.log("exo 1 / sample OK");
//
//if (resolve1(lines, false) != "11165,19104") throw new Error("B")
//console.log("exo 1 / jdd OK");
//
//if (resolve2(linesSample, "SHOVEL", true) != "10185,13797") throw new Error("A2")
//console.log("exo 1 algo2 / sample OK");

//if (resolve2(lines, "SHOVEL", false) != "11165,19104") throw new Error("B2")
//console.log("exo 1 algo2 / jdd OK");

if (resolve2(lines, "X", true) != -1) throw new Error("D")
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