/*
Exo 1 :
Pas la pein de boucler 100 fois pour trouver les nouvelles coordonnées. Il faut juste multiplier
par 100 le vecteur vitesse et prendre le reste de la division par la largeur pour x ou la hauteur
pour y.

Exo 2 : 
En réalité, on cherche un sapin de Noel.
On va balayer toutes les secondes une par une et voir à chaque fois combien de robot sont présents
dans un triangle dessiné au millieu.
On fixe le seuil à 200 pour tester et, par chance, on trouve quelque chose qui est en réalité un
petit sapin stylisé au centre de la figure.

Autre solution "générique" qui sélectionne la solution qui rassemble le plus de robots à moins de
20 cases du centre (en distance Manhattan).

*/

function resolve1(lines, H, W, N, debug) {
    console.log("---- H", H, "W", W);
    
    let plan = Array(H)
    for (let y = 0; y < H; y++) plan[y] = Array(W).fill(".");
    
    let x1 = (W >> 1) - 1;
    let x2 = W - 1- x1;
    let y1 = (H >> 1) - 1;
    let y2 = H - 1- y1;
    console.log(" > x1", x1, "x2", x2, "y1", y1, "y2", y2);
    
    let sum = [0, 0, 0, 0]
        
    for (let line of lines) {
        console.log("--line", line)
        line = line.trim();
        
        let p = [...line.matchAll(/p=(\w+),(\w+) v=(.+),(.+)/g)][0]
        if (debug) console.log("> p", p);
        let [px, py, vx, vy] = p.slice(1, 5).map(Number)
        console.log(" > px", px, "py", py, "vx", vx, "vy", vy);
        
        while (vx < 0) vx += W; // Inutile mais c'est un test pour l'exo 2
        while (vy < 0) vy += H;
        console.log("  > px", px, "py", py, "vx", vx, "vy", vy);
        
        let x = (px + N * vx) % W
        if (x < 0) x += W
       
        let y = (py + N * vy) % H
        if (y < 0) y += H
        
        plan[y][x] = "x";
        
        if ((x <= x1 || x >= x2) && (y <= y1 || y >= y2)) {
            let k = (x <= x1 ? 0 : 1)
            k += (y >= y2 ? 2 : 0)
            sum[k]++;
        } 
    }
    
    for (let y = 0; y < H; y++) plan[y] = console.log("plan", plan[y].join(""))
    
    console.log("sum", sum);
    let result = sum[0] * sum[1] * sum[2] * sum[3];
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    const H = 103, W = 101;
    console.log("---- H", H, "W", W);
    
    let centre_x = W >> 1;
    
    // Génération d'un arbre sous la forme d'un gros triangle.
    
    const TREE = Array(H);
    for (let y = 0; y < H; y++) TREE[y] = Array(W).fill(".");
    
    for (let i = 0; i < 50; i++) {
        let y = i + 25;
        for (let x = centre_x - i; x <= centre_x + i; x++) {
            TREE[y][x] = "#";
        }
    }
    
    for (let y = 0; y < H; y++) console.log("TREE", TREE[y].join(""))
    
    const MIN_OK = 200;

    const robots = [];
                
    for (let line of lines) {
        if (debug) console.log("--line", line)
        line = line.trim();
        
        let p = [...line.matchAll(/p=(\w+),(\w+) v=(.+),(.+)/g)][0]
        if (debug) console.log("> p", p);
        let [px, py, vx, vy] = p.slice(1, 5).map(Number)
        if (debug) console.log(" > px", px, "py", py, "vx", vx, "vy", vy);
        
        while (vx < 0) vx += W;
        while (vy < 0) vy += H;
        robots.push({px: px, py: py, vx: vx, vy: vy});

    }
    
    let result = 0;
    
    for (let i = 1; i <= 10_000; i++) {
        if (i % 1_000 == 0) console.log("i=", i);
        
        let plan = Array(H)
        for (let y = 0; y < H; y++) plan[y] = Array(W).fill(".");
        
        let nbOk = 0;
        
        for (let robot of robots) {
            let x = (robot.px + i * robot.vx) % W
            if (x < 0) x += W
           
            let y = (robot.py + i * robot.vy) % H
            if (y < 0) y += H
            
            if (TREE[y][x] == "#" && plan[y][x] == ".") {
                nbOk++;
            }
            plan[y][x] = "x";
        }
        
        if (nbOk > MIN_OK) {  
            console.log("----", i, "nbOk", nbOk)  
            for (let y = 0; y < H; y++) plan[y] = console.log("plan", plan[y].join(""))
            result = i;
            break;
        }
    }
    
    console.log("result", result)
    return result
}

function resolve2b(lines, debug) {
    const H = 103, W = 101;
    console.log("---- H", H, "W", W);
    
    let centre_x = W >> 1;
    let centre_y = H >> 1;
    const MAX_DIST = 20;
    const MIN_OK = 20;

    const robots = [];
                
    for (let line of lines) {
        if (debug) console.log("--line", line)
        line = line.trim();
        
        let p = [...line.matchAll(/p=(\w+),(\w+) v=(.+),(.+)/g)][0]
        if (debug) console.log("> p", p);
        let [px, py, vx, vy] = [...line.matchAll(/p=(\d+),(\d+) v=(-?\d+),(-?\d+)/g)][0].slice(1, 5).map(Number)
        if (debug) console.log(" > px", px, "py", py, "vx", vx, "vy", vy);
        robots.push({px: px, py: py, vx: vx, vy: vy});
    }
    
    let best = MIN_OK;
    let result = 0;
    
    for (let i = 1; i <= 10_000; i++) {
        if (i % 1_000 == 0) console.log("i=", i);
        
        let plan = Array(H)
        for (let y = 0; y < H; y++) plan[y] = Array(W).fill(".");
        
        let nbOk = 0;
        
        for (let robot of robots) {
            let x = (robot.px + i * robot.vx) % W
            if (x < 0) x += W
           
            let y = (robot.py + i * robot.vy) % H
            if (y < 0) y += H
            
            let dist = Math.abs(x - centre_x) + Math.abs(y - centre_y)
            if (dist < MAX_DIST) {
                nbOk++;
            }
            plan[y][x] = "x";
        }
        
        if (nbOk > best) {  
            console.log("----", i, "nbOk", nbOk)  
            for (let y = 0; y < H; y++) plan[y] = console.log("plan", plan[y].join(""))
            result = i;
            best = nbOk;
        }
    }
    
    console.log("result", result)
    return result
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "14"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, 7, 11, 100, true) != 12) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, 103, 101, 100, false) != 228410028) throw new Error("B")
console.log("exo 1 / jdd OK");

// Pas trouvé de sapin sur le JDD d'exemple

if (resolve2b(lines, false) != 8258) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");