function printGrid(x, y, width, height) {
	let t=[]
	for (let h=0; h<height; h++) {
		t.push(".".repeat(width).split(""))
	}
	
	for (let i=9; i>=1; i--) {
		t[y[i]][x[i]] = "" + i
	}
	t[y[0]][x[0]] = "H"
		
	for (let h=height-1; h>=0; h--) {
		console.log(t[h].join(""))
	}
}

const fs = require('fs');

console.log("start")

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2022/input09a.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');
console.log("fileContent", fileContent)

let x = []
let y = []

for (let i=0; i <10; i++) {
	x.push(0)
	y.push(0)
}

//printGrid(x, y, 6, 5)

let set = new Set()

let key = x[9] + ":" + y[9]
set.add(key)

for (const line of lines) {
    if (line.length == 0) break;
	console.log("-------- line", line)
	console.log("x=", x.join(","), "y=", y.join(","))
		
    let p = line.split(" ")
    let max = ~~p[1]
    console.log("max", max)
    
	for (let k=0; k < max; k++) {
			    
	    console.log("k", k)
		
	    if (p[0] == "U") y[0]++;
	    if (p[0] == "D") y[0]--;
	    if (p[0] == "L") x[0]--;
	    if (p[0] == "R") x[0]++;
	    
	    for (j=1; j<10; j++) {
		
		    if (Math.abs(x[j] - x[j-1]) == 1 && Math.abs(y[j] - y[j-1]) == 1) {
				console.log("  >>> diag immobile")
							
			} else if (x[j] - x[j-1] == 2 && y[j] - y[j-1] == 0) {
				console.log("  >>> tout droit a gauche")
				x[j]--
				 
			} else if (x[j] - x[j-1] == -2 && y[j] - y[j-1] == 0) {
				console.log("  >>> tout droit a droite")
				x[j]++
				 
			} else if (x[j] - x[j-1] == 0 && y[j] - y[j-1] == 2) {
				console.log("  >>> tout droit")
		    	y[j]--
				 
			} else if (x[j] - x[j-1] == 0 && y[j] - y[j-1] == -2) {
				console.log("  >>> tout droit")
		    	y[j]++
		    	
			} else if (Math.abs(x[j] - x[j-1]) == 2 && Math.abs(y[j] - y[j-1]) == 2) {
				console.log("  >>> diag on bouge")
				x[j] += x[j-1] > x[j] ? 1 : -1 
		    	y[j] += y[j-1] > y[j] ? 1 : -1
		    	
			} else if (Math.abs(x[j] - x[j-1]) + Math.abs(y[j] - y[j-1]) == 3) {
				console.log("  >>> tout droit apres diag")
				x[j] += x[j-1] > x[j] ? 1 : -1 
		    	y[j] += y[j-1] > y[j] ? 1 : -1
		    	
		    } else {
				console.log("  What the fuck ?", Math.abs(x[j] - x[j-1]), Math.abs(y[j] - y[j-1]))
			}
			
			console.log(" > node", j, " h:(", x[0], ",", y[0], "), t:(", x[9], ",", y[9], ") = ", set.size)
		}
		
		//printGrid(x, y, 6, 5)
				
	    let key = x[9] + ":" + y[9]
	    set.add(key)
	    console.log(" > h:(", x[0], ",", y[0], "), t:(", x[9], ",", y[9], ") = ", set.size)

	}

}

console.log("set.size", set.size)

console.log("done (5883)")