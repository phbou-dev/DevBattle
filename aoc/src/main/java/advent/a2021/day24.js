
const fs = require('fs');
const YEAR = "2021"
const DAY = "24"
let filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let instrs = fileContent.split('\n').map(line => line.trim());

function interpreter(instructions, inputValues, debug) {
	let vars = { w: 0, x: 0, y: 0, z: 0, res: [] };
	
	let i = 0;
	let quit = false;
	
	for (let inst of instructions) {
		let [op, a, b] = inst.split(" ");
		b = isNaN(b) ? vars[b] : parseInt(b);
		
		switch (op) {
		  case "inp":
			if (inputValues.length == 0) {
				if (debug) console.log("-> no more input values");
				quit = true;
				break;
			}
  			if (debug) console.log("-> i", i, "inputValue", inputValues[0]);
			if (i > 0) vars.res.push(vars.z);
			i++	
			vars[a] = parseInt(inputValues.shift());
            break;
		  case "add":
			b = isNaN(b) ? vars[b] : parseInt(b);
			vars[a] += b;
			break;
		  case "mul":
			b = isNaN(b) ? vars[b] : parseInt(b);
			vars[a] = vars[a] * b;
			break;
		  case "div":
			b = isNaN(b) ? vars[b] : parseInt(b);
			vars[a] = Math.floor(vars[a] / b);
			break;
		  case "mod":
			b = isNaN(b) ? vars[b] : parseInt(b);
			vars[a] = vars[a] % b;
			break;
		  case "eql":
			b = isNaN(b) ? vars[b] : parseInt(b);
			vars[a] = (vars[a] == b ? 1 : 0);
			break;
		  default:
		    throw new Error("A");
		}
		if (quit) break;
		if (debug) console.log("inst", inst, "=>", JSON.stringify(vars));
	}
	vars.res.push(vars.z);
	
	return vars;		
}

function test() {

	console.log("---------------")
	const v1 = interpreter(["inp x", "mul x -1"], "3".split(""), true);
	if (v1.x != -3) throw new Error("Z1");
	
	console.log("---------------")
	const v2 = interpreter(["inp z", "inp x", "mul z 3", "eql z x"], "2 6".split(" "), true);
	console.log("v2", v2);
	if (v2.z != 1) throw new Error("Z2");
	
	console.log("---------------")
	const v2b = interpreter(["inp z", "inp x", "mul z 3", "eql z x"], "2 5".split(" "), true);
	console.log("v2b", v2b);
	if (v2b.z != 0) throw new Error("Z3");

	console.log("---------------")
	const input3 = `inp w
	add z w
	mod z 2
	div w 2
	add y w
	mod y 2
	div w 2
	add x w
	mod x 2
	div w 2
	mod w 2`.split("\n").map(line => line.trim());

	const v3 = interpreter(input3, "3".split(""), true);
	console.log("v3", v3);
	if (v3.z != 1) throw new Error("Z4");
	if (v3.y != 1) throw new Error("Z5");
	if (v3.x != 0) throw new Error("Z6");
	if (v3.w != 0) throw new Error("Z7");

	console.log("---------------")
	const v3b = interpreter(input3, "12".split(" "), true);
	console.log("v3b", v3b);
	if (v3b.z != 0) throw new Error("Z4");
	if (v3b.y != 0) throw new Error("Z5");
	if (v3b.x != 1) throw new Error("Z6");
	if (v3b.w != 1) throw new Error("Z7");
	
}

function decrementArrayNumber(arr) {
	if (arr.every(c => c == 1)) {
		return; //undefined
	}
		
	for (let i = arr.length - 1; i >= 0; i--) {
		if (arr[i] > 1) {
			arr[i]--;
			break;
		} else {
			arr[i] = 9;
		}
	}
    return arr;
}			

function findMin(value, instrs, debug) {
	
	const arr = value.split("").map(c => parseInt(c));
	console.log("arr base", arr.join(""));
	
	while (true) {
		const v = interpreter(instrs, arr.map(c => "" + c), false);
		if (v.z < 1000) {
			console.log("arr", arr.join(""), "w", v.w, "x", v.x, "y", v.y, "z", v.z, "res", v.res.join(","));
		}
		if (decrementArrayNumber(arr) == undefined) break;
	}
    
    let result = arr.join("")
    console.log("result", result)
    return result
}

function resolve1(instrs, debug) {
	instrs = instrs.map(line => line.trim());
	
	const arr = "99931699".split("").map(c => parseInt(c));
	console.log("arr base", arr.join(""));
	
	while (true) {
		const v = interpreter(instrs, arr.map(c => "" + c), false);
		if (v.z < 1000) {
			console.log("arr", arr.join(""), "w", v.w, "x", v.x, "y", v.y, "z", v.z, "res", v.res.join(","));
		}
		if (decrementArrayNumber(arr) == undefined) break;
	}
    
    let result = arr.join("")
    console.log("result", result)
    return result
}

function getRandomNumber() {
	return [...Array(14)].map(c => Math.floor(Math.random() * 9) + 1);
}

function resolve1b(instrs, debug) {
	instrs = instrs.map(line => line.trim());
	
	let i = 0;
	let min = 9999999999;
	let minArr;
	let res = [];
	
	while (true) {
	//for (let i of range(1000000)) {
		const arr = getRandomNumber();
		const v = interpreter(instrs, arr.map(c => "" + c), false);
		if (i == 9_999 || v.z < min || debug) {
			console.log("arr", arr.join(""), "w", v.w, "x", v.x, "y", v.y, "z", v.z, "min", min, "minArr", minArr, "res", res.join(","));
			if (i == 9_999) i = 0;
			if (v.z < min) {
				min = v.z;
				minArr = arr.join("");
				res = v.res
			}
		}
		if (v.z == 0) break;
		i++;
	}
    
    let result = minArr.join("")
    console.log("result", result)
    return result
}

test();

console.time("traitement");

if (resolve1(instrs, false) != -1) throw new Error("B")
console.log("exo 1 / jdd OK");

//if (resolve2(instrsSample, true) != -1) throw new Error("C")
//console.log("exo 2 / sample OK");

//if (resolve2(instrs, false) != -1) throw new Error("D")
//console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}