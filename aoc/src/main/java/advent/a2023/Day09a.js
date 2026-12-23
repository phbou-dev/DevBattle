const fs = require('fs');

const filePath = 'E:/Eclipse/BattleDev/projet_aoc/src/main/resources/a2023/input09f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

let sumLast = 0, sumFirst = 0

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim()
  console.log("---- line", line)
  
  let serie = line.split(" ").map(Number)
  let lastList = [serie[serie.length - 1]]
  let firstList = [serie[0]]
  
  while (true) {
	  let newSerie = []
	  let allZeros = true;
	  let last
	  for (let j = 1; j < serie.length; j++) {
		  let val = serie[j] - serie[j - 1]
		  newSerie.push(val)
		  if (val != 0) allZeros = false;
		  last = val
	  }
	  firstList.push(newSerie[0])
	  console.log(newSerie.join(" "))
	  serie = newSerie
	  lastList.push(last)
	  if (allZeros) break;
  }

  console.log("lastList" , lastList)
  let val = lastList.reverse().reduce((v, a) => a += v)   
  console.log("> last" , val)
  sumLast += val

  console.log("firstList" , firstList)
  val = firstList.reverse().reduce((v, a) => a -= v)   
  console.log("> first" , val)
  sumFirst += val
  
}

console.log("sumLast (114/1641934234)", sumLast)
console.log("sumFirst (2/975)", sumFirst)
