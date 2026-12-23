//let times = [ 7,  15, 30]
//let distances = [9, 40, 200]

let times = [ 48,     93,     84,     66]
let distances = [261,   1192,   1019,   1063]

let sol = 1

for (let i = 0; i < times.length; i++) {
	let ctr = 0;
	console.log("---- i", i, "times[i]", times[i], "distances[i]" , distances[i])
	
	for (let j = 1; j <= times[i]; j++) {
		let v = j
		let restTime = times[i] - j
		let timeDist = distances[i] / v
		let ok = j + timeDist < times[i]
		console.log(" > j", j, "restTime", restTime, "timeDist" , timeDist, "ok", ok)
		if (ok) ctr++ 
	}
	console.log("> ctr", ctr)
	if (ctr > 0) sol *= ctr
}

console.log("sol (288/)", sol)
