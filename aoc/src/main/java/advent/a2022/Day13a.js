const fs = require('fs');

console.log("start")

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2022/input13f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

let sum = 0;

function compare(spaces, pa, pb) {
	
	console.log(spaces, "compare: ", pa, typeof pa, "vs", pb, typeof pb)
	
	if (typeof pa == "object" && typeof pb == "object") {
		for (let i = 0; i < Math.min(pa.length, pb.length); i++) {
			
			let res = compare(spaces+".", pa[i], pb[i]);
			if (res != 0) return res;
			
		}
		if (pa.length < pb.length) return -1;
		if (pa.length > pb.length) return 1;
		
	} else if (typeof pa == "number" && typeof pa == "number") {
		if (pa < pb) return -1;
		if (pa > pb) return 1;
		
	} if (typeof pa == "object" && typeof pb == "number") {
		return compare(spaces+".", pa, [pb]);

	} if (typeof pa == "number" && typeof pb == "object") {
		return compare(spaces+".", [pa], pb);

	}
	
	return 0;
}

var a, b

let i = 0
let pair = 0;

while (i < lines.length) {
    if (lines[i].length == 0) break;
    pair++;
	console.log("---------------------------------------", pair)
	
	let lineA = lines[i++];
	let lineB = lines[i++];
	
	console.log("lineA", lineA)
	console.log("lineB", lineB)
	
	eval("a = " + lineA)
	eval("b = " + lineB)
	
	console.log("a", a)
	console.log("b", b)
		
	let res = compare(".", a, b)
	console.log("res", res)
	if (res == -1) {
		console.log("Right order")
		sum += pair
	}

	i++;
}

console.log("sum", sum);