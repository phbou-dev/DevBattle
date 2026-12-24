const { init, killThreads } = require('z3-solver');

async function demo () {
    const { Context, em } = await init();
    const { Solver, Int } = new Context('main');

    const x = Int.const('x');
    const y = Int.const('y');
    const s = new Solver();
    
    s.add(x.mul(4).add(y.mul(2)).eq(14));
    s.add(x.mul(2).sub(y).eq(1));
    
    if ((await s.check()) === 'sat') {
      const m = s.model();
      console.log('x =', m.eval(x).toString(), 'y =', m.eval(y).toString());
    }

}

async function resolve1(lines, target, debug) {
    const { Context, em } = await init();
    const { Solver, Real } = new Context('main');
    
    lines = lines.map(line => line.trim());
        
    const regexAt = /^(\w+) is at (\d+),(\d+)$/g
    const regexFrom = /^(\w+) is (\S+),(\S+) from (\w+)$/g
    const regexBetween = /^(\w+) is between (\w+) and (\w+)$/g
    
    let instrs = [];
    for (let line of lines) {
        if (debug) console.log("--line", line);
        if (line.match(regexAt)) {
            let groups = [...line.matchAll(regexAt)][0];
            let [id, x, y] = groups.slice(1, 4)
            console.log("line AT: id", id, "x", x, "y", y)
            instrs.push({id, type: "AT", x: parseInt(x), y: parseInt(y)});
        } else if (line.match(regexFrom)) {
            let groups = [...line.matchAll(regexFrom)][0];
            let [id, dx, dy, from] = groups.slice(1, 5)
            console.log("line FROM: id", id, "dx", parseInt(dx), "dy", parseInt(dy), "from", from);
            instrs.push({id, type: "FROM", dx: parseInt(dx), dy: parseInt(dy), from});
        } else if (line.match(regexBetween)) {
            let groups = [...line.matchAll(regexBetween)][0];
            let [id, c1, c2] = groups.slice(1, 4)
            console.log("line BETWEEN: id", id, "c1", c1, "c2", c2);
            instrs.push({id, type: "BETWEEN", children: [c1, c2]});
        } else {
            console.log("line:", line);
            throw new Error("Invalid Line")
        }
        
    }
    
    // Création de la liste des variables (ou points)

    let variables = new Set();
    instrs.forEach(instr => {
        variables.add(instr.id);
        if (instr.type == "FROM") variables.add(instr.from);
        if (instr.type == "BETWEEN") variables.add(instr.children[0]).add(instr.children[1]);
    });
    
    // Création des inconnus à rechercher
    
    let unknowns = new Map();
    variables.forEach(variable => {
        let key_x = variable + "_x";
        unknowns.set(key_x, Real.const(key_x));
        let key_y = variable + "_y";
        unknowns.set(key_y, Real.const(key_y));
    });
    
    const s = new Solver();
    
    // Ajout des équations
    
    instrs.forEach(instr => {
        if (instr.type == "AT") {
            console.log("AT:", instr.id + "_x", unknowns.has(instr.id + "_x"), "=", instr.x)
            s.add(unknowns.get(instr.id + "_x").eq(instr.x));
                        
            console.log("AT:", instr.id + "_y", unknowns.has(instr.id + "_y"), "=", instr.y)
            s.add(unknowns.get(instr.id + "_y").eq(instr.y));
        }
        if (instr.type == "FROM") {
            console.log("FR:", instr.id + "_x", unknowns.has(instr.id + "_x"), "-", instr.from + "_x", unknowns.has(instr.from + "_x"), "=", instr.dx)
            s.add(unknowns.get(instr.id + "_x").sub(unknowns.get(instr.from + "_x")).eq(instr.dx));
            console.log("FR:", instr.id + "_y", unknowns.has(instr.id + "_y"), "-", instr.from + "_y", unknowns.has(instr.from + "_y"), "=", instr.dy)
            s.add(unknowns.get(instr.id + "_y").sub(unknowns.get(instr.from + "_y")).eq(instr.dy));
        }
        if (instr.type == "BETWEEN") {
            console.log("BT:", "2x", instr.id + "_x", unknowns.has(instr.id + "_x"), "-", instr.children[0] + "_x", unknowns.has(instr.children[0] + "_x"), "-", instr.children[1] + "_x", unknowns.has(instr.children[1] + "_x"), "= 0")                        
            s.add(unknowns.get(instr.id + "_x").mul(2).sub(unknowns.get(instr.children[0] + "_x")).sub(unknowns.get(instr.children[1] + "_x")).eq(0));           
            console.log("BT:", "2x", instr.id + "_y", unknowns.has(instr.id + "_y"), "-", instr.children[0] + "_y", unknowns.has(instr.children[0] + "_y"), "-", instr.children[1] + "_y", unknowns.has(instr.children[1] + "_y"), "= 0")            
            s.add(unknowns.get(instr.id + "_y").mul(2).sub(unknowns.get(instr.children[0] + "_y")).sub(unknowns.get(instr.children[1] + "_y")).eq(0));
        }
    });
    
    let res = await s.check();
    console.log("res", res);
        
    let result;
    //if (res === 'sat') {
      const m = s.model();
      unknowns.forEach((v, k) => console.log(k, "=", m.eval(v).toString()));
      result = Math.floor(m.eval(unknowns.get(target + "_x")))
                + "," + Math.floor(m.eval(unknowns.get(target + "_y")));
    //}
        
    console.log("result", result)
    return result
}


const fs = require('fs');
const YEAR = "2026"
const DAY = "07"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

//demo();
(async () => {
  await demo()
  if (await resolve1(linesSample, "SHOVEL", true) != "10185,13797") throw new Error("A")
  console.log("exo 1 / sample OK");

  if (await resolve1(lines, "SHOVEL", false) != "11165,19104") throw new Error("B")
  console.log("exo 1 / jdd OK");

  if (await resolve1(lines, "X", false) != "11999,14259") throw new Error("B")
  console.log("exo 2 / jdd OK");
})();

//let resolve1Ret = resolve1(linesSample, true);
//console.log("resolve1Ret", resolve1Ret)

//if (resolve1(linesSample, true) != "10185,13797") throw new Error("A")
//console.log("exo 1 / sample OK");

//killThreads();