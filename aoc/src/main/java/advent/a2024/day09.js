
function resolve1(lines, debug) {
    
    /*
    L'idée est de faire 2 listes, une des espaces libres et une des blocs de fichiers, et de faire des
    déplacements unitaires "virtuelle" des blocks.
    A chaque déplacement d'un bloc, on ajoute le produit (position * id) au checksum.
    */
   
    // Constitution des 2 listes
    
    let free = []
    let files = []
    
    let line = lines[0].trim();
    
    let type = 0;
    let offset = 0;
    let count = 0;
    
    for (let i = 0; i < line.length; i++) {
      let c = parseInt(line[i])
      if (type == 0) {
        files.push({id: count, pos : offset, len: c})
        count++
      } else {
        free.push({pos : offset, len: c})
      }
      
      offset += c
      type = 1 - type
    }

    if (debug) console.log("free", free)
    if (debug) console.log("files", files)

    files = files.reverse() // On va traiter les fichiers du dernier au premier

    let checksum = 0;
    
    while (files.length > 0) {
      let blocks = files.shift();
      if (debug) console.log("--> blocks", blocks)
      
      // On traite les bloc un un par un.
      while (blocks.len > 0) {
        if (debug) console.log(" > blocks", blocks)
      
        // On cherche un emplacement libre.
        // Si on en trouve pas alors offset = -1
        
        let freeOffset = -1;
        while (free.length > 0) { // On cherche le premier emplacement qui a des espaces libres
            let first = free[0]
            if (debug) console.log("  > first", first)
            
            if (first.pos > blocks.pos) { // L'espace libre est après le fichier, on s'arrète la.
              break;
            } else if (first.len > 0) { // Il y a de l'espace dispo, on le réserve et on sort.
              freeOffset = first.pos;
              first.len--; // L'espace libre se réduit d'un block
              first.pos++;
              if (debug) console.log("  > break", first)
              break;
            } else { // L'espace libre n'a plus de blocs libres, on le supprime.
              free.shift()
              if (debug) console.log("   > shift")
            }
        }
        
        if (debug) console.log("     > freeOffset", freeOffset)
        if (debug) console.log("   > blocks", blocks)
                
        let value = 0
        if (freeOffset > -1) {
          // On a trouvé un espace libre, le bloc est donc comptabilisé à cet emplacement.
          value = blocks.id * freeOffset;
          if (debug) console.log("a", blocks.id, freeOffset, value)
          
        } else {
          // On a pas trouvé d'espace libre, le bloc n'a donc pas bougé.
          // On va virtuellement réduire la taille du fichier d'un bloc. 
          value = blocks.id * blocks.pos;
          if (debug) console.log("b", blocks.id, blocks.pos, value)
          blocks.pos++;
        }
        blocks.len--;
        if (debug) console.log("     > value", value)
        checksum += value
      }
      
    }
        
    console.log("result", checksum)
    return checksum
}

function resolve2(lines, debug) {
    
    /*
    L'idée est de faire 2 listes, une des espaces libres et une des blocs de fichiers, et de faire des
    déplacements des blocks.
    On calcule le checksum quand tous les bloc ont été déplacés.
    */
   
    // Constitution des 2 listes
    
    let free = []
    let files = []
    
    let line = lines[0].trim();
    
    let type = 0;
    let offset = 0;
    let count = 0;
    
    for (let i = 0; i < line.length; i++) {
      let c = parseInt(line[i])
      if (type == 0) {
        files.push({id: count, pos : offset, len: c})
        count++
      } else {
        free.push({pos : offset, len: c})
      }
      
      offset += c
      type = 1 - type
    }

    if (debug) console.log("free", free)
    if (debug) console.log("files", files)
    
    // On balaye tous les fichiers dans l'ordre inverse
    
    files = files.reverse()
        
    for (let blocks of files) {
      if (debug) console.log("--> blocks", blocks)

      // On cherche un espace libre de taille suffisante et situé avant le fichier.

      for (let freeSpace of free) {      
          if (debug) console.log("> freeSpace", freeSpace)
          if (freeSpace.pos > blocks.pos) break;
          
          if (freeSpace.len >= blocks.len) {
            blocks.pos = freeSpace.pos
            freeSpace.pos += blocks.len
            freeSpace.len -= blocks.len
            if (debug) console.log("   > moved", blocks)
            if (debug) console.log("   > freeSpace", freeSpace)
            break;
          }
      }
     
    }

    // Calcul du cheksum bloc par bloc
    
    let checksum = 0;
        
    for (let blocks of files) {
      for (let i = 0; i < blocks.len; i++) {
        let value = blocks.id * (blocks.pos + i)
        checksum += value
      }
    }
        
    console.log("result", checksum)
    return checksum
}

const fs = require('fs');
const YEAR = "2024"
const DAY = "09"
let filePath = `../../../resources/a${YEAR}/input${DAY}-sample.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/input${DAY}.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve1(linesSample, true) != 1928) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 6200294120911) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 2858) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 6227018762750) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");