const fs = require('fs');
let filePath = '../../../resources/a2022/input21a.txt';
let fileContent = fs.readFileSync(filePath, 'utf-8');
let lines1 = fileContent.split('\n');

filePath = '../../../resources/a2022/input21.txt';
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');


if (resolve1(lines1, true) != 152) throw new Error("A")
console.log("exo 1 / demo OK");

if (resolve1(lines, false) != 232974643455000) throw new Error("A")
console.log("exo 1 / jdd OK");

if (resolve2(lines1, true) != 301) throw new Error("A")
console.log("exo 2 / demo OK");

if (resolve2(lines, false) != 3740214169961) throw new Error("A")
console.log("exo 2 / jdd OK");

function resolve1(lines, debug) {

    const regex1 = /(\w+): (\d+)/g
    const regex2 = /(\w+): (\w+) (\S) (\w+)/g
    
    let graph = []
    
    for (let line of lines) {
        
        console.log("--line", line)
        
        if (line.match(regex1)) {
            let groups = [...line.matchAll(regex1)][0]
            let [id, n] = groups.slice(1, 3)
            let node = {id: id, value: ~~n}
            if (debug) console.log(" > node", node)
            graph[id] = node
        } else if (line.match(regex2)) {
            let groups = [...line.matchAll(regex2)][0]
            let [id, id1, op, id2] = groups.slice(1, 5)
            let node = {id: id, id1: id1, id2: id2, op: op}
            if (debug) console.log(" > node", node)
            graph[id] = node         
        } else {
            throw new Error("invalid line: " + line)
        }

    }
    
    let result = dfs("root", graph)
    console.log("result", result)
    return result
}

function dfs(id, graph) {
    let node = graph[id]

    if (node.value != undefined) return node.value
    
    let val1 = dfs(node.id1, graph)
    let val2 = dfs(node.id2, graph)
    
    return eval("" + val1 + node.op + val2)
}

function resolve2(lines, debug) {

    const regex1 = /(\w+): (\d+)/g
    const regex2 = /(\w+): (\w+) (\S) (\w+)/g
    
    let graph = []
    
    for (let line of lines) {
        
        console.log("--line", line)
        
        if (line.match(regex1)) {
            let groups = [...line.matchAll(regex1)][0]
            let [id, n] = groups.slice(1, 3)
            let node = {id: id, value: ~~n}
            if (debug) console.log(" > node", node)
            graph[id] = node
        } else if (line.match(regex2)) {
            let groups = [...line.matchAll(regex2)][0]
            let [id, id1, op, id2] = groups.slice(1, 5)
            let node = {id: id, id1: id1, id2: id2, op: op}
            if (debug) console.log(" > node", node)
            graph[id] = node         
        } else {
            throw new Error("invalid line: " + line)
        }

    }
    
    let root = graph["root"]
    
    // On fait une liste des noeuds qui amènent à humn
    
    let linkedList = []
    linkedList.push("humn")
    
    dfs_isHumanAfter(root.id1, graph, linkedList)
    dfs_isHumanAfter(root.id2, graph, linkedList)
    console.log("linkedList", linkedList.join(", "))
    
    let result =  (linkedList.indexOf(root.id1) > -1 ? dfs(root.id2, graph) : dfs(root.id1, graph))
    console.log("result", result)

    let humanYell = {value : 0}
    let humnBranch = (linkedList.indexOf(root.id1) > -1 ? root.id1 : root.id2)
    dfs_yell(humnBranch, result, graph, linkedList, humanYell);
    
    console.log("humanYell", humanYell.value)
    return humanYell.value
}

function dfs_isHumanAfter(id, graph, linkedList) {

    let node = graph[id]

    if (node.value != undefined) return false
    if (node.id1 == "humn" || node.id2 == "humn") {
        linkedList.push(id)
        return true
    }
    
    let b1 = dfs_isHumanAfter(node.id1, graph, linkedList)
    let b2 = dfs_isHumanAfter(node.id2, graph, linkedList)
    
    if (b1 || b2) linkedList.push(id)
    return b1 || b2
}

function dfs_yell(id, objective, graph, linkedList, humanYell) {
        
    let node = graph[id]
    console.log("dfs_yell; id", id, "objective", objective, "node", node)
    
    if (id == "humn") {
        humanYell.value = objective
        return
    }
    if (node.value != undefined) return node.value
    
    // L'un des 2 id enfant fait obligatoirement parti de linkedList
    
    if (linkedList.indexOf(node.id1) == -1) {
        let val1 = dfs(node.id1, graph)
        console.log(" > val1", val1)
        let val2 = undefined;
        
        switch (node.op) {
          case '+':
              // obj = val1 + val2
              // val2 = obj - val1
              val2 = objective - val1
              console.log("a")
              break;
          case '-':
              // obj = val1 - val2
              // obj + val2 = val1
              // val2 = val1 - obj
              val2 = val1 - objective
              console.log("b")
              break;
          case '*':
              // obj = val1 * val2
              // val2 = obj / val1
              val2 = objective / val1
              console.log("c")
              break;
          case '/':
              // obj = val1 / val2
              // obj * val2 = val1
              // val2 = val1 / obj
              val2 = val1 / objective
              console.log("d")
              break;
          default:
            throw new Error("what this node ? " + node);
        }
        dfs_yell(node.id2, val2, graph, linkedList, humanYell)
        
    } else {
        let val1 = undefined;
        let val2 = dfs(node.id2, graph)
        console.log(" > val2", val2)
        
        switch (node.op) {
          case '+':
              // obj = val1 + val2
              // val1 = obj - val2
              val1 = objective - val2
              console.log("e")
              break;
          case '-':
              // obj = val1 - val2
              // val1 = obj + val2
              val1 = objective + val2
              console.log("f")
              break;
          case '*':
              // obj = val1 * val2
              // val1 = obj / val2
              val1 = objective / val2
              console.log("g")
              break;
          case '/':
              // obj = val1 / val2
              // val1 = obj * val2
              val1 = val2 * objective
              console.log("h")
              break;
          default:
            throw new Error("what this node ? " + node.op);
        }
        dfs_yell(node.id1, val1, graph, linkedList, humanYell)

    }
}

