/*
Code téléchargé car je ne trouvais pas pourquoi mon code ne fonctionnait pas.
*/

function parse(input) {
  return input.map((x) => [Number(x)]);
}

function move(fromIndex, toIndex, xs) {
  const remove = (i) => xs.splice(i, 1);
  const insert = (x, i) => xs.splice(i, 0, x);
  const x = xs[fromIndex % xs.length];
  remove(fromIndex % xs.length);
  insert(x, toIndex % xs.length);
}

function mix(xs, numMixes = 1) {
  //const mixed = xs.map(AOC.identity);
  const mixed = [...xs];
  for (let i = 0; i < numMixes; i++) {
    xs.forEach((x) => {
      const xPos = mixed.indexOf(x);
      move(xPos, xPos + x[0], mixed);
    });
  }
  return mixed;
}

function coords(xs) {
   const indexOfZero = xs.indexOf(0);
   let pos1 = (indexOfZero + 1000) % xs.length;
   let pos2 = (indexOfZero + 2000) % xs.length;
   let pos3 = (indexOfZero + 3000) % xs.length;
   
   console.log("> pos of zero", indexOfZero, "pos1", pos1, "pos2", pos2, "pos3", pos3);
   console.log("> values", xs[indexOfZero], xs[pos1], xs[pos2], xs[pos3]);
   
  return (
    xs[(indexOfZero + 1000) % xs.length] +
    xs[(indexOfZero + 2000) % xs.length] +
    xs[(indexOfZero + 3000) % xs.length]
  );
}

function resolve1(lines, debug) {
    let result = coords(mix(parse(lines)).flat());
    console.log("result", result)
    return result
}

function resolve2(lines, debug) {
}

const fs = require('fs');
const YEAR = "2022"
const DAY = "20"
let filePath = `../../../resources/a${YEAR}/input${DAY}a.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 3) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 8721) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != -1) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != -1) throw new Error("D")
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