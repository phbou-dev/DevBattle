const TRACE = false;
let DEBUG = false;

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
	
	if (TRACE) console.log("splitValue:", nodeToString(node), index);
	
	if (DEBUG) console.log("split:", "[" + (Number.isInteger(node.c[0]) ? node.c[0] : "...") + ", "
			 			+ (Number.isInteger(node.c[1]) ? node.c[1] : "...") + "]");
						
	const val = node.c[index];
	const newNode = {parent: node, index, c: [val >> 1, (val >> 1) + (val & 1)]}
	if (TRACE) console.log(">newNode:", nodeToString(newNode));
	node.c[index] = newNode;
	
}

function splitsFirst(node) {
	if (Number.isInteger(node.c[0])) {
		if (node.c[0] > 9) {
			splitValue(node, 0);
			return true;
		}
	} else {
		const hasSplitedAlmostOne = splitsFirst(node.c[0]);
		if (hasSplitedAlmostOne) return true;
	}

	if (Number.isInteger(node.c[1])) {
		if (node.c[1] > 9) {
			splitValue(node, 1);
			return true;
		}
	} else {
		const hasSplitedAlmostOne = splitsFirst(node.c[1]);
		if (hasSplitedAlmostOne) return true;
	}

	return false;
}

function explode(node) {
	if (TRACE) console.log("** do explode", nodeToString(node));
	if (DEBUG) console.log("explode:", node.c);
	
	addToCousinNode(node, node.c[0], 0);
	addToCousinNode(node, node.c[1], 1); 

	//if (TRACE) console.log(" > before:", nodeToString(node.parent));
	node.parent.c[node.index] = 0
	//if (TRACE) console.log(" >> after:", nodeToString(node.parent));
}

function explodesAll(node, depth) {
	if (Number.isInteger(node)) return;
	
	depth = depth | 0;
	if (TRACE) console.log(" ".repeat(depth), "normalize ? :", numberToString(node), "depth", depth);
	
	if (Number.isInteger(node.c[0]) && Number.isInteger(node.c[1])) {
		if (depth > 3) {
			explode(node);
		}		
	} else {
		if (!Number.isInteger(node.c[0])) explodesAll(node.c[0], depth + 1);
		if (!Number.isInteger(node.c[1])) explodesAll(node.c[1], depth + 1);
	}
}

function reduction(n) {
	while (true) {
		explodesAll(n);
		if (DEBUG) console.log("explodesAll:", numberToString(n));
		const hasSplitedAlmostOne = splitsFirst(n);
		if (!hasSplitedAlmostOne) break;
	}
}

function addToCousinNode(node, val, dir) {
	if (TRACE) console.log("addToCousinNode", nodeToString(node), "val:", val, "dir:", dir);
	const oppDir = 1 - dir; 
	
	// On remonte jusqu'à ce qu'on trouve un noeud parent
	let workNode = node;
	
	while (workNode.index == dir) {
		workNode = workNode.parent;
		if (TRACE) console.log(">> up worknode", nodeToString(workNode));

		if (workNode.parent == undefined) {
			if (TRACE) console.log("----> No parent have node", oppDir);
			return;
		}
	}
	
	workNode = workNode.parent;
	if (TRACE) console.log("> top node", nodeToString(workNode));
	
	// Puis on descend
	
	if (Number.isInteger(workNode.c[dir])) {
		if (TRACE) console.log("> add directly to ", nodeToString(workNode));
		workNode.c[dir] += val;
		return;
	}
	
	workNode = workNode.c[dir];
	if (TRACE) console.log("> worknode root to down", nodeToString(workNode));
	while (!Number.isInteger(workNode.c[oppDir])) {
		workNode = workNode.c[oppDir];
		if (TRACE) console.log(">> down worknode", nodeToString(workNode));
	}

	if (TRACE) console.log("> add to", nodeToString(workNode));
	workNode.c[oppDir] += val;
	if (TRACE) console.log(">>>>>>>>", nodeToString(workNode));
		
}

function addList(lines) {
	lines = lines.map(line => line.trim());
	
	let n = parse(lines.shift());
	
	while (lines.length > 0) {
		if (DEBUG) console.log("---- add", numberToString(n));
		n = addNumber(n, parse(lines.shift()));
		reduction(n);
		if (DEBUG) console.log("n", numberToString(n));
	}
	return n;
}

function resolve1(lines, debug) {
	DEBUG = debug;
	lines = lines.map(line => line.trim());
	
	let n = addList(lines);
	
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
		reduction(reduceTest);
		console.log("> nomalized:", numberToString(reduceTest));
		if (numberToString(reduceTest) != t[1]) throw new Error("Z");
	});
	
	// Test add
	
	console.log("################# Test add ##############################################################");
	
	let n2 = addNumber(parse("[[[[4,3],4],4],[7,[[8,4],9]]]"), parse("[1,1]"));
	if (numberToString(n2) != "[[[[[4,3],4],4],[7,[[8,4],9]]],[1,1]]") throw new Error("Z");
	reduction(n2);
	console.log("test add:", numberToString(n2));
	if (numberToString(n2) != "[[[[0,7],4],[[7,8],[6,0]]],[8,1]]") throw new Error("Z");
	
	
	let lines = `[1,1]
				 [2,2]
				 [3,3]
				 [4,4]`.split("\n");
	n2 = addList(lines);
	console.log("n2", numberToString(n2));
	if (numberToString(n2) != "[[[[1,1],[2,2]],[3,3]],[4,4]]") throw new Error("Z");


	lines = `[1,1]
			 [2,2]
			 [3,3]
			 [4,4]
			 [5,5]`.split("\n");
	n2 = addList(lines);
	console.log("n2", numberToString(n2));
	if (numberToString(n2) != "[[[[3,0],[5,3]],[4,4]],[5,5]]") throw new Error("Z");


	lines = `[1,1]
			 [2,2]
			 [3,3]
			 [4,4]
			 [5,5]
			 [6,6]`.split("\n");
	n2 = addList(lines);
	console.log("n2", numberToString(n2));
	if (numberToString(n2) != "[[[[5,0],[7,4]],[5,5]],[6,6]]") throw new Error("Z");
	
	
	const addTests = [
	  ["[[[0,[4,5]],[0,0]],[[[4,5],[2,6]],[9,5]]]", "[7,[[[3,7],[4,3]],[[6,3],[8,8]]]]", 
		"[[[[4,0],[5,4]],[[7,7],[6,0]]],[[8,[7,7]],[[7,9],[5,0]]]]"]
	];
	
/*
[[[0,[4,5]],[0,0]],[[[4,5],[2,6]],[9,5]]]
[7,[[[3,7],[4,3]],[[6,3],[8,8]]]]
[[2,[[0,8],[3,4]]],[[[6,7],1],[7,[1,6]]]]
[[[[2,4],7],[6,[0,5]]],[[[6,8],[2,8]],[[2,1],[4,5]]]]
[7,[5,[[3,8],[1,4]]]]
[[2,[2,2]],[8,[8,1]]]
[2,9]
[1,[[[9,3],9],[[9,0],[0,7]]]]
[[[5,[7,4]],7],1]
[[[[4,2],2],6],[8,7]]

  [[[0,[4,5]],[0,0]],[[[4,5],[2,6]],[9,5]]]
+ [7,[[[3,7],[4,3]],[[6,3],[8,8]]]]
= [[[[4,0],[5,4]],[[7,7],[6,0]]],[[8,[7,7]],[[7,9],[5,0]]]]

  [[[[4,0],[5,4]],[[7,7],[6,0]]],[[8,[7,7]],[[7,9],[5,0]]]]
+ [[2,[[0,8],[3,4]]],[[[6,7],1],[7,[1,6]]]]
= [[[[6,7],[6,7]],[[7,7],[0,7]]],[[[8,7],[7,7]],[[8,8],[8,0]]]]

  [[[[6,7],[6,7]],[[7,7],[0,7]]],[[[8,7],[7,7]],[[8,8],[8,0]]]]
+ [[[[2,4],7],[6,[0,5]]],[[[6,8],[2,8]],[[2,1],[4,5]]]]
= [[[[7,0],[7,7]],[[7,7],[7,8]]],[[[7,7],[8,8]],[[7,7],[8,7]]]]

  [[[[7,0],[7,7]],[[7,7],[7,8]]],[[[7,7],[8,8]],[[7,7],[8,7]]]]
+ [7,[5,[[3,8],[1,4]]]]
= [[[[7,7],[7,8]],[[9,5],[8,7]]],[[[6,8],[0,8]],[[9,9],[9,0]]]]

  [[[[7,7],[7,8]],[[9,5],[8,7]]],[[[6,8],[0,8]],[[9,9],[9,0]]]]
+ [[2,[2,2]],[8,[8,1]]]
= [[[[6,6],[6,6]],[[6,0],[6,7]]],[[[7,7],[8,9]],[8,[8,1]]]]

  [[[[6,6],[6,6]],[[6,0],[6,7]]],[[[7,7],[8,9]],[8,[8,1]]]]
+ [2,9]
= [[[[6,6],[7,7]],[[0,7],[7,7]]],[[[5,5],[5,6]],9]]

  [[[[6,6],[7,7]],[[0,7],[7,7]]],[[[5,5],[5,6]],9]]
+ [1,[[[9,3],9],[[9,0],[0,7]]]]
= [[[[7,8],[6,7]],[[6,8],[0,8]]],[[[7,7],[5,0]],[[5,5],[5,6]]]]

  [[[[7,8],[6,7]],[[6,8],[0,8]]],[[[7,7],[5,0]],[[5,5],[5,6]]]]
+ [[[5,[7,4]],7],1]
= [[[[7,7],[7,7]],[[8,7],[8,7]]],[[[7,0],[7,7]],9]]

  [[[[7,7],[7,7]],[[8,7],[8,7]]],[[[7,0],[7,7]],9]]
+ [[[[4,2],2],6],[8,7]]
= [[[[8,7],[7,7]],[[8,6],[7,7]]],[[[0,7],[6,6]],[8,7]]]
*/
	
	addTests.forEach(t => {
		console.log("---- add:", t[0], "+", t[1]);
		let n = addNumber(parse(t[0]), parse(t[1]));
		reduction(n);
		console.log("> result:", numberToString(n));
		if (numberToString(n) != t[2]) throw new Error("Z");
	});

}

function resolve2(lines, debug) {
	DEBUG = debug;
	lines = lines.map(line => line.trim());

	let result = -1;
	for (let i = 0; i < lines.length - 1; i++) {
		for (let j = i + 1; j < lines.length; j++) {
			
			console.log("-----------------");
			console.log("add", numberToString(parse(lines[i])), numberToString(parse(lines[j])));
			let n = addNumber(parse(lines[i]), parse(lines[j]));
			reduction(n);
			console.log("  =", numberToString(n));
			let magnitude = getMagnitude(n);
			console.log("    magnitude", magnitude);
			result = Math.max(result, magnitude);

			console.log("-- inverse");
			n = addNumber(parse(lines[j]), parse(lines[i]));
			reduction(n);
			console.log("  =", numberToString(n));
			magnitude = getMagnitude(n);
			console.log("    magnitude", magnitude);
			result = Math.max(result, magnitude);
			
		}
	}	

	console.log("result", result)
	return result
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
if (resolve1(linesSample, false) != 4140) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 3725) throw new Error("B")
console.log("exo 1 / jdd OK");


const linesSample2 = `[[[0,[5,8]],[[1,7],[9,6]]],[[4,[1,2]],[[1,4],2]]]
[[2,[[7,7],7]],[[5,8],[[9,3],[0,2]]]]`.split("\n");

if (resolve2(linesSample2, false) != 3993) throw new Error("C0")
console.log("exo 2 / sample2 OK");

if (resolve2(linesSample, false) != 3993) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 4832) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}