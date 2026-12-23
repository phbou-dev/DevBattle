
function resolve1(lines, debug) {
	let line = lines[0].trim();
    if (debug) console.log("--line", line);
        
    let buttons = parseInput(line);

    let values = new Set();
    
    bfs(buttons, 0, 3, 0, values, "", debug);
    console.log("values", values.size);    
    let result = 0;  
    values.forEach(value => {result += value;});
    
    console.log("result", result)
    return result
}

function parseInput(line) {
    let inputs = line.split(" ");
    let buttons = [];    
    for (let input of inputs) {
        if (input.length == 3) {
            buttons.push({action: "append", value: input[1], cmd: input});
        } else if (input[1] == "*") {   
            buttons.push({action: "*", value: input[2], cmd: input});
        } else if (input[1] == "/") {   
            buttons.push({action: "/", value: input[2], cmd: input});
        } else if (input[2] == "-") {   
            buttons.push({action: "->", value: input[1], by: input[4], cmd: input});
        } else {   
            buttons.push({action: input, cmd: input});
        }
    }
    return buttons;
}

function recurse(buttons, depth, MAX_DEPTH, value, values, soluce, debug) {
    if (value > 9999) return;
    
    if (!values.has(value)) {
        if (debug) console.log("value", value, "soluce", soluce);
        values.add(value);
    } else if (MAX_DEPTH == INFINITE_LOOP) {
        return;
    }
        
    if (depth == MAX_DEPTH) return;
    
    for (let button of buttons) {
        let newValue = value;
        if (button.action == "append") {
           if (value == 0) {
               newValue = parseInt(button.value);
           } else {
               newValue = parseInt(value.toString() + button.value);
           }
           recurse(buttons, depth + 1, MAX_DEPTH, newValue, values, soluce + button.cmd, debug)
 
        } else if (button.action == "*") {
           newValue = value * parseInt(button.value);
           recurse(buttons, depth + 1, MAX_DEPTH, newValue, values, soluce + button.cmd, debug)
            
        } else if (button.action == "/") {
            newValue = Math.floor(value / parseInt(button.value));
            recurse(buttons, depth + 1, MAX_DEPTH, newValue, values, soluce + button.cmd, debug)
               
        } else if (button.action == "->") {
            let s = value.toString();
            newValue = parseInt(s.replaceAll(button.value, button.by));
            recurse(buttons, depth + 1, MAX_DEPTH, newValue, values, soluce + button.cmd, debug)
             
        } else if (button.action == "[oct]") {
            newValue = parseInt(value.toString(8));
            recurse(buttons, depth + 1, MAX_DEPTH, newValue, values, soluce + button.cmd, debug)
            
        } else if (button.action == "[bksp]") {
            newValue = 0;
            if (value > 9) {
                newValue = parseInt(value.toString().substring(0, value.toString().length - 1));
            }
            recurse(buttons, depth + 1, MAX_DEPTH, newValue, values, soluce + button.cmd, debug)
               
        }
    } 
}

function resolve2(lines, debug) {
    let line = lines[0].trim();
    if (debug) console.log("--line", line);
        
    let buttons = parseInput(line);

    let values = new Set();

    bfs(buttons, 0, 999_999, 0, values, "", debug);
    console.log("values", values.size);    
    let result = 0;  
    values.forEach(value => {result += value;});

    console.log("result", result)
    return result
}

function bfs(buttons, depth, MAX_DEPTH, value, values, soluce, debug) {

    let queue = [];
    queue.push({depth: depth, value: value});
    
    while (queue.length > 0) {
        let current = queue.shift();
        let value = current.value;
        
        if (debug) console.log("value", value);
        values.add(value);
        
        if (current.depth >= MAX_DEPTH) continue;
    
        for (let button of buttons) {
            let newValue = value;
            if (button.action == "append") {
               if (value == 0) {
                   newValue = parseInt(button.value);
               } else {
                   newValue = parseInt(value.toString() + button.value);
               }
     
            } else if (button.action == "*") {
               newValue = value * parseInt(button.value);
                
            } else if (button.action == "/") {
                newValue = Math.floor(value / parseInt(button.value));
                   
            } else if (button.action == "->") {
                let s = value.toString();
                newValue = parseInt(s.replaceAll(button.value, button.by));
                 
            } else if (button.action == "[oct]") {
                newValue = parseInt(value.toString(8));
                
            } else if (button.action == "[bksp]") {
                newValue = 0;
                if (value > 9) {
                    newValue = parseInt(value.toString().substring(0, value.toString().length - 1));
                }
            }
            
            if (newValue <= 9999 && !values.has(newValue)) queue.push({depth: current.depth + 1, value: newValue});
            
        }
    } 
}

const fs = require('fs');
const YEAR = "2026"
const DAY = "05"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 4268) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 21813) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 35332647) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 41811222) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(from, to, step) {
	if (to == undefined) {
		to = from;
		from = 0;
	}
	if (step == undefined) step = 1;
		 
	let arr=[];
	for(let i=from;i<to;i+=step)arr.push(i);
	return arr;
}