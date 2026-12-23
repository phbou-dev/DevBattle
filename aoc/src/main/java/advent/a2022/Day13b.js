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
let packets = []

while (i < lines.length) {
    if (lines[i].length == 0) break;
	console.log("---------------------------------------")
	
	let lineA = lines[i++];
	let lineB = lines[i++];
	
	console.log("lineA", lineA)
	console.log("lineB", lineB)
	
	eval("a = " + lineA)
	eval("b = " + lineB)
	
	console.log("a", a)
	console.log("b", b)
	packets.push(a)
	packets.push(b)
	i++
}

packets.push([[2]])
packets.push([[6]])

packets.sort((a, b) => compare(".", a, b))

let pos1, pos2
for (let i = 0; i < packets.length; i++) {
	let str = JSON.stringify(packets[i])
	console.log("packet[", i+1, "] =", str)
	if (str == "[[2]]") {
		pos1 = i +1
	}
	if (str == "[[6]]") {
		pos2 = i + 1
	}
}

console.log("result", pos1 * pos2);