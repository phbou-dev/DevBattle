
// Exo 2 :
// Bug en ligne 33 qui ne s'exécute pas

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

[startOK, startKO] = testInterval(startOK - 100_000n, startOK + 100_000n, 10_00n)
console.log("res1", res1)
