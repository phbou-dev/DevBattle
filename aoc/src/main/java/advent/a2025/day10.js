
function resolve1(lines, debug) {
	lines = lines.map(line => line.trim());
	
	let result = 0
	
    for (let line of lines) {
        if (debug) console.log("--line", line);

		const parts = line.split(" ");

		let lights = parts.shift();
		lights = lights.substring(1, lights.length - 1).split("").map(e => e == "#" ? "1" : "0").reverse().join("");
		console.log(" > lights", lights);
		lights = parseInt(lights, 2);
		console.log(" >> lights", lights, lights.toString(2));

		const joltages = parts.pop();
		
		const buttons = [];
		
		for (let part of parts) {
			let button = part.substring(1, part.length - 1).split(",").map(Number);
			let val = 0;
			button.forEach(e => val |= 2 ** e);
			console.log(" > button", button, "=", val, val.toString(2));
			buttons.push(val);
		}

		const queue = [{val: 0, depth: 0}];
		const dones = new Set()
		let count = 0;
		
		while (true) {
			const curr = queue.shift();
			if (debug) console.log(" > curr", curr, curr.val.toString(2));
			if (curr.val == lights) {
				count = curr.depth;
				break;
			}
			
			buttons.forEach(b => {
				let newVal = curr.val ^ b;
				if (!dones.has(newVal)) {
					queue.push({val: newVal, depth: curr.depth + 1});
					dones.add(newVal)
				}
			})
		}
		if (debug) console.log("> count", count);
		result += count;
    }
    
    console.log("result", result)
    return result
}

function getNbPress(button, joltage) {
	
	let nb = 999_999;
	for (let e of button) {
		if (joltage[e] == 0) return 0;
		nb = Math.min(nb, joltage[e])
	}
	return nb;
}

function recurse(buttons, used, joltages, nbPress, bestResult, depth, debug) {
	const indent = " ".repeat(depth * 2);
	if (debug) console.log(indent, "--- recurse. used", used.join(","), "joltages", joltages.join(","), "nbPress", nbPress)

	//if (depth > 2) return;

//	bestResult.tests++;
//	if ((bestResult.tests % 1_000) == 0) console.log("tests:", bestResult.tests);

	if (joltages.every(e => e == 0)) {
		if (debug) console.log(indent, " > every == 0")
		if (nbPress < bestResult.minPress) {
			bestResult.minPress = nbPress;
			console.log("Best", nbPress)
		}
		return;
	}
		
	if (depth == buttons.length) {
		if (debug) console.log(indent, " > impossible")
		return;
	}

	// Liste des boutons utilisables par machine ou il reste du joltage
	let machines = [...Array(joltages.length)].map((_, i) => {return {iM: i, nb: 0, buttons: []}});
	
	for (let i of range(used.length)) {
		if (used[i] > 0) continue;
		
		let button = buttons[i];
		
		button.forEach(iM => {
			machines[iM].nb++;
			machines[iM].buttons.push(i);
		})
	}
	machines = machines.filter(m => joltages[m.iM] > 0)

	// Tri par le nb de bouton qui jouent sur une machine
	machines.sort((a, b) => a.nb - b.nb);

	if (debug) {
		console.log(indent, "> machines:", machines.length)
		machines.forEach(machine => console.log(indent, "- machine", machine))
	}
	
	if (machines.length == 0 || machines[0].nb == 0) {
		if (debug) console.log(indent, "impossible no buttons");
		return;
	}
		
	const machine = machines[0];
	if (debug) console.log(indent, "> machine", machine);
	
	let forced = false;	
	if (machine.nb == 1 && joltages[machine.iM] > 0) {
		if (debug) console.log(indent, "> forced Nb", machine);
		forced = true;	
	}

	for (let iButton of machine.buttons) {
		if (used[iButton] == 1) continue;
		
		const button = buttons[iButton];
		const nb = getNbPress(button, joltages);
		if (debug) console.log(indent, "> iButton", iButton, button, "nb", nb);
	
		let min = forced ? nb : 0;
		for (let k = nb; k >= min; k--) {
			if (nbPress + k > bestResult.minPress) continue;
			if (debug) console.log(indent, "> k", k);

			const newJoltages = [...joltages];
			const newUsed = [...used];

			newUsed[iButton] = 1;
			
			let possible = true;
			button.forEach(b => {
				newJoltages[b] -= k
				if (newJoltages[b] < 0) possible = false;
			});
			if (!possible) {
				if (debug) console.log(indent, "impossible", newJoltages.join(","));
				continue;
			}
			
			recurse(buttons, newUsed, newJoltages, nbPress + k, bestResult, depth + 1, debug)
		}
	}
}

function resolve2(lines, debug) {
	lines = lines.map(line => line.trim());
	
	let result = 0
	
    for (let l of range(lines.length)) {
		const line = lines[l];
		console.time("oneLine");
        console.log("--line", line);

		const parts = line.split(" ");

		parts.shift(); // Lights

		let joltages = parts.pop();
		joltages = joltages.substring(1, joltages.length - 1).split(",").map(Number);
		if (debug) console.log(" > joltages", joltages);
		
		const buttons = [];
		
		for (let part of parts) {
			let button = part.substring(1, part.length - 1).split(",").map(Number);
			console.log(" > button", button);
			if (debug) console.log("   > nbPress", getNbPress(button, joltages));
			buttons.push(button);
		}
		
		if (joltages.length == buttons.length) {
			console.log("Autant d'equations que d'inconnues")
		} else if (joltages.length < buttons.length) {
			console.log("Moins d'equations que d'inconnues")
		} else {
			console.log("Plus d'equations que d'inconnues")
		}
		
//		buttons.sort((a, b) => b.length - a.length);
//		console.log("   > sorted", buttons.join(", "));
		
		const bestResult = {minPress: 999_999, tests: 0};
		recurse(buttons, Array(buttons.length).fill(0), joltages, 0, bestResult, 0, debug);
		console.log("= minPress", bestResult.minPress)
		result += bestResult.minPress;
		console.log("line", (l+1), "/", lines.length);
		console.timeEnd("oneLine");
	}
	    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2025"
const DAY = "10"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

//if (resolve1(linesSample, true) != 7) throw new Error("A")
//console.log("exo 1 / sample OK");
//
//if (resolve1(lines, false) != 545) throw new Error("B")
//console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 33) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) >= 2999997) throw new Error("D")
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