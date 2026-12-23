const fs = require('fs');

//              0 U           1 R          2 D          3  L
var VECTOR = [{x:0, y:-1}, {x:1, y:0}, {x:0, y:1}, {x:-1, y:0}];
var slopes = "^>v<"
    
var W, H, ENTRY, EXIT

getCoords = (i) => {
	return {x: i % W, y: Math.floor(i / W)}
}

function bfs(plan, depart, nodeDuDepart, nodes, network, checkSlope) {
	//console.log("---- bfs: depart", depart, "nodeDuDepart", nodeDuDepart)

    let xMax = plan[0].length;
    let yMax = plan.length;
    let visited = Array(xMax * yMax).fill(false)
    visited[depart.y * W + depart.x] = true
    visited[nodeDuDepart] = true
    
    let pile = [depart]
	let len = 0
	let end
	
    while (pile.length > 0) {
        let noeud = pile.shift();
        let key = noeud.y * xMax + noeud.x;
        //console.log("> shift", noeud, "key", key)
        len++
        
        if (checkSlope && plan[noeud.y][noeud.x] != "." && plan[noeud.y][noeud.x] != slopes[noeud.dir]) {
			//console.log("> Mauvais sens : dir", noeud.dir, plan[noeud.y][noeud.x], slopes[noeud.dir])
			break;
		}
        
        if (nodes.get(key) != undefined) {
			end = key
			//console.log("> END", key)
			break;
		}

        for (let i = 0; i < VECTOR.length; i++) {
            let x1 = noeud.x + VECTOR[i].x;
            let y1 = noeud.y + VECTOR[i].y;
			
            if (x1 >= 0 && x1 < xMax && y1 >= 0 && y1 < yMax) {
				let k = y1 * xMax + x1;
				if (!visited[k] && plan[y1][x1] != "#") {
                    pile.push({x: x1, y: y1, dir: i});
                    visited[k] = true;
                }
            }
        }
        
    }
    
    if (end == undefined) {
    	//console.log("pas un arc valide")		
	} else {
		let arc = {
			from: nodeDuDepart,
			to : end,
			len: len 
		} 
		//console.log("arc", getCoords(nodeDuDepart),  getCoords(end), arc)
		network.get(nodeDuDepart).push(arc)
	}

}

function insertByWeight(pile, newNode) {
	//console.log("> newNode", newNode)
	let inserted = false;

	for (let i = 0; i < pile.length; i++) {
		if (newNode.len > pile[i].len) {
			pile.splice(i, 0, newNode)
			inserted = true
			break
		}	
	}
	if (!inserted) pile.push(newNode);
	//console.log(" > pile", pile)
}


function bfs2(network, depart, exit) {
	
	let pile = [{i: depart, trajet: new Set([depart]), len: 0}]
	let max = 0;
	let nbIterations = 0
	
	while (pile.length > 0) {
		nbIterations++
		let node = pile.shift()
		//console.log("shift", node)
		
		if (node.i == exit) {
			//console.log(" > exit", node)
			if (max < node.len) {
				max = node.len
				console.log(" > exit", node.len, "max", max)
			}
			continue
		}
		
		for (e of network.get(node.i)) {
			//console.log(" > arc", e)
			if (!node.trajet.has(e.to)) {
				let trajet = new Set(node.trajet)
				trajet.add(e.to)
				let newNode = {i: e.to, trajet: trajet, len: node.len + e.len}
				//insertByWeight(pile, newNode)
				pile.unshift(newNode)
				//pile.push(newNode)
			}
		}
		
	}
	console.log("nbIterations", nbIterations)	
	return max
}

resolve = (filePath, checkSlope) => {
	
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const lines = fileContent.split('\n');
	for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()
    
    W = lines[0].length;
    H = lines.length;
    ENTRY = 1
    EXIT = H * W - 2
    
	// Rechecher des noeuds
	
	let nodesDeparts = new Map()
	nodesDeparts.set(ENTRY, [{x: 1, y: 1, dir: 2}])
	nodesDeparts.set(EXIT, [])
	
	for (let y = 0; y < H; y++) {
		for (let x = 0; x < W; x++) {
			if (lines[y][x] != "#") {
				let ctr = 0;
				let departs = []
				
			    for (let i = 0; i < VECTOR.length; i++) {
		            let x1 = x + VECTOR[i].x;
		            let y1 = y + VECTOR[i].y;
		
		            if (x1 >= 0 && x1 < W && y1 >= 0 && y1 < H) {
		                if (lines[y1][x1] != "#") {
							ctr++
							departs.push({x: x1, y: y1, dir: i})
						}
		            }
		        }
				if (ctr > 2) {
					let k = y * W + x
					//console.log("noeud x", x, "y", y, "k", k, "departs", departs)
					nodesDeparts.set(k, departs)
				}
			}
		}
	}
	
	let network = new Map()
	
	nodesDeparts.forEach((value, key) => {
		network.set(key, [])
		for (depart of value) {
			bfs(lines, depart, key, nodesDeparts, network, checkSlope);
		}
	})
	
	network.forEach((value, key) => {
		console.log("Arcs from node", key, value)
	})
		
	let ret = bfs2(network, ENTRY, EXIT);
	console.log("return", ret)
	return [ret]
}
let t

t = resolve('../../../resources/a2023/input23a.txt', true)
if (t[0] != 94) throw("Exemple 1")

t = resolve('../../../resources/a2023/input23f.txt', true)
if (t[0] != 2178) throw("Final")

t = resolve('../../../resources/a2023/input23a.txt', false)
if (t[0] != 154) throw("Exemple 2")

// Ca mouline 2m40
t = resolve('../../../resources/a2023/input23f.txt', false)
if (t[0] != 6486) throw("Final")

console.log("done")
