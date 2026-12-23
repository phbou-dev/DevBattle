const fs = require('fs');

console.log("start")

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2022/input09a.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

let h_x = 0
let h_y = 0

let t_x = 0
let t_y = 0

let set = new Set()

let key = t_x + ":" + t_y
set.add(key)

for (const line of lines) {
    if (line.length == 0) break;
	console.log("line", line)

    let p = line.split(" ")
    
	for (i=0; i < ~~p[1]; i++) {
		let h_x_old = h_x
		let h_y_old = h_y
	
	    if (p[0] == "U") h_y++;
	    if (p[0] == "D") h_y--;
	    if (p[0] == "L") h_x--;
	    if (p[0] == "R") h_x++;
	    
	    if (Math.abs(h_x - t_x) == 1 && Math.abs(h_y - t_y) == 1) {
			console.log(">>> diag")			
		} else if ((Math.abs(h_x - t_x) == 2 && Math.abs(h_y - t_y) == 0) || (Math.abs(h_x - t_x) == 0 && Math.abs(h_y - t_y) == 2)) {
			console.log(">>> tout droit")
			t_x = h_x_old
	    	t_y = h_y_old
		} else if (Math.abs(h_x - t_x) + Math.abs(h_y - t_y) == 3) {
			console.log(">>> tout droit apres diag")
			t_x = h_x_old
	    	t_y = h_y_old
	    } else {
			console.log("What the fuck ?", Math.abs(h_x - t_x), Math.abs(h_y - t_y))
		}
		
	    let key = t_x + ":" + t_y
	    set.add(key)
	    console.log("> h:(", h_x, ",", h_y, "), t:(", t_x, ",", t_y, ") = ", set.size)
	}
}

console.log("set.size", set.size)

console.log("done (5883)")