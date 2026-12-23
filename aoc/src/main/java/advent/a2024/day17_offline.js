/*
A cause du manque de clarté de l'encodage des nombres en js, seul l'exo1 a été résolu en js.

Voir le code java pour avoir plus d'explications.
*/

let fileContentSample = `Register A: 729
Register B: 0
Register C: 0

Program: 0,1,5,4,3,0`
let linesSample = fileContentSample.split('\n');

let fileContent = `Register A: 25358015
Register B: 0
Register C: 0

Program: 2,4,1,1,7,5,0,3,4,7,1,6,5,5,3,0`
let lines = fileContent.split('\n');

//let INSTR_CODE = "adv,bxl,b st & 111,jnz,bxc,out,bdv,cdv".split(",");
let INSTR_CODE = "A = A >>,B = B ^,B = 111 &,jnz,B = B ^ C,out 111 &,B = A >> ,C = A >> ".split(",");
let IS_COMBO = "1,0,1,0,0,1,0,0".split(",").map(Number);
let USE_OPERAND = "1,1,1,1,0,1,1,1".split(",").map(Number);

let A, B, C;

function resolve1(lines, debug) {
    if (debug) console.log("------------------------------------------------------------");
    
    A = parseInt(lines[0].trim().substring(12));
    B = parseInt(lines[1].trim().substring(12));
    C = parseInt(lines[2].trim().substring(12));
    let instr = lines[4].substring(9).trim().split(",").map(Number)
    
    if (debug) console.log("---- i", lines[4].substring(9))
    if (debug) console.log("instr", instr)
      
    let ptr = 0;
    let output = []
        
    while (ptr < instr.length) {
      if (debug) {
        console.log("---- ptr", ptr, ", A:", A, "8x" + A.toString(8), ", B:", B, "8x" + B.toString(8),
           ", C:", C, "8x" + C.toString(8))
        console.log("instr:", "(", instr[ptr] + ", " + instr[ptr+1], ")", INSTR_CODE[instr[ptr]],
          USE_OPERAND[instr[ptr]] ? (IS_COMBO[instr[ptr]] ? "Combo: " + getComboTitle(instr[ptr+1]) : "Literal: " + instr[ptr + 1]) : "");  
        console.log("");
      }
              
      switch (instr[ptr]) {
        case 0: // adv
          A = A >> getCombo(instr[ptr + 1])
          break;
        
        case 1: // bxl
          B = B ^ instr[ptr + 1]
          break;

        case 2: // bst
          B = getCombo(instr[ptr + 1]) & 0b111
          break;

        case 4: // bxc
          B = B ^ C
          break;

        case 5: // out
          output.push(getCombo(instr[ptr + 1]) & 0b111)
          if (debug) console.log(getCombo(instr[ptr + 1]) & 0b111)
          break;

        case 6: // bdv
          B = A >> getCombo(instr[ptr + 1])
          break;

        case 7: // cdv
          C = A >> getCombo(instr[ptr + 1])
          break;
      }
      
      if (instr[ptr] == 3 && A != 0) {
        ptr = instr[ptr + 1]
      } else {
        ptr += 2
      }
      
      //if (debug) console.log(" > ptr", ptr, "A", A, "B", B, "C", C)
    }

    let result = output.join(",");
    console.log("result", result)
    return result
}

function getCombo(n) {
  if (n == 4) return A;
  if (n == 5) return B;
  if (n == 6) return C;
  if (n == 7) throw new Error("Invalid operand: " + n);
  return n;  
}

function getComboTitle(n) {
  if (n == 4) return "A";
  if (n == 5) return "B";
  if (n == 6) return "C";
  if (n == 7) throw new Error("Invalid operand: " + n);
  return "value " + n;  
}

console.time("traitement");
//------------------------------------------------------------
if (resolve1(`Register A: 10
Register B: 0
Register C: 0

Program: 5,0,5,1,5,4`.split('\n'), true) != "0,1,2") throw new Error("A0")
//------------------------------------------------------------
if (resolve1(`Register A: 2024
Register B: 0
Register C: 0

Program: 0,1,5,4,3,0`.split('\n'), true) != "4,2,5,6,7,7,7,7,3,1,0") throw new Error("A1")
//------------------------------------------------------------
if (resolve1(`Register A: 0
Register B: 29
Register C: 0

Program: 1,7`.split('\n'), true) != "") throw new Error("A1")
//------------------------------------------------------------
if (resolve1(`Register A: 0
Register B: 2024
Register C: 43690

Program: 4,0`.split('\n'), true) != "") throw new Error("A1")
//------------------------------------------------------------
if (resolve1(`Register A: 117440
Register B: 0
Register C: 0

Program: 0,3,5,4,3,0`.split('\n'), true) != "0,3,5,4,3,0") throw new Error("A1")
//------------------------------------------------------------

if (resolve1(linesSample, true) != "4,6,3,5,6,3,5,2,1,0") throw new Error("A2")
console.log("exo 1 / sample OK");

if (resolve1(lines, true) != "2,7,2,5,1,2,7,3,7") throw new Error("B")
console.log("exo 1 / jdd OK");

console.timeEnd("traitement");
