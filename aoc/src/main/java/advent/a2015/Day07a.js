const fs = require('fs');

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2015/input07f2.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

let variables = []

while (lines.length > 0) {
	let line = lines.shift().trim()
    console.log("----- line:", line)
    
    if (line.match(/^(\w+) -> (\w+)/g)) {
		
        let affect = line.matchAll(/^(\w+) -> (\w+)/g)
		affect = [...affect][0]
		//console.log(" > affectation", affect)
		let v = affect[1][0].match(/[0-9]/) ? ~~affect[1] : variables[affect[1]]
		console.log("  >", affect[2], "=", v, "affect[1][0].match(/[0-9]/)", affect[1][0].match(/[0-9]/))
		
		if (v == undefined) {
			console.log("  > v undefined")
			lines.push(line)
		} else {
			variables[affect[2]] = v
			console.log("  > variables[", affect[2], "] = ", variables[affect[2]])
		}
		
	} else if (line.match(/^(\w+) (\w+) (\w+) -> (\w+)/g)) {
		
		console.log(" > operation")
		let affect = line.matchAll(/^(\w+) (\w+) (\w+) -> (\w+)/g)
		affect = [...affect][0]
		//console.log(" > op", affect)
		
		let v1 = affect[1][0].match(/[0-9]/) ? ~~affect[1] : variables[affect[1]]
		let v2 = affect[3][0].match(/[0-9]/) ? ~~affect[3] : variables[affect[3]]
		
		if (v1 == undefined) {
			console.log("  > v1 undefined")
			lines.push(line)
		
		} else if (v2 == undefined) {
			console.log("  > v2 undefined")
			lines.push(line)
			
		} else {
			switch (affect[2]) {
			  case 'AND':
				console.log([affect[4]], "=", v1, "&", v2) 
			    variables[affect[4]] = v1 & v2 
			    break;
	
			  case 'OR':
			    variables[affect[4]] = v1 | v2 
			    break;
	
			  case 'LSHIFT':
			    variables[affect[4]] = v1 << v2 
			    break;
	
			  case 'RSHIFT':
			    variables[affect[4]] = v1 >> v2 
			    break;
	
			  default:
			    console.error(`Probleme op ${affect[2]}.`);
			    return
			    
			}
		}
				
	} else if (line.match(/^NOT (\w+) -> (\w+)/g)) {
		//console.log(" > not")
		
		let affect = line.matchAll(/^NOT (\w+) -> (\w+)/g)
		affect = [...affect][0]
		//console.log(" > not", affect)
		
		let v = affect[1][0].match(/[0-9]/) ? ~~affect[1] : variables[affect[1]]
		
		if (v == undefined) {
			console.log("  > v undefined")
			lines.push(line)
		
		} else {
			variables[affect[2]] = ~v & 0xFFFF
			
		}
	
	} else {
	    console.error("Problem");
	    return
	}

}

t = []
for (k in variables) t.push(k)
t.sort()
	
for (k of t) {
	console.log(k, "=", variables[k])
}

console.log("variables[a] (46065/14134)", variables['a'])
