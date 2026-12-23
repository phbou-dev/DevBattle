let content=`
Monkey 0:
  Starting items: 84, 66, 62, 69, 88, 91, 91
  Operation: new = old * 11
  Test: divisible by 2
    If true: throw to monkey 4
    If false: throw to monkey 7

Monkey 1:
  Starting items: 98, 50, 76, 99
  Operation: new = old * old
  Test: divisible by 7
    If true: throw to monkey 3
    If false: throw to monkey 6

Monkey 2:
  Starting items: 72, 56, 94
  Operation: new = old + 1
  Test: divisible by 13
    If true: throw to monkey 4
    If false: throw to monkey 0

Monkey 3:
  Starting items: 55, 88, 90, 77, 60, 67
  Operation: new = old + 2
  Test: divisible by 3
    If true: throw to monkey 6
    If false: throw to monkey 5

Monkey 4:
  Starting items: 69, 72, 63, 60, 72, 52, 63, 78
  Operation: new = old * 13
  Test: divisible by 19
    If true: throw to monkey 1
    If false: throw to monkey 7

Monkey 5:
  Starting items: 89, 73
  Operation: new = old + 5
  Test: divisible by 17
    If true: throw to monkey 2
    If false: throw to monkey 0

Monkey 6:
  Starting items: 78, 68, 98, 88, 66
  Operation: new = old + 6
  Test: divisible by 11
    If true: throw to monkey 2
    If false: throw to monkey 5

Monkey 7:
  Starting items: 70
  Operation: new = old + 7
  Test: divisible by 5
    If true: throw to monkey 1
    If false: throw to monkey 3`

let lines = content.split("\n")

let N=8
let monkeys=[]

for (let i=0; i<N; i++) {
  let monkey = {}
  monkey.ctr = 0
  lines.shift();lines.shift()
  monkey.items = lines.shift().substring(18).split(", ").map(Number)
  monkey.op = lines.shift().substring(13)
  monkey.divisible = parseInt(lines.shift().substring(21))
  monkey.ifTrue = ~~lines.shift().substring(29)
  monkey.ifFalse = ~~lines.shift().substring(30)
  monkeys.push(monkey)
  console.log(monkey)
}

var _new

for (let round=1; round<=20; round++) {
console.log("---- Round", round)
  
for (let i=0; i<N; i++) {
  //console.log("-- Monkey", i)
  while (monkeys[i].items.length > 0) {
    monkeys[i].ctr++
    let old = monkeys[i].items.shift()
    //console.log("item", old, "eval", "_"+monkeys[i].op)
    eval("_"+monkeys[i].op)
    //console.log("new", _new)
    _new = Math.floor(_new/3)
    //console.log("bored", _new)
    if (_new % monkeys[i].divisible == 0) {
      monkeys[monkeys[i].ifTrue].items.push(_new)
      //console.log("--> monkey", monkeys[i].ifTrue)
    } else {
      monkeys[monkeys[i].ifFalse].items.push(_new)
      //console.log("--> monkey", monkeys[i].ifFalse)
    }
  }
}

console.log("After round", round)
for (let i=0; i<N; i++) {
  console.log("Monkey",i,":", monkeys[i].items.join(", "), "(", monkeys[i].ctr, ")")
}
}

t=[]
for (let i=0; i<N; i++) {
  t.push(monkeys[i].ctr)
}
t.sort((a,b)=>b-a)
console.log("t", t)

console.log(t[0]*t[1])