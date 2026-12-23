/*

Solution : créer un tableau à 3 dimmensions et indiquer dans chaque cellule si elle est occupée ou non.

Pour l'exo2, on décalle le solide pour avoir un espace tout autour et on fait un BFS à 3 dimmensions
pour quels sont les faces que l'on voit de l'extérieur.

#BFS3D #3D #FORM Forme en 3D
*/
const fs = require('fs');

function resolve(lines, exo) {
    let cubes = []
    let min = Number.MAX_SAFE_INTEGER
    let max = Number.MIN_SAFE_INTEGER

    // Parsing des lignes
        
    for (let i = 0; i < lines.length; i++) {
    	let line = lines[i].trim();
        if (line.length == 0) break;
        
        console.log("--------- line", line);
        let cube = line.split(",").map(Number)
        min = Math.min(min, cube[0], cube[1], cube[2])
        max = Math.max(max, cube[0], cube[1], cube[2])
        cubes.push(cube)

    }
    
    // Init du cube dans l'espace
    
    console.log("min", min, "max", max)
    max += 3
   
    let space = Array(max)
    for (let x = 0; x < max; x++) {
        space[x] = Array(max)
        for (let y = 0; y < max; y++) {
            space[x][y] = Array(max).fill(-1)
        }
    }

    for (let cube of cubes) {
        space[cube[0]+1][cube[1]+1][cube[2]+1] = 6
        //console.log("cube x", cube[0], "y", cube[1], "z", cube[2])
    }
    
    let vectors = [{x: 1, y: 0, z: 0}, {x: -1, y: 0, z: 0},
                   {x: 0, y: 1, z: 0}, {x: 0, y: -1, z: 0},
                   {x: 0, y: 0, z: 1}, {x: 0, y: 0, z: -1}]
    
    // Calcul faces non connectées (exo 1)
    
    let x, y, z, x1, y1, z1, v
    
    let ctr = 0
    
    for (x = 0; x < max; x++) {
        for (y = 0; y < max; y++) {
            for (z = 0; z < max; z++) {
                
                if (space[x][y][z] > -1) {
                    //console.log("> cube x", x, "y", y, "z", z)
                    ctr += 6
                    for (v of vectors) {
                        x1 = x + v.x
                        y1 = y + v.y
                        z1 = z + v.z
                        if (x1 >= 0 && x1 < max && y1 >= 0 && y1 < max && z1 >= 0 && z1 < max) {
                            if (space[x1][y1][z1] > -1) ctr--
                        }
                    }
                }                
            }
        }
    }
    console.log("*** ctr: ", ctr)

    // Calcul surface extérieure (exo 2)
    
    let ctr2 = 0
    let stack = [{x: 0, y: 0, z: 0}]
    space[0][0][0] = -2
    
    while (stack.length > 0) {
        let cell = stack.shift();
        //console.log("> cell: ", cell)
                
        for (v of vectors) {
            x1 = cell.x + v.x
            y1 = cell.y + v.y
            z1 = cell.z + v.z
            if (x1 >= 0 && x1 < max && y1 >= 0 && y1 < max && z1 >= 0 && z1 < max) {
                if (space[x1][y1][z1] > -1) {
                    ctr2++
                } else if (space[x1][y1][z1] == -1) {
                    stack.push({x: x1, y: y1, z: z1})
                    space[x1][y1][z1] = -2
                }
                
            }
        }
    }
    console.log("*** ctr2: ", ctr2)

    let res = exo == 1 ? ctr : ctr2    
    console.log("*** response: ", res)
    
    return res
        
}

/////////////////////////////////////////////////////////////////////////////////////////

const lines0 = `2,2,2
1,2,2
3,2,2
2,1,2
2,3,2
2,2,1
2,2,3
2,2,4
2,2,6
1,2,5
3,2,5
2,1,5
2,3,5`

console.log("lines0", lines0)
 
if (resolve(lines0.split("\n"), 1) != 64) throw new Error("A0") 
console.log("jdd demo OK")

const filePath = '../../../resources/a2022/input18.txt';
const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines1 = fileContent.split('\n');
 
if (resolve(lines1, 1) != 3396) throw new Error("A") 
console.log("jdd final OK")

 
if (resolve(lines0.split("\n"), 2) != 58) throw new Error("B0") 
console.log("jdd demo exo 2 OK")

if (resolve(lines1, 2) != 2044) throw new Error("A") 
console.log("jdd final exo 2 OK")
