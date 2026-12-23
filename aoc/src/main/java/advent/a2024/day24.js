
function resolve1(lines, debug) {
    
    const wires = new Map();
    const gates = [];
    
    let part = 1;
    
    for (let line of lines) {
        console.log("--line", line)
        line = line.trim();
        
        if (line.length == 0) {
          part = 2
          
        } else if (part == 1) {
          let splits = line.split(": ");
          wires.set(splits[0], splits[1]);
          
        } else {
          gates.push(line.split(" "));

        }    

    }
    
    let remainingGates = true;
    
    for(let n = 0; n < gates.length && remainingGates; n++) {
      if (debug) console.log("--- loop", n);
      remainingGates = false;
      for (let g of gates) {
        if (!wires.has(g[4]) && wires.has(g[0]) && wires.has(g[2])) {
          if (g[1] == "AND") wires.set(g[4], wires.get(g[0]) & wires.get(g[2]));
          if (g[1] == "OR") wires.set(g[4], wires.get(g[0]) | wires.get(g[2]));
          if (g[1] == "XOR") wires.set(g[4], wires.get(g[0]) ^ wires.get(g[2]));
          if (debug) console.log("> affect", g[4], wires.get(g[4]), "=", g[0], wires.get(g[0]), g[1], g[2], wires.get(g[2]));          
        } else {
          if (debug && !wires.has(g[4])) console.log("> non affect", g.join(" "), wires.has(g[4]), wires.has(g[0]), wires.has(g[2]));
          remainingGates = true;
        }
      }
    }
    
    //for (let w of wires.entries()) console.log("wire:", w);
    
    let bin = "";
    for (let i = 0; i <= 100; i++) {
      let k = "z" + (i < 10 ? "0" : "") + i;
      if (wires.has(k)) {
        bin = wires.get(k) + bin;
        if (debug) console.log("> wires.get(k)", k, "=", wires.get(k));
      }
    }
    console.log("bin", bin)
    
    let result = parseInt(bin, 2)
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
/*
cqm
mps
vcv
vjv
vwp
z13
z19
z25

cqm,mps,vcv,vjv,vwp,z13,z19,z25

*/
	
	const wires = new Map();
	const gates = [];
	
	let part = 1;
	
	for (let line of lines) {
	    console.log("--line", line)
	    line = line.trim();
	    
	    if (line.length == 0) {
	      part = 2
	      
	    } else if (part == 1) {
	      let splits = line.split(": ");
	      wires.set(splits[0], splits[1]);
	      
	    } else {
	      gates.push(line.split(" "));
	
	    }    
	
	}
	
	dfs("x00", 1, gates);
	let g1_00 = getGate("x00", "XOR", gates)
	if (g1_00 == undefined || g1_00[4] != "z00") throw new Error("Z01")
		
	let g2_00 = getGate("x00", "AND", gates)
	if (g2_00 == undefined || otherWire(g1_00, "x00") != "y00") throw new Error("Z02")
		
	let r = g2_00[4]

	for (let i = 1; i < 45; i++) {
		console.log("-------- bit", i, "r", r);
		
		//let r = "kcd", seq = "44";
		let seq = i < 10 ? "0" + i : "" +i;
		//dfs("x44", 1, gates);
		let g1 = getGate("x" + seq, "XOR", gates)
		let g2 = getGate("x" + seq, "AND", gates)
		console.log("g1", g1);
		console.log("g2", g2);
		if (otherWire(g1, "x" + seq) != "y" + seq) throw new Error("Z10")
			
		let a = g1[4]
		console.log("a", a);
		
		let b = g2[4]
		console.log("b", b);
		
		let g3 = getGate(a, "XOR", gates)
		let g4 = getGate(a, "AND", gates)
		let g5 = getGate(b, "OR", gates)
					
		console.log("g3", g3, getGate(r, "XOR", gates));
		console.log("g4", g4, getGate(r, "AND", gates));	
		console.log("g5", g5);
		if (g4 != undefined) console.log("g5b", getGate(g4[4], "OR", gates));

		if (otherWire(g3, a) != r) throw new Error("Z12")
		if (g3[4] != "z" + seq) throw new Error("Z13")
		if (otherWire(g4, a) != r) throw new Error("Z14")
		if (otherWire(g5, b) != g4[4]) throw new Error("Z16")				
		
		let c = g4[4]
		console.log("c", c);
		
		r = g5[4];
		console.log("next_r", r);
	}
}

function dfs(w, depth, gates) {
	if (depth > 3) return;
	console.log(" ".repeat(depth), "--- wire", w);
	let nextGates = [];
	for (let gate of gates) {
	    if (gate[0] == w || gate[2] == w) {
			console.log(" ".repeat(depth), ">", gate);
			nextGates.push(gate[4]);
		}	
	}
	for (let gate of nextGates) dfs(gate, depth + 1, gates);
}

function getGate(w, op, gates) {
	for (let gate of gates) {
	    if ((gate[0] == w || gate[2] == w) && gate[1] == op) {
			return gate;
		}	
	}
}

function otherWire(gate, w) {
	if (gate[0] == w) return gate[2];
	else  return gate[0]
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "24"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}-sample2.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample2 = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}-corrected.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let linesCorrected = fileContent.split('\n');

console.time("traitement");

//if (resolve1(linesSample, true) != 4) throw new Error("A")
//console.log("exo 1 / sample OK");
//
//if (resolve1(linesSample2, true) != 2024) throw new Error("A2")
//console.log("exo 1 / sample2 OK");
//
//if (resolve1(lines, true) != 42410633905894) throw new Error("B")
//console.log("exo 1 / jdd OK");

resolve2(linesCorrected, true);

//if (resolve2(lines, false) != 1) throw new Error("D")
//console.log("exo 2 / jdd OK");

console.timeEnd("traitement");