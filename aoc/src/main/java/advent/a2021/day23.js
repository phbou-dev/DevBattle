/*
 
#############
#01234567890#
###1#3#5#7###
  #2#4#6#8#
  #########
  
*/

const ROOMS_COLS = [0, 2, 4, 6, 8];
const ROOMS_CELLS = [[], [11, 12], [13, 14], [15, 16], [17, 18]];
const COSTS = [0, 1, 10, 100, 1000];
const LETTERS = ".ABCD";

function tryToMove(board, i, j, x, type, moves, debug) {
	if (debug) console.log(" > x", x);
	
	const dist = j + 1 + Math.abs(ROOMS_COLS[i] - x);
	if (x != 2 && x != 4 && x != 6 && x != 8) {
		if (debug) console.log("  > move to x", x);
		moves.push({from: ROOMS_CELLS[i][j], to: x, cost: dist * COSTS[type], score: -dist * COSTS[type]});
	} else {
		if (debug) console.log("  > can't move to x", x, "/", ROOMS_COLS[type]);					
		if (x == ROOMS_COLS[type]) {
			if (debug) console.log("   > can go in room ?", x, "/ room:", board[ROOMS_CELLS[type][0]] == 0, board[ROOMS_CELLS[type][1]]);
			if (board[ROOMS_CELLS[type][0]] == 0 && board[ROOMS_CELLS[type][1]] == 0) {
				moves.push({from: ROOMS_CELLS[i][j], to: ROOMS_CELLS[type][1], cost: (dist+2) * COSTS[type], score: 2000 - dist});
			} else if (board[ROOMS_CELLS[type][0]] == 0 && board[ROOMS_CELLS[type][1]] == type) {
				moves.push({from: ROOMS_CELLS[i][j], to: ROOMS_CELLS[type][0], cost: (dist+1) * COSTS[type], score: 1000 - dist});
			}
		}
	}					
}

function getAllPossibleMoves(board) {
	const debug = false;
	const moves = [];

	// Déplacements room vers couloir
	
	for (let i = 1; i <= 4; i++) {
		if (debug) console.log("--- room", i);
		if (board[ROOMS_CELLS[i][0]] == i && board[ROOMS_CELLS[i][1]] == i) {
			if (debug) console.log("all OK for room", i);
			continue;
		}
		for (let j = 0; j < 2; j++) {
			if (j == 1 && board[ROOMS_CELLS[i][1]] == i) {
				if (debug) console.log(j, "Good place");
				continue;
			}
			const type = board[ROOMS_CELLS[i][j]];
			if (board[ROOMS_CELLS[i][j]] != 0) {
				if (debug) console.log(j, "Can move for type", type);
								
				for (let x = ROOMS_COLS[i] + 1; x < 11; x++) {
					if (board[x] != 0) break;
					tryToMove(board, i, j, x, type, moves, debug)
				}
								
				for (let x = ROOMS_COLS[i] - 1; x >= 0; x--) {
					if (board[x] != 0) break;
					tryToMove(board, i, j, x, type, moves, debug)
				}
				
				break;
			} else {
				if (debug) console.log(j, "No need to move /", board[ROOMS_CELLS[i][j]], board[ROOMS_CELLS[i][1]]);
			}
			//console.log("next i", i);
		}

	}
		
	// Déplacements couloir vers room
	
	for (let i = 0; i <= 10; i++) {
		const type = board[i];
		const cells = ROOMS_CELLS[type];
		if (type != 0 && (board[cells[0]] == 0 && board[cells[1]] == type) || board[cells[1]] == 0) {
			
			let freePath = true;
			if (ROOMS_COLS[type] > i) {
				for (let x = i + 1; x <= ROOMS_COLS[type]; x++) if (board[x] != 0) freePath = false;
			} else {
				for (let x = i - 1; x >= ROOMS_COLS[type]; x--) if (board[x] != 0) freePath = false;
			}
			
			if (freePath) {
				const roomAddress = board[cells[1]] == 0 ? 1 : 0;
				const destCell = cells[roomAddress];
				const dist = Math.abs(i - ROOMS_COLS[type]) + roomAddress + 1; 
				moves.push({from: i, to: destCell, cost: dist * COSTS[type], score: 100 - dist});
			}
		}
	}	

	return moves;	
}

function moveAmphipods(board, move) {
	board[move.to] = board[move.from];
	board[move.from] = 0;
}

function isFinished(board) {
	for (let i = 1; i <= 4; i++) {
		if (board[ROOMS_CELLS[i][0]] != i || board[ROOMS_CELLS[i][1]] != i) {
			return false;
		}
	}
	return true;	
}

function print(board) {
	console.log("#############");
	let line = "";
	for (let i of range(11)) line += LETTERS[board[i]];
	console.log("#" + line + "#");
	console.log("###" + LETTERS[board[11]] + "#" + LETTERS[board[13]] + "#" + LETTERS[board[15]] + "#" + LETTERS[board[17]] + "###");
	console.log("  #" + LETTERS[board[12]] + "#" + LETTERS[board[14]] + "#" + LETTERS[board[16]] + "#" + LETTERS[board[18]] + "#");
	console.log("  #########");
}

function parseBoard(lines) {

	const board = Array(19).fill(0);
	board[11] = lines[2].charCodeAt(3) - "A".charCodeAt(0) + 1;
	board[12] = lines[3].charCodeAt(3) - "A".charCodeAt(0) + 1;
	board[13] = lines[2].charCodeAt(5) - "A".charCodeAt(0) + 1;
	board[14] = lines[3].charCodeAt(5) - "A".charCodeAt(0) + 1;
	board[15] = lines[2].charCodeAt(7) - "A".charCodeAt(0) + 1;
	board[16] = lines[3].charCodeAt(7) - "A".charCodeAt(0) + 1;
	board[17] = lines[2].charCodeAt(9) - "A".charCodeAt(0) + 1;
	board[18] = lines[3].charCodeAt(9) - "A".charCodeAt(0) + 1;
    return board;
}

function resolve0(lines, debug) {
    const board = parseBoard(lines);
	
	console.log("lines[3]", lines[3]);
	console.log("lines[3].charCodeAt(9)", lines[3].charCodeAt(9));  
	console.log("board", board); 
	
	const forcedMoves = [
		{ from: 15, to: 3, cost: 40, score: -40 },
		{ from: 13, to: 15, cost: 400, score: 997 },
		{ from: 14, to: 5, cost: 3000, score: -3000 },
		{ from: 3, to: 14, cost: 30, score: 97 },
		{ from: 11, to: 13, cost: 40, score: 997 },
		{ from: 17, to: 7, cost: 2000, score: -2000 },
		{ from: 18, to: 9, cost: 3, score: -3 },
		{ from: 7, to: 18, cost: 3000, score: 97 },
		{ from: 5, to: 17, cost: 4000, score: 96 },
		{ from: 9, to: 11, cost: 8, score: 92 }
	];
	
	let result = 0;
	
	while (true) {
		print(board);
		console.log("hash:", hashCodeIntArray(board));
		
		let moves = getAllPossibleMoves(board);
		console.log("Moves:");
		moves.forEach(m => console.log(m));
		
		if (moves.length == 0) {
			console.log("No moves: stop");
			break;
		}
	
//	    moves.sort((a, b) => b.score - a.score);
//	    console.log("after sort:");
//	    moves.forEach(m => console.log(m));
	
		moves.forEach(m => {
			const board2 = [...board];
			console.log("---- Apply move", m, ":");
			moveAmphipods(board2, m);
			print(board2)
		})
	
		if (forcedMoves.length == 0) break;
		const forcedMove = forcedMoves.shift();

		console.log(">>>>>>>>>>>>>>>>>> Forced move", forcedMove, ":");
		
		let selectedMove = moves.filter(m => m.from == forcedMove.from && m.to == forcedMove.to)[0];
		result += selectedMove.cost;
		
		moveAmphipods(board, forcedMove);
		
		if (isFinished(board)) {
			console.log("FINISHED")
			break;
		}
	}

	print(board)
		    
    console.log("result", result)
    return result
}

function hashCodeIntArray(arr) {
    if (!arr || arr.length === 0) return 0;
    let h = 1;
    for (let v of arr) {
        // force value to 32-bit int, multiply-add and keep 32-bit signed via |0
        h = ((31 * h) + (v | 0)) | 0;
    }
    return h;
}

let bestCost = 999_999_999;
const cache = new Map()

function recurse1(board, score, debug) {
	if (isFinished(board)) {
		if (score < bestCost) {
            bestCost = score;
            console.log("New best score:", bestCost);
        }
		return 0;
	}
    
    const moves = getAllPossibleMoves(board);
	moves.sort((a, b) => b.score - a.score);
	let minScore = 999_999_999;
	
	for (let move of moves) {
		const board2 = [...board];
		moveAmphipods(board2, move);
		if (score + move.cost >= bestCost) continue;
		
		const cachedScore = cache.get(hashCodeIntArray(board2));
		
		let newBoardScore;
		if (cachedScore !== undefined) {
			newBoardScore = cachedScore;
		} else {
			newBoardScore = recurse1(board2, score + move.cost, debug);
		}
		minScore = Math.min(minScore, newBoardScore + move.cost);
	}
	
	cache.set(hashCodeIntArray(board), minScore);
	return minScore;
}				

function resolve1(lines, debug) {
    const board = parseBoard(lines);
	let result = recurse1(board, 0, debug);
	
	//const result = bestCost;
	console.log("result", result)
	return result
}
	
const fs = require('fs');
const YEAR = "2021"
const DAY = "23"
let filePath = `../../../resources/a${YEAR}/${DAY}-inputa.txt`;
let fileContent = fs.readFileSync(filePath, 'utf-8');
let linesSample = fileContent.split('\n');

filePath = `../../../resources/a${YEAR}/${DAY}-input.txt`;
fileContent = fs.readFileSync(filePath, 'utf-8');
let lines = fileContent.split('\n');

console.time("traitement");

if (resolve0(linesSample, true) != 12521) throw new Error("A0")
console.log("exo 1 / sample hard coded OK");

if (resolve1(linesSample, true) != 12521) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 10607) throw new Error("B")
console.log("exo 1 / jdd OK");

//if (resolve2(linesSample, true) != -1) throw new Error("C")
//console.log("exo 2 / sample OK");

//if (resolve2(lines, false) != -1) throw new Error("D")
//console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(max){let arr=Array(max);for(let i=0;i<max;i++)arr[i]=i;return arr;}