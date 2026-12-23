const fs = require('fs');

const gcd = (a, b) => (b == 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a / gcd(a, b)) * b;
const lcmAll = (ns) => ns.reduce(lcm, 1);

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
		connector.histo = []
		
		if (affectation[0].startsWith("%") || affectation[0].startsWith("&")) {
			connector.id = affectation[0].substring(1)
			connector.type = affectation[0].substring(0, 1)
			connector.state = 0
		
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

	GLOBAL: for (let n = 1; n <= loop; n++) {
		//console.log("----------------")
		if ((n % 1_000) == 0) console.log("loop", n)
		//console.log("button", "- low ->", "broadcaster")
		
		nbLow++
		
		for (let dest of connectors.get("broadcaster").dest) {
			events.push({from: "broadcaster", to: dest, signal: "low"})
		}	
		
		let ctr = 0
		
		while (events.length > 0) {
			let event = events.shift()
			//console.log(event.from, "-", event.signal, "->", event.to)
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
						if (connector.state == 1 && connector.histo.length < 10) {
							connector.histo.push(n)
						}	
					}
					
				} else if (connector.type == "&") {
					
					connector.pred.set(event.from, event.signal)
								
					let allHigh = true;
					connector.pred.forEach((signal, id) => {
						if (signal == "low") allHigh = false
					}) 
					
					if (connector.id == "vg" || connector.id == "nb" || connector.id == "vc" || connector.id == "ls") {						
						if (!allHigh && connector.histo.length < 10) {
							connector.histo.push(n)
							console.log("A")
							//if (connector.id == "vg" || connector.id == "nb" || connector.id == "vc" || connector.id == "ls") break GLOBAL
						}
					}
										
					let signalSent = allHigh ? "low" : "high"			
					
					for (let dest of connector.dest) {
						events.push({from: event.to, to: dest, signal: signalSent})
					}	
					
				}
			} else {
				if (event.to == "rx" && event.signal == "low") {
					console.log(event.from, "-", event.signal, "->", event.to)
					console.log("break at loop", n)
					break GLOBAL
				}
			}
						
			if (ctr++ > 2000) break;		
		}
	}
	
	connectors.forEach((connector, id) => {
		console.log("connector", connector.id, connector.histo)
	}) 
	
	console.log("--------------------")
	let t = []
	connectors.forEach((connector, id) => {
		if (connector.id == "vg" || connector.id == "nb" || connector.id == "vc" || connector.id == "ls") {
			console.log("connector", connector.id, connector.histo)
			t.push(connector.histo[0])
		}
	}) 
	
	let res = lcmAll(t)
	console.log("return", res)
	return res
}

if (231657829136023 != resolve1('../../../resources/a2023/input20f.txt', 100_000)) throw("Final")

console.log("done")
