
// Exo 2 : solution

var TIME = 48938466n
var DISTANCE = 261119210191063n

function testInterval(from, to, step) {
	console.log("---- testInterval", "from", from, "to" , to, "step", step)
	let startOK, startKO
	
	for (let v = from; v <= to; v += step) {
		let timeDist = DISTANCE / v
		let ok = v + timeDist < TIME
		//if (v % 10_000n == 0n) console.log(" > v", v, "timeDist" , timeDist, "ok", ok)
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

[startOK, startKO] = testInterval(1n, TIME, 1n)
console.log("[startOK, startKO]", [startOK, startKO])

console.log("startOK", startOK, "startKO", startKO, "= (36749103n)", startKO - startOK)
