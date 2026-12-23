
function resolve1(fromX, toX, fromY, toY, debug) {

	let minVX, maxVX;
	for (let i = 1; i < 500; i++) {
		if (debug) console.log("i", i, (i * (i + 1)) / 2);
		if (minVX == undefined && (i * (i + 1)) / 2 >= fromX) {
			minVX = i;
		}
		if ((i * (i + 1)) / 2 > toX) {
			maxVX = i - 1;
			break;
		}

	}
	console.log("minVX", minVX, "maxVX", maxVX);
	
	let result = -999_999_999;
	for (let vy = 0; vy < 500; vy++) {
		for (let vx = minVX; vx <= maxVX; vx++) {
			if (debug) console.log("---- vx", vx, "vy", vy);
			
			let maxYReached = 0;
			let x = 0;
			let y = 0;
			let vx2 = vx;
			let vy2 = vy;
			
			while (true) {
				x += vx2;
				y += vy2;
				//console.log("> x", x, "y", y);
				maxYReached = Math.max(maxYReached, y);
				
				if (x > toX || y < toY) {
					if (debug) console.log("Missed");
					break;
				}
				if (x >= fromX && x <= toX && y <= fromY && y >= toY) {
					if (debug) console.log("Success");
					result = Math.max(result, maxYReached);
					break;
				}
				
				if (vx2 < 0) vx2++;
				else if (vx2 > 0) vx2--;
				
				vy2--; 
			} 
			
			
		}
	}
    
    console.log("result", result)
    return result
}


function resolve2(fromX, toX, fromY, toY, debug) {

	let minVX, maxVX;
	for (let i = 1; i < 500; i++) {
		if (debug) console.log("i", i, (i * (i + 1)) / 2);
		if (minVX == undefined && (i * (i + 1)) / 2 >= fromX) {
			minVX = i;
		}
		if ((i * (i + 1)) / 2 > toX) {
			maxVX = i - 1;
			break;
		}

	}
	console.log("minVX", minVX, "maxVX", maxVX);
	
	let result = 0;
	for (let vy = toY; vy < 500; vy++) {
		for (let vx = minVX; vx <= toX; vx++) {
			if (debug) console.log("---- vx", vx, "vy", vy);
			
			let x = 0;
			let y = 0;
			let vx2 = vx;
			let vy2 = vy;
			
			while (true) {
				x += vx2;
				y += vy2;
				//if (debug) console.log("> x", x, "y", y);
				
				if (x > toX || y < toY) {
					break;
				}
				if (x >= fromX && x <= toX && y <= fromY && y >= toY) {
					if (debug) console.log("Success");
					result++;
					break;
				}
				
				if (vx2 < 0) vx2++;
				else if (vx2 > 0) vx2--;
				
				vy2--; 
			} 
			
			
		}
	}
    
    console.log("result", result)
    return result
}

console.time("traitement");

if (resolve1(20, 30, -5, -10, false) != 45) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(85, 145, -108, -163, false) != 13203) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(20, 30, -5, -10, false) != 112) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(85, 145, -108, -163, false) != 5644) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}