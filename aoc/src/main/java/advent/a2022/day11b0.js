let content=`
Monkey 0:
  Starting items: 79, 98
  Operation: new = old * 19
  Test: divisible by 23
    If true: throw to monkey 2
    If false: throw to monkey 3

Monkey 1:
  Starting items: 54, 65, 75, 74
  Operation: new = old + 6
  Test: divisible by 19
    If true: throw to monkey 2
    If false: throw to monkey 0

Monkey 2:
  Starting items: 79, 60, 97
  Operation: new = old * old
  Test: divisible by 13
    If true: throw to monkey 1
    If false: throw to monkey 3

Monkey 3:
  Starting items: 74
  Operation: new = old + 3
  Test: divisible by 17
    If true: throw to monkey 0
    If false: throw to monkey 1`

let lines = content.split("\n")

let N=4,t
let monkeys=[]

for (let i=0; i<N; i++) {
  let monkey = {}
  monkey.ctr = 0
  lines.shift();lines.shift()
  let items = lines.shift().substring(18).split(", ").map(Number)
  monkey.items = new Array(items.length)
  for (let j=0; j<items.length; j++) {
    monkey.items[j] = new Array(N)
    monkey.items[j].fill(items[j])
  }
  monkey.op = lines.shift().substring(13)
  monkey.divisible = parseInt(lines.shift().substring(21))
  monkey.ifTrue = ~~lines.shift().substring(29)
  monkey.ifFalse = ~~lines.shift().substring(30)
  monkeys.push(monkey)
  console.log(monkey)
}

var _new

for (let round=1; round<=10000; round++) {
	//console.log("---- Round", round)
	  
	for (let i=0; i<N; i++) {
	  //console.log("-- Monkey", i)
	  while (monkeys[i].items.length > 0) {
	    monkeys[i].ctr++
	    let item = monkeys[i].items.shift()
	    for (let j=0; j<N; j++) {
	      let old = item[j]
	      //console.log("item", old, "eval", "_"+monkeys[i].op)
	      eval("_"+monkeys[i].op)
	      //console.log("new", _new)
	      item[j] = _new % monkeys[j].divisible 
	      //console.log("bored", item[j] )
	    }
	    
	    if (item[i] == 0) {
	      monkeys[monkeys[i].ifTrue].items.push(item)
	      //console.log("--> monkey", monkeys[i].ifTrue)
	    } else {
	      monkeys[monkeys[i].ifFalse].items.push(item)
	      //console.log("--> monkey", monkeys[i].ifFalse)
	    }
	  }
	}
	/*
	console.log("After round", round)
	for (let i=0; i<N; i++) {
	  console.log("Monkey",i,":", monkeys[i].items, "(", monkeys[i].ctr, ")")
	}
	*/
	t=[]
	for (let i=0; i<N; i++) {
	  t.push(monkeys[i].ctr)
	}
	console.log("round", round, ":", t.join(", "))
}

t=[]
for (let i=0; i<N; i++) {
  t.push(monkeys[i].ctr)
}
t.sort((a,b)=>b-a)
console.log("t", t)

console.log("assert 2713310158 =", t[0]*t[1])