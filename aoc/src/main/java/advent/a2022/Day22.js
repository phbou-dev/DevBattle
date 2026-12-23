const fs = require('fs');
const YEAR = "2022"
const DAY = "22"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');


if (resolve1(linesSample, true) != 6032) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 144244) throw new Error("A")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 5031) throw new Error("A")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 138131) throw new Error("A")
console.log("exo 2 / jdd OK");

function resolve1(lines, debug) {
    //        Right             Down         Left               up
    let dir = [{x: 1, y: 0}, {x: 0, y: 1}, {x: -1, y: 0}, {x: 0, y: -1}]
    
    let plan = []
    let W = 0
    for (let line of lines) {
        line = line.substring(0, line.length-1);
        
        console.log("--line", line)
        if (line.length == 0) break;
        
        W = Math.max(W, line.length)
        plan.push(line)

    }
    for (let line of plan) console.log("plan", line)
    let H = plan.length
    console.log("H", H, "W", W) 
    
    // Calculate first and last cell of each line
    let lineStart = Array(H)
    let lineEnd = Array(H)
    for (let y = 0; y < H; y++) {
        lineStart[y] = plan[y].search(/\S/);
        lineEnd[y] = plan[y].length - 1 
    }
    if (debug) console.log("lineStart", lineStart.join(", "))
    if (debug) console.log("lineEnd", lineEnd.join(", ")) 
    
    // Calculate first and last cell of each column
    let colStart = Array(W).fill(H)
    let colEnd = Array(W).fill(0)
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < plan[y].length; x++) {
            if (plan[y][x] != " ") {
                colStart[x] = Math.min(colStart[x], y)
                colEnd[x] = Math.max(colEnd[x], y)
            } 
        }
    } 
    if (debug) console.log("colStart", colStart.join(", "))
    if (debug) console.log("colEnd", colEnd.join(", ")) 
               
    let commands = lines[lines.length - 1]
    let pos = lines[0].indexOf(".");
    let curr = {x: pos, y: 0, dir: 0};
    
    while (commands.length > 0) {
        if (debug) console.log("curr", curr, "commands", commands)
        if (commands.startsWith("R")) {
            curr.dir = (curr.dir + 1) % 4
            if (debug) console.log("> new dir", curr.dir)
            commands = commands.substring(1)
            
        } else if (commands.startsWith("L")) {
            curr.dir = (curr.dir + 3) % 4
            if (debug) console.log("> new dir", curr.dir)
            commands = commands.substring(1)
            
        } else {
            let steps = -1
            if (commands.match(/^\d\d\d\d/g)) {
                steps = ~~commands.substring(0, 4)
                commands = commands.substring(4)
                if (debug) console.log("> step(4)", steps, "commands", commands)
            } else if (commands.match(/^\d\d\d/g)) {
                steps = ~~commands.substring(0, 3)
                commands = commands.substring(3)
                if (debug) console.log("> step(3)", steps, "commands", commands)                
            } else if (commands.match(/^\d\d/g)) {
                steps = ~~commands.substring(0, 2)
                commands = commands.substring(2)
                if (debug) console.log("> step(2)", steps, "commands", commands)
            } else {
                steps = ~~commands.substring(0, 1)
                commands = commands.substring(1)
                if (debug) console.log("> step(1)", steps, "commands", commands)
            }
            
            for (let step = 0; step < steps; step++) {
                if (debug) console.log("> step", step)
                
                //if (debug) console.log(" > dir[curr.dir].x", dir[curr.dir].x, "dir[curr.dir].y", dir[curr.dir].y)
                let x1 = curr.x + dir[curr.dir].x
                let y1 = curr.y + dir[curr.dir].y
                if (x1 >= 0 && x1 < W && y1 >= 0 && y1 < H && x1 < plan[y1].length && plan[y1][x1] != " ") {
                    if (debug) console.log("  > next cell; x1", x1, "y1", y1, "plan[y1].length", plan[y1].length)
                } else {
                    if (debug) console.log("  > opp cell; x1", x1, "y1", y1, "plan[y1].length", plan[y1].length, "plan[y1].length", plan[y1].length)
                    // Find the cell on the opposite side
                    switch (curr.dir) {
                      case 0:
                        x1 = lineStart[y1]
                        break;
                      case 2:
                        x1 = lineEnd[y1]
                        break;
                      case 1:
                        y1 = colStart[x1]
                        break;
                      case 3:
                        y1 = colEnd[x1]
                        break;
                    }
                    if (debug) console.log("    > new cell; x1", x1, "y1", y1)
                }

                if (plan[y1][x1] == ".") {
                    if (debug) console.log("  > walk; x1", x1, "y1", y1)
                    curr.x = x1
                    curr.y = y1
                } else {
                    if (debug) console.log("  > block; x1", x1, "y1", y1)
                    break;
                }

            }
            
        }
    }
    
    console.log("final position", curr)
    
    let result = 1000 * (curr.y + 1) + 4 * (curr.x + 1) + curr.dir
    
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
    //        Right             Down         Left               up
    let dir = [{x: 1, y: 0}, {x: 0, y: 1}, {x: -1, y: 0}, {x: 0, y: -1}]
    
    let plan = []
    let W = 0
    for (let line of lines) {
        line = line.substring(0, line.length-1);
        
        console.log("--line", line)
        if (line.length == 0) break;
        
        W = Math.max(W, line.length)
        plan.push(line)

    }
    
    let rtTable;
    if (W < 50) {
        rtTable = getRoutingTableForSample()
    } else {
        rtTable = getRoutingTableForJdd();
    }
    for (let line of plan) console.log("plan", line)
    let H = plan.length
    console.log("H", H, "W", W) 
    
    // Calculate first and last cell of each line
    let lineStart = Array(H)
    let lineEnd = Array(H)
    for (let y = 0; y < H; y++) {
        lineStart[y] = plan[y].search(/\S/);
        lineEnd[y] = plan[y].length - 1 
    }
    if (debug) console.log("lineStart", lineStart.join(", "))
    if (debug) console.log("lineEnd", lineEnd.join(", ")) 
    
    // Calculate first and last cell of each column
    let colStart = Array(W).fill(H)
    let colEnd = Array(W).fill(0)
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < plan[y].length; x++) {
            if (plan[y][x] != " ") {
                colStart[x] = Math.min(colStart[x], y)
                colEnd[x] = Math.max(colEnd[x], y)
            } 
        }
    } 
    if (debug) console.log("colStart", colStart.join(", "))
    if (debug) console.log("colEnd", colEnd.join(", ")) 
               
    let commands = lines[lines.length - 1]
    let pos = lines[0].indexOf(".");
    let curr = {x: pos, y: 0, dir: 0};
    
    while (commands.length > 0) {
        if (debug) console.log("curr", curr, "commands", commands)
        if (commands.startsWith("R")) {
            curr.dir = (curr.dir + 1) % 4
            if (debug) console.log("> new dir", curr.dir)
            commands = commands.substring(1)
            
        } else if (commands.startsWith("L")) {
            curr.dir = (curr.dir + 3) % 4
            if (debug) console.log("> new dir", curr.dir)
            commands = commands.substring(1)
            
        } else {
            let steps = -1
            if (commands.match(/^\d\d\d\d/g)) {
                steps = ~~commands.substring(0, 4)
                commands = commands.substring(4)
                if (debug) console.log("> step(4)", steps, "commands", commands)
            } else if (commands.match(/^\d\d\d/g)) {
                steps = ~~commands.substring(0, 3)
                commands = commands.substring(3)
                if (debug) console.log("> step(3)", steps, "commands", commands)                
            } else if (commands.match(/^\d\d/g)) {
                steps = ~~commands.substring(0, 2)
                commands = commands.substring(2)
                if (debug) console.log("> step(2)", steps, "commands", commands)
            } else {
                steps = ~~commands.substring(0, 1)
                commands = commands.substring(1)
                if (debug) console.log("> step(1)", steps, "commands", commands)
            }
            
            let newDir = curr.dir;
            for (let step = 0; step < steps; step++) {
                if (debug) console.log("> step", step)
                
                //if (debug) console.log(" > dir[curr.dir].x", dir[curr.dir].x, "dir[curr.dir].y", dir[curr.dir].y)
                let x1 = curr.x + dir[curr.dir].x
                let y1 = curr.y + dir[curr.dir].y
                if (x1 >= 0 && x1 < W && y1 >= 0 && y1 < H && x1 < plan[y1].length && plan[y1][x1] != " ") {
                    if (debug) console.log("  > next cell; x1", x1, "y1", y1, "plan[y1].length", plan[y1].length)
                } else {
                    if (debug) console.log("  > opp cell; x1", x1, "y1", y1)
                    
                    let key = "" + curr.x + ";" + curr.y + ";" + curr.dir;
                    let nextCell = rtTable[key]
                    if (nextCell == undefined) throw new Error("no route for " + key)
                    x1 = nextCell.x
                    y1 = nextCell.y
                    newDir = (nextCell.dir + 2) % 4;
                    
                    if (debug) console.log("    > new cell; x1", x1, "y1", y1)
                }

                if (plan[y1][x1] == ".") {
                    if (debug) console.log("  > walk; x1", x1, "y1", y1)
                    curr.x = x1
                    curr.y = y1
                    curr.dir = newDir;
                } else {
                    if (debug) console.log("  > block; x1", x1, "y1", y1)
                    break;
                }

            }
            
        }
    }
    
    console.log("final position", curr)
    
    let result = 1000 * (curr.y + 1) + 4 * (curr.x + 1) + curr.dir
    
    console.log("result", result)
    return result
}

function getRoutingTableForSample() {
//   0123456789012345
//  0        .e..    
//  1        ....    
//  2        C..B    
//  3        ....    
//  4..E...C.....    
//  5............    
//  6G..........A    
//  7..F...D.....    
//  8        .....a..
//  9        D......B
// 10        ........
// 11        .f...g..

    let rtTable = []
    for (let i = 0; i < 4; i++) {
        let from, to

        // Aa
        from = {x: 11, y: 7-i, dir:0}
        to = {x: 12+i, y: 8, dir:3}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // B
        from = {x: 11, y: 3-i, dir:0}
        to = {x: 15, y: 8+i, dir:0}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // C
        from = {x: 8, y: 3-i, dir:2}
        to = {x: 7-i, y: 4, dir:3}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // D
        from = {x: 8, y: 8+i, dir:2}
        to = {x: 7-i, y: 12, dir:1}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // Ee
        from = {x: 3-i, y: 4, dir:3}
        to = {x: 8+i, y: 0, dir:1}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // Ff
        from = {x: 3-i, y: 7, dir:1}
        to = {x: 8+i, y: 11, dir:1}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // Gg
        from = {x: 0, y: 7-i, dir:2}
        to = {x: 12+i, y: 11, dir:1}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from
        
    }
    return rtTable;
}

function getRoutingTableForJdd() {
    //                     1    1 
    //              45    90    4 
    //         0    90    90    9
    //   0           +---G++---F+
    //               |    ||    |
    //               D    ||    C
    //  49           +----++B---+
    //  50           +----+       
    //               |    b      
    //               A    |      
    //  99           +----+       
    //  100    +---a++----+       
    //         d    ||    c       
    //         |    ||    |       
    //  149    +----++E---+       
    //  150    +----+             
    //         |    e            
    //         |    |             
    //         g    |             
    //  199    +---f+ 
    
    let rtTable = []
    for (let i = 0; i < 50; i++) {
        let from, to

        // Aa
        from = {x: 50, y: 99-i, dir:2}
        to = {x: 49-i, y: 100, dir:3}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // Bb
        from = {x: 100+i, y: 49, dir:1}
        to = {x: 99, y: 50+i, dir:0}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // Cc
        from = {x: 149, y: 49-i, dir:0}
        to = {x: 99, y: 100+i, dir:0}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // Dd
        from = {x: 50, y: 49-i, dir:2}
        to = {x: 0, y: 100+i, dir:2}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // Ee
        from = {x: 50+i, y: 149, dir:1}
        to = {x: 49, y: 150+i, dir:0}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // Ff
        from = {x: 149-i, y: 0, dir:3}
        to = {x: 49-i, y: 199, dir:1}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from

        // Gg
        from = {x: 99-i, y: 0, dir:3}
        to = {x: 0, y: 199-i, dir:2}
        rtTable[""+from.x+";"+from.y+";"+from.dir] = to
        rtTable[""+to.x+";"+to.y+";"+to.dir] = from
        
    }
    return rtTable;
}
    