
// Exo 2 : solution avec dichotomie (inutile)

var TIME = 48938466n
var DISTANCE = 261119210191063n

function testInterval(from, to, step) {
	console.log("---- testInterval", "from", from, "to" , to, "step", step)
	let startOK, startKO
	
	for (let v = from; v <= to; v += step) {
		let timeDist = DISTANCE / v
		let ok = v + timeDist < TIME
		//console.log(" > v", v, "timeDist" , timeDist, "ok", ok)
		if (startOK == undefined && ok) startOK = v
		if (startOK && startKO == undefined && !ok) startKO = v
	}
	
	if (startOK == undefined) startOK = from
	if (startKO == undefined) startKO = to
	
	console.log("> startOK", startOK, "startKO", startKO)
	
	return [startOK, startKO]
}

let startOK, startKO

// Recherche à grosse maille

[startOK, startKO] = testInterval(1n, TIME, 100_00n)
console.log("[startOK, startKO]", [startOK, startKO])

// Recherche debut des OK

let res1 = testInterval(startOK - 100_000n, startOK + 100_000n, 10_00n)
console.log("res1", res1)
let res2 = testInterval(res1[0] - 10_000n, res1[0] + 10_000n, 1_00n)
console.log("res2", res2)
let res3 = testInterval(res2[0] - 1_000n, res2[0] + 1_000n, 1n)
console.log("res3", res3)

let start = res3[0]

// Recherche debut des KO

let res4 = testInterval(startKO - 100_000n, startKO + 100_000n, 1_00n)
console.log("res4", res4)
let res5 = testInterval(res4[1] - 1_000n, res4[1] + 1_000n, 1n)
console.log("res5", res5)

let end = res5[1]

console.log("start", start, "end", end, "= (36749103n)", end - start)