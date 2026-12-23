let intervales = []
intervales.push({start: -2, end: 148})
intervales.push({start: -2, end: 2})
intervales.push({start: 2, end: 2})
intervales.push({start: 200, end: 222})
intervales.push({start: 50, end: 160})

let sum = 0

intervales.sort((a, b) => a.start - b.start)
console.log("intervales:", intervales)

while (true) {
	
	console.log("---- interation. sum:", sum)
	let start, end
	
	for (let i = 0; i < intervales.length; i++) {
		let intervale = intervales[i]
		console.log("intervale.marked", intervale.marked)
		if (intervale.marked == undefined) {
			start = intervale.start
			end = intervale.end
			intervale.marked = true
			break
		}
	}
	
	if (start == undefined) {
		console.log("fin")
		break
	}
	
	console.log("start with: start:", start, "end:", end)
	
	while (true) {
		
		let found = false
		
		for (let i = 0; i < intervales.length; i++) {
			let intervale = intervales[i]
			if (intervale.marked == undefined) {
				if (intervale.start >= start && intervale.start <= end) {
					console.log(" > dans l'intervale: start:", intervale.start, "end:", intervale.end)
					start = intervale.start
					end = Math.max(end, intervale.end)
					intervale.marked = true
					console.log("  > nouveau: start:", start, "end:", end)
					found = true
					break
				}
			}
		}
		
		if (!found) break
		
	}
		
	console.log("> finale: start:", start, "end:", end, "=", end - start + 1)
	sum += end - start + 1
	console.log("> sum:", sum)
 
}

console.log("sum", sum)
