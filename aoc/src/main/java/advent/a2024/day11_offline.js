let fileContentSample = `125 17`;
let fileContent = `7568 155731 0 972 1 6919238 80646 22`

let cache = []
let hits = 0;

function resolve1(line, N, debug) {
    console.log("------- resolve1 N", N)
    
    let result = 0;
    let numbers = line.split(" ").map(Number)
    for (let number of numbers) {
      if (debug) console.log("--- number", number)
      
      let stack = [{n: number, rest: N}]
      while (stack.length > 0) {
        let e = stack.shift()
        if (debug) console.log(" > e", e)
        if (e.rest == 0) {
          result++
          //if (result % 1000 == 0) console.log(">", result)
        } else if (e.n == 0) {
          stack.unshift({n: 1, rest: e.rest - 1})
        } else {
          let s = "" + e.n
          if ((s.length % 2) == 0) {
            let mid = s.length >> 1
            stack.unshift({n: parseInt(s.substring(0, mid)), rest: e.rest - 1})
            let n2 = parseInt(s.substring(mid))
            //if (n2 == 0) n2 = 1;
            stack.unshift({n: n2, rest: e.rest - 1})
          } else {
            stack.unshift({n: e.n * 2024, rest: e.rest - 1})
          }
        }
      }
    }
    console.log("result", result)
    return result
}

function resolve2(line, N, debug) {
    console.log("------- resolve2 N", N)
    
    let result = 0;
    let numbers = line.split(" ").map(Number)
    for (let number of numbers) {
      if (debug) console.log("--- number", number)
      
      result += recurse(number, N)
    }
    console.log("result", result)
    return result
}

function recurse(n, rest) {
  
  let key = "" + n + ";" + rest;
  let alreadyCalculatedValue = cache[key];
  if (alreadyCalculatedValue != undefined) {
    hits++
    return alreadyCalculatedValue;
  }
  
  let ret;
   
  if (rest == 0) {
    ret = 1;
  } else if (n == 0) {
    ret = recurse(1, rest - 1)
  } else {

    let s = "" + n
    if (s.length % 2 == 0) {
      let mid = s.length >> 1
      ret = recurse(parseInt(s.substring(0, mid)), rest - 1)
          + recurse(parseInt(s.substring(mid)), rest - 1);
    } else {
      ret = recurse(n * 2024, rest - 1);
    }
  }
  
  cache[key] = ret;
  return ret;
}

console.time("traitement");

// Non récursif

if (resolve1(fileContentSample, 1, true) != 3) throw new Error("A1")
if (resolve1(fileContentSample, 2, true) != 4) throw new Error("A1")
if (resolve1(fileContentSample, 3, true) != 5) throw new Error("A1")
if (resolve1(fileContentSample, 4, true) != 9) throw new Error("A1")
if (resolve1(fileContentSample, 5, true) != 13) throw new Error("A1")

if (resolve1(fileContentSample, 6, true) != 22) throw new Error("A1")
console.log("exo 1 / sample OK");

if (resolve1(fileContentSample, 25, false) != 55312) throw new Error("A1")
console.log("exo 1 / sample OK");

if (resolve1(fileContent, 25, false) != 186424) throw new Error("B")
console.log("exo 1 / jdd OK");

// Récursif

if (resolve2(fileContentSample, 1, true) != 3) throw new Error("A1")
if (resolve2(fileContentSample, 2, true) != 4) throw new Error("A1")
if (resolve2(fileContentSample, 3, true) != 5) throw new Error("A1")
if (resolve2(fileContentSample, 4, true) != 9) throw new Error("A1")
if (resolve2(fileContentSample, 5, true) != 13) throw new Error("A1")

if (resolve2(fileContentSample, 6, true) != 22) throw new Error("A1")
console.log("exo 1 / sample OK");

if (resolve2(fileContentSample, 25, false) != 55312) throw new Error("A1")
console.log("exo 1 / sample OK");

if (resolve2(fileContent, 25, false) != 186424) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(fileContent, 75, false) != 219838428124832) throw new Error("B")
console.log("exo 1 / jdd OK");

//for (let c in cache) console.log("c", c)

console.log("hits", hits)
console.timeEnd("traitement");
