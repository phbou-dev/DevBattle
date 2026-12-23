const fs = require('fs');

const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input07f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

const cards = "AKQT98765432J"

pokerScore = (hand) => {
  const t = {}
  let score = 0, jokers = 0, max = -1, maxCard
    
  for (c of hand.split("")) {
  
    t[c] = (t[c] == undefined ? 1 : t[c] + 1);
    
    if (c == "J") {
		jokers++
	} else {
		if (t[c] > max) {
    	  max = t[c]
    	  maxCard = c
        }
	}

    score = score * cards.length + cards.length - cards.indexOf(c) - 1
  }
  console.log(" > score", score, "t", t, "jokers", jokers, "max", max, "maxCard", maxCard)
  
  if (jokers > 0 && jokers < 5) {
	  console.log(" >> jokers", jokers)
	  t[maxCard] += jokers
	  t["J"] = 0
  }
  console.log(" >> score", score, "t", t,)

  for (v of Object.values(t)) {
    switch (v) {
        case 2 :
          score += 1_000_000
          console.log("  + score", "1_000_000")
          break
        case 3 :
          score += 5_000_000
          console.log("  + score", "5_000_000")
          break
        case 4 :
          score += 8_000_000
          console.log("  + score", "8_000_000")
          break
        case 5 :
          score += 10_000_000
          console.log("  + score", "10_000_000")
          break
    }
  }

  console.log("= score", score)

  return score
}

const scores =[], hands = [], bids = []

for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim()
  console.log("---- line", line)

  let hand, bid
  [hand, bid] = line.split(" ")
  scores[hand] = pokerScore(hand)
  hands[i] = hand
  bids[i] = ~~bid
}

let hands2 = []
for (let i = 0; i < lines.length; i++) hands2[i] = hands[i]

hands2.sort((a, b) => scores[a] - scores[b])
console.log("hands2", hands2)

let sum = 0
for (let i = 0; i < lines.length; i++) {
	const pts = bids[i] * (hands2.indexOf(hands[i]) + 1)
	console.log("hands[", i, "]", hands[i], "bids[i]", bids[i], "rank", (hands2.indexOf(hands[i]) + 1), "pts", pts)
	sum += pts
}

console.log("sum (5905/253907829)", sum)
