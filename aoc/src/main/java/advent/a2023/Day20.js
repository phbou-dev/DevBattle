const fs = require('fs');

function logDebug(...args) {
	console.log(args.join(" "))
} 

resolve1 = (filePath, loop) => {
	
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const lines = fileContent.split('\n');
	for (let i = 0; i < lines.length; i++) {
		lines[i] = lines[i].trim()
		
	}

	let connectors = new Map()	
	
	for (let i = 0; i < lines.length; i++) {
		console.log("line", lines[i])
		let connector = {}
		connector.pred = new Map()
		let line = lines[i]
		let affectation = line.split(" -> ")
		connector.dest = affectation[1].split(",").map(s => s.trim())
		if (affectation[0].startsWith("%") || affectation[0].startsWith("&")) {
			connector.id = affectation[0].substring(1)
			connector.type = affectation[0].substring(0, 1)
			if (connector.type == "%") {
				connector.state = 0
			} else if (connector.type == "&") {
				connector.pulses = Array(connector.dest.length).fill("low")
			}
		} else {
			connector.id = affectation[0]
		}
		console.log(" ", lines[i], "=", connector)
		connectors.set(connector.id, connector)
	}
	
	// Find predecessors
	
	connectors.forEach((connector, id) => {
		console.log("connector", connector)
		for (let dest of connector.dest) {
			if (connectors.has(dest)) {
				connectors.get(dest).pred.set(id, "low")
			}
		}
	}) 
	
//	connectors.forEach((connector, id) => {
//		console.log("connector", connector)
//	}) 
		
	// Push the button
	
	let nbLow = 0
	let nbHigh = 0
	let events = []

	for (let n = 0; n < loop; n++) {
		console.log("----------------")
		console.log("button", "- low ->", "broadcaster")
		nbLow++
		
		for (let dest of connectors.get("broadcaster").dest) {
			events.push({from: "broadcaster", to: dest, signal: "low"})
		}	
		
		let ctr = 0
		
		while (events.length > 0) {
			let event = events.shift()
			console.log(event.from, "-", event.signal, "->", event.to)
			if (event.signal == "low") nbLow++
			if (event.signal == "high") nbHigh++
			
			if (connectors.has(event.to)) {
				let connector = connectors.get(event.to)
				//console.log(" >", connector)
				
				if (connector.type == "%") {
					
					if (event.signal == "high") {
						//console.log("  > receive a high pulse: nothing happen")
					} else {
						connector.state ^= 1
						let signalSent = connector.state == 0 ? "low" : "high"
						for (let dest of connector.dest) {
							events.push({from: event.to, to: dest, signal: signalSent})
						}	
					}
					
				} else if (connector.type == "&") {
					
					connector.pred.set(event.from, event.signal)
								
					let allHigh = true;
					connector.pred.forEach((signal, id) => {
						if (signal == "low") allHigh = false
					}) 
					
					let signalSent = allHigh ? "low" : "high"			
					
					for (let dest of connector.dest) {
						events.push({from: event.to, to: dest, signal: signalSent})
					}	
					
				}
			}
						
			if (ctr++ > 2000) break;		
		}
	}
	
	console.log("nbLow", nbLow, "nbHigh", nbHigh)
	
	let res = nbLow * nbHigh
	console.log("return", res)
	return res
}

if (32 != resolve1('../../../resources/a2023/input20a.txt', 1)) throw("Exemple 1")
if (32_000_000 != resolve1('../../../resources/a2023/input20a.txt', 1_000)) throw("Exemple 1b")

if (11_687_500 != resolve1('../../../resources/a2023/input20b.txt', 1_000)) throw("Exemple 2")

if (929810733 != resolve1('../../../resources/a2023/input20f.txt', 1_000)) throw("Final")

console.log("done")
