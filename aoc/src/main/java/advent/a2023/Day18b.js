const fs = require('fs');

function surfaceV2(lines) {
    let vector = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }];

    let x = 0;
    let y = 0;

    let cumul = 0;
    let points = ["(0, 0)"] // Pour Geogebra
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        line.x1 = x;
        line.y1 = y;
        
        x += vector[line.dir].x * line.nb;
        y += vector[line.dir].y * line.nb;
        line.x2 = x;
        line.y2 = y;

        points.push(`(${line.x2}, ${line.y2})`)
        
        cumul += line.nb
		
	}
	console.log("Polygone(" + points.join(",") + ")") // Pour Geogebra
	
	console.log("cumul", cumul)
	
	// Calcul surface polygone avec la formule de Shoelace
	
	let cumulShoelace = 0
	   
    for (let i = 0; i < lines.length; i++) {
        let suiv = (i + 1) % lines.length
        
        cumulShoelace += lines[i].x2 * (lines[suiv].y2 - lines[i].y1)
    }
    let surface = cumulShoelace / 2	
	console.log("surface", surface)
	
	let result = surface + (cumul / 2) + 1
	
	console.log("result", result)
    return result
}

resolve2 = (filePath) => {
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const lines = fileContent.split('\n');
	for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()
		
	for (let i = 0; i < lines.length; i++) {
		console.log("---- line", lines[i])
		let splits = lines[i].split(" ")
		
		lines[i] = {dir: ~~splits[2][7], nb: parseInt(splits[2].substring(2, 7), 16)}
		console.log("                                           >", lines[i])
	}
	
    return surfaceV2(lines);
}

// Exemple :
// Réponse :  952408144115
// Géogébra : 952404941483 (Shoelace)
// diff            3202632
// total nb        6405262
// nb / 2          3202631

// JDD :
// Géogebra : 63806834773217 (Shoelace)
// Cumul nb = 164083180
// nb / 2 + 1 = 82041591
// = 63806916814808

// Shoelace formula ??

if (952408144115 != resolve2('../../../resources/a2023/input18a.txt')) throw("Exemple")
if (63806916814808 != resolve2('../../../resources/a2023/input18f.txt')) throw("Exemple")

console.log("done")
