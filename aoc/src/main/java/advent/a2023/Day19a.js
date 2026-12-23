const fs = require('fs');

function parseInput(lines) {
    let workflows = [];
    let parts = [];
    let mode = "workflows";
    let re = /^(.+){(.+)}/g;

    let network = "";

    for (let i = 0; i < lines.length; i++) {
        console.log("---- line", lines[i]);

        if (mode == "workflows") {
            if (lines[i].length == 0) {
                mode = "parts";
            } else {
                let groups = [...lines[i].matchAll(re)];
                console.log(" > groups", groups);
                console.log(" > id", groups[0][1], "=", groups[0][2]);
                let splits = groups[0][2].split(",");
                console.log("  > splits", splits);
                let conds = [];
                for (let j = 0; j < splits.length - 1; j++) {
                    let condSplits = splits[j].split(":");
                    conds.push({ test: condSplits[0], do: condSplits[1] });
                    console.log("  > condSplits", condSplits, "=", { test: condSplits[0], do: condSplits[1] });
                    network += groups[0][1] + " " + condSplits[1] + "\n";
                }
                console.log("> conds", conds);
                let workflow = { conds: conds, otherwise: splits[splits.length - 1] };
                console.log("> workflow", workflow);
                workflows[groups[0][1]] = workflow;
                network += groups[0][1] + " " + splits[splits.length - 1] + "\n";
            }
        } else {
            let line = lines[i].replaceAll("=", ":");
            console.log("line", line);
            let obj2 = eval("obj = " + line);
            parts.push(obj2);
            console.log("obj2", obj2);
        }
    }

    console.log("network\n", network);
    return { parts, workflows };
}

resolve1 = (filePath) => {
	
	const fileContent = fs.readFileSync(filePath, 'utf-8');
	const lines = fileContent.split('\n');
	for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()

	let { parts, workflows } = parseInput(lines);	
            
    var x, m, a, s, check
	
	let sum = 0
	
	for (let part of parts) {
		console.log("---- part", part)
		x = part.x
		m = part.m
		a = part.a
		s = part.s

		let wfId = "in"
		
		while (true) {
			let workflow = workflows[wfId]
			console.log(" > workflow", wfId, "=", workflow)
			
			let wfIdSuiv = workflow.otherwise
			
			for (let cond of workflow.conds) {
				console.log(" > cond", cond)
				eval("check = " + cond.test)
				console.log(" > check", check)
				if (check) {
					wfIdSuiv = cond.do
					break
				}
			}
			console.log(" > wfIdSuiv", wfIdSuiv)
			
			if (wfIdSuiv == "R") {
				break
			}

			if (wfIdSuiv == "A") {
				sum += x + m + a + s
				break
			}
			wfId = wfIdSuiv
		}
		
	}
	
	console.log("return", sum)
	return sum
}

function DFS(combi, wfId, workflows) {
    console.log("--- DFS", combi, "wfId", wfId)
    
    if (wfId == "R") {
        console.log(" > REFUSED")
        return 0;
    }
    
    if (wfId == "A") {
        let nbCombis = (combi.x.max + 1 - combi.x.min) * (combi.m.max + 1 - combi.m.min)
                     * (combi.a.max + 1 - combi.a.min) * (combi.s.max + 1 - combi.s.min);
        console.log(" > Accepted", nbCombis)
        return nbCombis
    }
    
    let sum = 0;
            
    let workflow = workflows[wfId]
    console.log(" > workflow", wfId, "=", workflow)
    
    let selectedCombi = {}
    let unSelectedCombi = {}
            
    for (let cond of workflow.conds) {
        console.log(" > cond", cond, ",", cond.test[0])

        for (const [key, value] of Object.entries(combi)) {
          console.log(key, "=", value);
          
          selectedCombi[key] = {}
          unSelectedCombi[key] = {}
          
          if (cond.test[0] == key) {
              console.log("*** key");
              let valueCond = ~~cond.test.substring(2)
              if (cond.test[1] == "<") {
                  selectedCombi[key].min = value.min;
                  selectedCombi[key].max = valueCond - 1;
                  
                  unSelectedCombi[key].min = valueCond;
                  unSelectedCombi[key].max = value.max;
                  
              } else {
                  unSelectedCombi[key].min = value.min;
                  unSelectedCombi[key].max = valueCond;
                 
                  selectedCombi[key].min = valueCond + 1;
                  selectedCombi[key].max = value.max;
                  
              }
               
          } else {
              selectedCombi[key] = {min: value.min, max: value.max};
              unSelectedCombi[key] = {min: value.min, max: value.max};
          }
        }
        
        console.log("selectedCombi", selectedCombi)
        console.log("unSelectedCombi", unSelectedCombi)
        
        sum += DFS(selectedCombi, cond.do, workflows)
        combi = unSelectedCombi

    }
        
    sum += DFS(unSelectedCombi, workflow.otherwise, workflows)

    return sum;
}

resolve2 = (filePath) => {
    
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const lines = fileContent.split('\n');
    for (let i = 0; i < lines.length; i++) lines[i] = lines[i].trim()

    let { parts, workflows } = parseInput(lines);   
    
    let initialCombi = {x: {min: 1, max: 4000}, m: {min: 1, max: 4000}, a: {min: 1, max: 4000}, s: {min: 1, max: 4000}}        
    let sumCombinaison = DFS(initialCombi, "in", workflows);
    
    console.log("sumCombinaison", sumCombinaison)
    return sumCombinaison
}

if (19114 != resolve1('../../../resources/a2023/input19a.txt')) throw("Exemple exo1")

if (432434 != resolve1('../../../resources/a2023/input19f.txt')) throw("jdd exo1")

if (167409079868000 != resolve2('../../../resources/a2023/input19a.txt')) throw("Exemple exo2")

if (132557544578569 != resolve2('../../../resources/a2023/input19f.txt')) throw("jdd exo2")

console.log("done")
