
function contructTree(arr, parent, index) {
	if (Number.isInteger(arr)) return arr;
	const node = {parent, index}
	node.c = [contructTree(arr[0], node, 0), contructTree(arr[1], node, 1)];
	return node;
}

function parse(input) {
	const arr = eval(input);
	const tree = contructTree(arr, undefined, undefined)
	return tree;
}

function numberToString(n) {
	if (Number.isInteger(n)) return n;
	else {
		if (n == undefined) return "n undefined !!";
		if (n.c == undefined) return "c undefined !!: " + nodeToString(n);
		return "[" + numberToString(n.c[0]) + "," + numberToString(n.c[1]) + "]";
	}
}

function nodeToString(node) {
	if (node == undefined) return "undefined";
	if (Number.isInteger(node)) return "value: " + node;
	else {
		let ret = "{"
				+ "parent: " + (node.parent ? "yes" : "undefined") + ", "
				+ "index: " + node.index + ", ";
		
		if (node.c == undefined) {
			ret += "c is undefined";
		} else {
			ret += "c: [" + (Number.isInteger(node.c[0]) ? node.c[0] : "...") + ", "
		 			+ (Number.isInteger(node.c[1]) ? node.c[1] : "...") + "]";
		}
		ret += "}";
		return ret;
	}
}

function addNumber(n1, n2) {
	const newRoot = {c: [n1, n2]}
	if (!Number.isInteger(n1)) {
		n1.parent = newRoot;
		n1.index = 0;
	}
	if (!Number.isInteger(n2)) {
		n2.parent = newRoot;
		n2.index = 1;
	}
	return newRoot;
}

function getMagnitude(n) {
	if (Number.isInteger(n)) return n;
	return (3 * getMagnitude(n.c[0])) + (2 * getMagnitude(n.c[1]));
}


function splitValue(node, index) {
	
	console.log("splitValue:", nodeToString(node), index);
	const val = node.c[index];
	const newNode = {parent: node, index, c: [val >> 1, (val >> 1) + (val & 1)]}
	console.log(">newNode:", nodeToString(newNode));
	node.c[index] = newNode;
	
}

function reduce(node) {
	console.log("** do reduce", nodeToString(node));

	addToCousinNode(node, node.c[0], 0);
	addToCousinNode(node, node.c[1], 1); 

	//console.log(" > before:", nodeToString(node.parent));
	node.parent.c[node.index] = 0
	//console.log(" >> after:", nodeToString(node.parent));
}

function normalize(node, depth) {
	if (Number.isInteger(node)) return;

	depth = depth | 0;
	console.log(" ".repeat(depth), "normalize ? :", numberToString(node), "depth", depth);
	
	if (Number.isInteger(node.c[0]) && Number.isInteger(node.c[1])) {
		if (depth > 3) {
			reduce(node);
			return true;
		}		
	} else {
		if (!Number.isInteger(node.c[0])) {
			let hasNormalized = normalize(node.c[0], depth + 1);
			if (hasNormalized) return true;
		}
		if (!Number.isInteger(node.c[1])) return normalize(node.c[1], depth + 1);
	}
	
	return false;
}

function iterativeNormalize(n) {
	let hasNormalized = false;
	
	do {
		hasNormalized = normalize(n);
		console.log("iterativeNormalize:", numberToString(n));
	} while (hasNormalized);	
}

function addToCousinNode(node, val, dir) {
	console.log("addToCousinNode", nodeToString(node), "val:", val, "dir:", dir);
	const oppDir = 1 - dir; 
	
	// On remonte jusqu'à ce qu'on trouve un noeud parent
	let workNode = node;
	
	while (workNode.index == dir) {
		workNode = workNode.parent;
		console.log(">> up worknode", nodeToString(workNode));

		if (workNode.parent == undefined) {
			console.log("----> No parent have node", oppDir);
			return;
		}
	}
	
	workNode = workNode.parent;
	console.log("> top node", nodeToString(workNode));
	
	// Puis on descend
	
	if (Number.isInteger(workNode.c[dir])) {
		console.log("> add directly to ", nodeToString(workNode));
		workNode.c[dir] += val;
		if (workNode.c[dir] > 9) splitValue(workNode, dir)
		return;
	}
	
	workNode = workNode.c[dir];
	console.log("> worknode root to down", nodeToString(workNode));
	while (!Number.isInteger(workNode.c[oppDir])) {
		workNode = workNode.c[oppDir];
		console.log(">> down worknode", nodeToString(workNode));
	}

	console.log("> add to", nodeToString(workNode));
	workNode.c[oppDir] += val;
	if (workNode.c[oppDir] > 9) splitValue(workNode, oppDir)
	console.log(">>>>>>>>", nodeToString(workNode));
		
}

function addList(lines) {
	lines = lines.map(line => line.trim());
	
	let n = parse(lines.shift());
	
	while (lines.length > 0) {
		n = addNumber(n, parse(lines.shift()));
		console.log("n", numberToString(n));
	}
	return n;
}

function resolve1(Lines) {
	lines = lines.map(line => line.trim());
	
	let n = addList(lines);
	iterativeNormalize(n);
	
	const result = getMagnitude(n);

		console.log("result", result)
	return result
}

function test () {
	
	const n = parse("[[1,2],[[3,4],5]]");
	console.log(numberToString(n));
	if (numberToString(n) != "[[1,2],[[3,4],5]]") throw new Error("Z");
	console.log("root node: " + nodeToString(n));
	console.log("left node: " + nodeToString(n.c[0]));
	console.log("left+left leaf: " + nodeToString(n.c[0].c[0]));
	
	/*
	[[1,2],[[3,4],5]] becomes 143.
	[[[[0,7],4],[[7,8],[6,0]]],[8,1]] becomes 1384.
	[[[[1,1],[2,2]],[3,3]],[4,4]] becomes 445.
	[[[[3,0],[5,3]],[4,4]],[5,5]] becomes 791.
	[[[[5,0],[7,4]],[5,5]],[6,6]] becomes 1137.
	[[[[8,7],[7,7]],[[8,6],[7,7]]],[[[0,7],[6,6]],[8,7]]] becomes 3488
	*/
	
	if (getMagnitude(parse("[9,1]")) != 29) throw new Error("Z");
	if (getMagnitude(parse("[1,9]")) != 21) throw new Error("Z");
	if (getMagnitude(parse("[[9,1],[1,9]]")) != 129) throw new Error("Z");
	if (getMagnitude(parse("[[1,2],[[3,4],5]]")) != 143) throw new Error("Z");
	if (getMagnitude(parse("[[[[0,7],4],[[7,8],[6,0]]],[8,1]]")) != 1384) throw new Error("Z");
	if (getMagnitude(parse("[[[[1,1],[2,2]],[3,3]],[4,4]]")) != 445) throw new Error("Z");
	if (getMagnitude(parse("[[[[3,0],[5,3]],[4,4]],[5,5]]")) != 791) throw new Error("Z");
	if (getMagnitude(parse("[[[[5,0],[7,4]],[5,5]],[6,6]]")) != 1137) throw new Error("Z");
	if (getMagnitude(parse("[[[[8,7],[7,7]],[[8,6],[7,7]]],[[[0,7],[6,6]],[8,7]]]")) != 3488) throw new Error("Z");
	
	const reduceTests = [
		["[[[[[9,8],1],2],3],4]", "[[[[0,9],2],3],4]"],
		["[7,[6,[5,[4,[3,2]]]]]", "[7,[6,[5,[7,0]]]]"],
		["[[6,[5,[4,[3,2]]]],1]", "[[6,[5,[7,0]]],3]"],
		["[[3,[2,[1,[7,3]]]],[6,[5,[4,[3,2]]]]]", "[[3,[2,[8,0]]],[9,[5,[7,0]]]]"]
	]
	
	reduceTests.forEach(t => {
		const reduceTest = parse(t[0]);
		console.log("--------------------- Reduce:", numberToString(reduceTest));
		iterativeNormalize(reduceTest);
		console.log("> nomalized:", numberToString(reduceTest));
		if (numberToString(reduceTest) != t[1]) throw new Error("Z");
	});
	
	// Test add
	
	console.log("###############################################################################");
	
	let n2 = addNumber(parse("[[[[4,3],4],4],[7,[[8,4],9]]]"), parse("[1,1]"));
	if (numberToString(n2) != "[[[[[4,3],4],4],[7,[[8,4],9]]],[1,1]]") throw new Error("Z");
	iterativeNormalize(n2);
	console.log("test add:", numberToString(n2));
	if (numberToString(n2) != "[[[[0,7],4],[[7,8],[6,0]]],[8,1]]") throw new Error("Z");
	
	
	let lines = `[1,1]
				 [2,2]
				 [3,3]
				 [4,4]`.split("\n");
	n2 = addList(lines);
	iterativeNormalize(n2);
	console.log("n2", numberToString(n2));
	if (numberToString(n2) != "[[[[1,1],[2,2]],[3,3]],[4,4]]") throw new Error("Z");


	lines = `[1,1]
			 [2,2]
			 [3,3]
			 [4,4]
			 [5,5]`.split("\n");
	n2 = addList(lines);
	iterativeNormalize(n2);
	console.log("n2", numberToString(n2));
	if (numberToString(n2) != "[[[[3,0],[5,3]],[4,4]],[5,5]]") throw new Error("Z");


	lines = `[1,1]
			 [2,2]
			 [3,3]
			 [4,4]
			 [5,5]
			 [6,6]`.split("\n");
	n2 = addList(lines);
	iterativeNormalize(n2);
	console.log("n2", numberToString(n2));
	if (numberToString(n2) != "[[[[5,0],[7,4]],[5,5]],[6,6]]") throw new Error("Z");
}

const fs = require('fs');
const YEAR = "2021"
const DAY = "18"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

test();

if (resolve1(linesSample, true) != 4140) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != -1) throw new Error("B")
console.log("exo 1 / jdd OK");

//if (resolve2(linesSample, true) != -1) throw new Error("C")
//console.log("exo 2 / sample OK");

//if (resolve2(lines, false) != -1) throw new Error("D")
//console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

