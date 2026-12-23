/*

#INTERVALS Recherche d'une cellule non couverte par des radars
*/

const fs = require('fs');

const re = /Sensor at x=(.*), y=(.*): closest beacon is at x=(.*), y=(.*)/g

getMatchGroups = (regex, string) => {
	const array = [...string.matchAll(regex)];
	console.log("> array", array);
	return array[0]
}

function deletex(intervals, del) {
    
  for (let i = 0; i < intervals.length; i++) {
    let inter = intervals[i]
    if (del.to < inter.from) break
    if (del.from > inter.to) continue 

    if (del.from <= inter.from) {
      if (del.to < inter.to) {
        inter.from = del.to + 1
        break
      } else {
        intervals.splice(i, 1)
        i--
      }
    } else {
      if (del.to < inter.to) {
        let newInter =
            {from: del.to + 1, to: inter.to}
        i++
        intervals.splice(i, 0, newInter)
        
        inter.to = del.from - 1
        break 
      } else {
        inter.to = del.from - 1
      }
    }
  }
}

function getCoverage(sensors, line) {
    let coverageInLine = [];
    
    let min = Number.MAX_SAFE_INTEGER
    let max = Number.MIN_SAFE_INTEGER

    for (let i = 0; i < sensors.length; i++) {
        //console.log("sensor", i, sensors[i]);
        let distLine = Math.abs(sensors[i].y - line);
        //console.log("> distLine", distLine);

        if (distLine <= sensors[i].dist) {
            let coverage = {
                from: sensors[i].x - Math.abs(sensors[i].dist - distLine),
                to: sensors[i].x + Math.abs(sensors[i].dist - distLine)
            };
            min = Math.min(min, coverage.from)
            max = Math.max(max, coverage.to)
            //console.log("> coverage", coverage);
            coverageInLine.push(coverage);
        } else {
            //console.log("> too far");
        }

    }
    return {min: min, max: max, coverages : coverageInLine};
}

function resolve(lines, SIZE) {
    let sensors = []
    let minX = 99999999, maxX = -99999999

    // Parsing des lignes
        
    for (let i = 0; i < lines.length; i++) {
    	let line = lines[i].trim();
        if (line.length == 0) break;
        
        console.log("--------- line", line);
    
    	let groups = getMatchGroups(re, line)
    	console.log("> groups", groups);
    	let sx = parseInt(groups[1])
    	let sy = parseInt(groups[2])  
    	let bx = parseInt(groups[3])
    	let by = parseInt(groups[4])  
    	let dist = (sx > bx ? sx - bx : bx - sx) + (sy > by ? sy - by : by - sy)
    	sensors.push({x: sx, y: sy, dist: dist})
    	
    	minX = Math.min(minX, sx - dist)
    	maxX = Math.max(maxX, sx + dist)
    }
    
    console.log("sensors", sensors);
    console.log("X min:", minX, ", max: ", maxX);
    
    let x, y
    
    for (y = 0; y <= SIZE; y++) {
        if (y % 1000 == 0) console.log("line:", y)
        let coverageInLine = getCoverage(sensors, y);
        //console.log("coverageInLine", coverageInLine)
    
        let intervals = [{from: 0, to: SIZE}]
        //console.log("intervals AV", intervals)
        
        for (let coverage of coverageInLine.coverages) {
            deletex(intervals, coverage)
            if (intervals.length == 0) break
        } 
        
        if (intervals.length > 0) {
            console.log("intervals AP", intervals)
            x = intervals[0].from
            break
        }
    }
    
    console.log("x", x, "y", y)
    
    let res = 4000000 * x + y
    console.log("*** response: ", res)
    
    return res
        
}

/////////////////////////////////////////////////////////////////////////////////////////

const lines0 = `Sensor at x=2, y=18: closest beacon is at x=-2, y=15
Sensor at x=9, y=16: closest beacon is at x=10, y=16
Sensor at x=13, y=2: closest beacon is at x=15, y=3
Sensor at x=12, y=14: closest beacon is at x=10, y=16
Sensor at x=10, y=20: closest beacon is at x=10, y=16
Sensor at x=14, y=17: closest beacon is at x=10, y=16
Sensor at x=8, y=7: closest beacon is at x=2, y=10
Sensor at x=2, y=0: closest beacon is at x=2, y=10
Sensor at x=0, y=11: closest beacon is at x=2, y=10
Sensor at x=20, y=14: closest beacon is at x=25, y=17
Sensor at x=17, y=20: closest beacon is at x=21, y=22
Sensor at x=16, y=7: closest beacon is at x=15, y=3
Sensor at x=14, y=3: closest beacon is at x=15, y=3
Sensor at x=20, y=1: closest beacon is at x=15, y=3`

console.log("lines0", lines0)
 
if (resolve(lines0.split("\n"), 20) != 56000011) throw new Error("A0") 
console.log("jdd demo OK")

const filePath = 'E:/eclipse/BattleDev/projet_aoc/src/main/resources/a2022/input15f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines1 = fileContent.split('\n');
 
if (resolve(lines1, 4000000) != 10382630753392) throw new Error("A") 
console.log("jdd final OK")
