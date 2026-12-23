
function nextValue(dice) {
	dice.val++;
	dice.count++;
	if (dice.val > 100) dice.val = 1;
	return dice.val; 
}

function resolve1(startingPositions, debug) {

	const players = [
		{pos: startingPositions[0] - 1, score: 0, turns: 0},
		{pos: startingPositions[1] - 1, score: 0, turns: 0}
	]

	let result;
	const dice = {val: 0, count: 0};
	let player = 0;	
	while (true) {
		for (let i of range(3)) players[player].pos += nextValue(dice); 
		players[player].pos = players[player].pos % 10;
		players[player].score += players[player].pos + 1;
		
		if (debug) {
			console.log("Player", player+1, "rolls", (dice.val-2)+"+"+(dice.val-1)+"+"+(dice.val),
					"and moves to space", players[player].pos+1, "for a total score of ",
					players[player].score);
		}
			
		if (players[player].score >= 1_000) {
			result = dice.count * players[1 - player].score;
			console.log("result", result)
			return result				
		}
		player = 1 - player;
	}
	console.log("no result")
}

function resolve2(startingPositions, debug) {
	
	let memo = Array(24).fill(0);
	memo[0] = 1;
	
	for (let n of range(21)) {
		for (let i of range(3)) {
			let dice = i + 1;
			memo[n + dice] += memo[n];
		}
		
		console.log("memo", memo.join(", "));
	}
	
}

console.time("traitement");

if (resolve1([4, 8], true) != 739785) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1([4, 7], false) != 893700) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2([4, 8], true) != -1) throw new Error("C")
console.log("exo 2 / sample OK");

//if (resolve2([4, 7], false) != -1) throw new Error("D")
//console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}