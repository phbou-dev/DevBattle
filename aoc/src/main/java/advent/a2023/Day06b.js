
// Exo 2 :
// Résolution de l'exemple

var TIME = 71530n
var DISTANCE = 940200n

function testInterval(from, to, step) {
	console.log("---- testInterval", "from", from, "to" , to, "step", step)
	let startOK, startKO
	
	for (let v = from; v <= to; v += step) {
		let timeDist = DISTANCE / v
		let ok = v + timeDist < TIME
		console.log(" > v", v, "timeDist" , timeDist, "ok", ok)
		if (startOK == undefined && ok) startOK = v
		if (startOK && startKO == undefined && !ok) startKO = v
	}
	
	return [startOK, startKO]
}

let startOK, startKO

[startOK, startKO] = testInterval(1n, TIME, 1n)

console.log("14 to 71516 = 71503, [startOK, endOK]", [startOK, startKO], startKO - startOK)
