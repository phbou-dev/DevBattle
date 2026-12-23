
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
        
    const regex = /^(\S+) (.) (\S+) if (\S+) (.) (\S+)$/g

    let acc = 2026;
    for (let line of lines) {
        if (debug) console.log("--line", line);
		let instr = line.substring(6)
        if (instr.match(regex)) {
            let groups = [...instr.matchAll(regex)][0];
            let [a, op, b, a2, c, b2] = groups.slice(1, 7)
            if (debug) console.log("line IF: a", a, "op", op, "b", b, "a2", a2, "c", c, "b2", b2)
			instr = a2+c+b2+"?"+a+op+b+":acc"; 
		}
		acc = eval(instr);
		if (debug) console.log("instr", instr, "acc", acc);		
    }
    
    let result = acc;
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
	lines = lines.map(line => line.trim()).reverse();
        
    const regex = /^(\S+) (.) (\S+) if (\S+) (.) (\S+)$/g        
    const regexOp = /^(\S+) (.) (\S+)$/g

	let set = new Set();
    set.add(2026);

    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        //if (debug) 
            console.log("--line", line, "(", (i+1), "/", lines.length, ")");

		let newSet = new Set();
		let instr = line.substring(6)
        
		if (instr.match(regex)) {
            let groups = [...instr.matchAll(regex)][0];
            let [a, op, b, a2, cond, b2] = groups.slice(1, 7)
            if (debug) console.log("line IF: a", a, "op", op, "b", b, "a2", a2, "cond", cond, "b2", b2)

			// normalisation
			if (a == "acc" && op == "-") throw new Error("pb ligne OP: " + line)
			if (a == "acc") {
				a = b;
				b = "acc"
				if (debug) console.log(" > normalisation OP: a", a, "op", op, "b", b)
			}
			let calc = op + "(acc - " + a + ")"; 
			if (debug) console.log(" > calc:", calc)
			
			let predicat = "" + a2 + " " + cond + " " + b2;
			if (debug) console.log(" > predicat:", predicat)

			for (let acc of set) {
				if (!eval(predicat)) {
					newSet.add(acc);
				}	

				let prevAcc = eval(calc);
				if (debug) console.log(" > acc", acc, "->", prevAcc);

				acc = prevAcc;
				if (eval(predicat)) {
					newSet.add(acc);
				}	
			}

		} else {
			let groups = [...instr.matchAll(regexOp)][0];
			let [a, op, b] = groups.slice(1, 4)
			if (debug) console.log("line OP: a", a, "op", op, "b", b)
			// normalisation
			if (a == "acc" && op == "-") throw new Error("pb ligne OP: " + line)
			if (a == "acc") {
				a = b;
				b = "acc"
				if (debug) console.log(" > normalisation OP: a", a, "op", op, "b", b)
			}
			let calc = op + "(acc - " + a + ")"; 
			if (debug) console.log(" > calc:", calc)
			
			for (let acc of set) {
				let prevAcc = eval(calc);
				if (debug) console.log(" > acc", acc, "->", prevAcc);
				newSet.add(prevAcc);
			}
		}
		set = newSet;

		if (debug) console.log("newSet", newSet.size);		
    }
    
    let result = set.size;
    console.log("result", result)
    return result

}

const fs = require('fs');
const YEAR = "2026"
const DAY = "11"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 3545) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 11308179) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 40) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != -1) throw new Error("D")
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