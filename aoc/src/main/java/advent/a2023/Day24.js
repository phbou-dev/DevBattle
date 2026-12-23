/*

#PHYSICS #GEOMETRY Grellons qui tombent en 3D
*/
const fs = require('fs');

function parseInput(filePath) {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const lines = fileContent.split('\n');
    for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim();

    let hailstones = [];
    for (let i = 0; i < lines.length; i++) {
        //console.log("lines[i]", lines[i]);
        let hailstone = {};
        hailstone.coords = lines[i].split("@")[0].split(',').map(s => Number(s.trim()));
        hailstone.v = lines[i].split("@")[1].split(',').map(s => Number(s.trim()));
        hailstone.a = hailstone.v[1] / hailstone.v[0];
        hailstone.b = hailstone.coords[1] - (hailstone.coords[0] * hailstone.a);
/*        
        // -3, 1, 2   =>   2, -3, 1
        
        let temp = hailstone.coords[0]
        hailstone.coords[0] = hailstone.coords[2]
        hailstone.coords[2] = hailstone.coords[1]
        hailstone.coords[1] = temp
        
        temp = hailstone.v[0]
        hailstone.v[0] = hailstone.v[2]
        hailstone.v[2] = hailstone.v[1]
        hailstone.v[1] = temp
*/        
        //console.log("hailstone", hailstone);
        hailstones.push(hailstone);
    }
    return hailstones;
}

/**
 * On reçoit des équations paramétriques à 2 dimensions : coordonnées c*a, c*b et vecteur directeur v*a, v*b
 */

function checkIntersection(c1a, c1b, v1a, v1b, c2a, c2b, v2a, v2b) {
    //console.log("checkIntersection", c1a, c1b, v1a, v1b, c2a, c2b, v2a, v2b)
    
    let a1 = v1b / v1a;
    let b1 = c1b - (c1a * a1);
    
    let a2 = v2b / v2a;
    let b2 = c2b - (c2a * a2);
    
    //console.log("    > a1", a1, "a2", a2)
    
    if (a1 == a2) {
        //console.log("    > parallel", v1b, v1a, v2b, v2a)
        return undefined
    } else {
        let x = Math.round((b2 - b1) / (a1 - a2));
        let y = Math.round(a1 * x + b1)
        let t_i = (x - c1a) / v1a
        let t_j = (x - c2a) / v2a 
        //console.log("    > x", x, "y", y, "t_i", t_i, "t_j", t_j)
        
        if (t_i >= 0 && t_j >= 0) {
            return {x: x, y: y}
        } else {
            //console.log("    > in the past > x", x, "y", y)
            return undefined
        }
    }
        
}

resolve1 = (filePath, from, to) => {
	
	let hailstones = parseInput(filePath); 
	
	let ret = 0
	for (let i = 0; i < hailstones.length - 1; i++) {
		//console.log("> i", i, hailstones[i].coords, hailstones[i].v)
		for (let j = i + 1; j < hailstones.length; j++) {
			//console.log("  > j", j, hailstones[j].coords, hailstones[j].v)
			if (hailstones[i].a != hailstones[j].a) {
				let x = (hailstones[j].b - hailstones[i].b) / (hailstones[i].a - hailstones[j].a);
				let y = hailstones[i].a * x + hailstones[i].b
				let t_i = (x - hailstones[i].coords[0]) / hailstones[i].v[0] 
				let t_j = (x - hailstones[j].coords[0]) / hailstones[j].v[0] 
				//console.log("    > x", x, "y", y, "t_i", t_i, "t_j", t_j)
				if (x >= from && x <= to && y >= from && y <= to && t_i >= 0 && t_j >= 0) {
					//console.log(" > ok")
					ret++
				} else {
					//console.log(" > KO")
				}
			} else {
				//console.log("    > parallel")
			}
		}
	}

	console.log("return", ret)
	return ret;
}

resolve1b = (filePath, from, to) => {
    
    let hailstones = parseInput(filePath); 
    
    let ret = 0
    for (let i = 0; i < hailstones.length - 1; i++) {
        //console.log("> i", i, hailstones[i].coords, hailstones[i].v)
        for (let j = i + 1; j < hailstones.length; j++) {
            //console.log("  > j", j, hailstones[j].coords, hailstones[j].v)
            
            let intersection = checkIntersection(
                hailstones[i].coords[0], hailstones[i].coords[1],
                hailstones[i].v[0], hailstones[i].v[1], 
                hailstones[j].coords[0], hailstones[j].coords[1],
                hailstones[j].v[0], hailstones[j].v[1])
                
            if (intersection != undefined) {
                if (intersection.x >= from && intersection.x <= to && intersection.y >= from && intersection.y <= to) {
                    //console.log(" > ok")
                    ret++
                } else {
                    //console.log(" > KO")
                }
            } else {
                //console.log("    > parallel")
            }
        }
    }

    console.log("return", ret)
    return ret;
}

function areParallel(hailstones1, hailstones2, vx, vy, vz) {
    
    let ratio = (hailstones1.v[0] - vx) / (hailstones2.v[0] - vx)
    if ((hailstones1.v[1] - vy) == Math.round(ratio * (hailstones2.v[1] - vy))
            && (hailstones1.v[2] - vz) == Math.round(ratio * (hailstones2.v[2] - vz))) {
        //console.log("paralell", hailstones1, hailstones2, vx, vy, vz, ratio)
        //console.log((hailstones1.v[1] - vy), "==", Math.round(ratio * (hailstones2.v[1] - vy)))
        //console.log((hailstones1.v[2] - vz), "==", Math.round(ratio * (hailstones2.v[2] - vz)))
        return true;
    }
    return false;
}

function getCommonIntersection(hailstones, vx, vy, vz) {
    let intersection = undefined

    for (let i = 0; i < hailstones.length - 1; i++) {
        //console.log("> i", i, hailstones[i].coords, hailstones[i].v)
        for (let j = i + 1; j < hailstones.length; j++) {
            //console.log("  > j", j, hailstones[j].coords, hailstones[j].v)
            
            if (areParallel(hailstones[i], hailstones[j], vx, vy, vz)) continue;
            
            let intersection1 = checkIntersection(
                hailstones[i].coords[0], hailstones[i].coords[1],
                hailstones[i].v[0] - vx, hailstones[i].v[1] - vy, 
                hailstones[j].coords[0], hailstones[j].coords[1],
                hailstones[j].v[0] - vx, hailstones[j].v[1] - vy)
            
            //console.log("intersection1", intersection1)
            
            let intersection2 = checkIntersection(
                hailstones[i].coords[1], hailstones[i].coords[2],
                hailstones[i].v[1] - vy, hailstones[i].v[2] - vz, 
                hailstones[j].coords[1], hailstones[j].coords[2],
                hailstones[j].v[1] - vy, hailstones[j].v[2] - vz)
            
            //console.log("intersection2", intersection2)
            
            let intersection3 = checkIntersection(
                hailstones[i].coords[2], hailstones[i].coords[0],
                hailstones[i].v[2] - vz, hailstones[i].v[0] - vx, 
                hailstones[j].coords[2], hailstones[j].coords[0],
                hailstones[j].v[2] - vz, hailstones[j].v[0] - vx)
            
            //console.log("intersection3", intersection3)
            
            let thisIntersection = {}
            if (intersection1 != undefined) {
                thisIntersection.x = intersection1.x;
                thisIntersection.y = intersection1.y;
            }
            if (intersection2 != undefined) {
                if (thisIntersection.y == undefined) {
                    thisIntersection.y = intersection2.x;
                } else {
                    if (thisIntersection.y != intersection2.x) {
                        //console.log("A")
                        return undefined;
                    }
                }
                thisIntersection.z = intersection2.y;
            }
            if (intersection3 != undefined) {
                if (thisIntersection.x == undefined) {
                    thisIntersection.x = intersection3.y;
                } else {
                    if (thisIntersection.x != intersection3.y) {
                        //console.log("B")
                        return undefined;
                    }
                }
                if (thisIntersection.z == undefined) {
                    thisIntersection.z = intersection3.x;
                } else {
                    if (thisIntersection.z != intersection3.x) {
                        intersection = undefined
                        return undefined;
                    }
                }
            }
            
            //console.log("thisIntersection", thisIntersection)
            
            if (thisIntersection.x == undefined || thisIntersection.y == undefined
                    || thisIntersection.z == undefined) {
                //console.log("C")
                return undefined;
            }
            
            if (intersection == undefined) {
                intersection = thisIntersection
            } else {
                if (thisIntersection.x != intersection.x || thisIntersection.y != intersection.y
                        || thisIntersection.z != intersection.z) {
                    //console.log("D")
                    return undefined;
                }
            }
        }
    }
    return intersection;
}

if (2 != resolve1('../../../resources/a2023/input24a.txt', 7, 27)) throw("Exemple exo1")

if (15107 != resolve1('../../../resources/a2023/input24f.txt', 200_000_000_000_000, 400_000_000_000_000)) throw("jdd exo1")

if (2 != resolve1b('../../../resources/a2023/input24a.txt', 7, 27)) throw("Exemple exo1")

if (15107 != resolve1b('../../../resources/a2023/input24f.txt', 200_000_000_000_000, 400_000_000_000_000)) throw("jdd exo1")

console.log("done")
