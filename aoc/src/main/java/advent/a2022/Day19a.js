/*

On fait un DFS (fonction récursive) pour tester toutes les possibilités.

Mais on fait 2 optimisations pour aller plus vite (sinon la simulation prendrait des jours).

1/ Si pour faire un robot clay, obsidienne et geode, on a besoin de "n" d'or,
comme on ne peut faire qu'un seul robot par tour, il n'est pas utile d'avoir plus de "n" robots d'or.

2/ On saute les minutes ou on ne fait rien.
Plutot que de simuler les minutes les unes après les autres, on simule les constructions
en simulant par le calcul les minutes intermédiaires ou on cumule les ressources nécessaires.

J'ai cru comprendre que pour l'exo 2 certains faisaient du cache de calculs pour réduire le temps de calcul
mais je n'en ai pas eu besoin.
  
#DFS #SIMULATION #RESOURCES Simulation de gestion de ressources
*/
const fs = require('fs');

const resIndex = {ore: 0, clay: 1, obsidian: 2, geode: 3}

function parse(lines) {
    let bp = []
    
    // Parsing des lignes
        
    const regex = /Each (\w+) robot costs (.+)$/g
                
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();
        if (line.length == 0) break;
        
        console.log("--------- line", line);
        
        let pos = line.indexOf(":")
        let index = ~~line.substring(0, pos)
        console.log("index", index);
        
        let robots = Array(4)
        
        let sentences = line.substring(pos + 1).trim().split(".")
        console.log("sentences", sentences);
        
        for (let s of sentences) {
            s = s.trim()
            console.log(" -- s", s);
                        
            let groups = [...s.matchAll(regex)][0]
            console.log(" > groups", groups);
            let robotType = resIndex[groups[1]]
            let resourcesList = groups[2]
            console.log(" > robotType", robotType);
            console.log(" > resourcesList", resourcesList);
            
            let resources = resourcesList.split(" and ");
            let needs = [0, 0, 0] 
            
            for (let r of resources) {
                let parts = r.split(" ")
                console.log("   > r", r, "parts", parts);
                needs[resIndex[parts[1]]] = ~~parts[0]
            }
            console.log("   > needs", needs);
            robots[robotType] = needs
            
        }

        bp[index] = robots
        console.log("bp["+index+"] =", bp[index]);
    }
    
    return bp;

}

function duplicateState(state) {
    return {robots: state.robots.slice(0), stocks: state.stocks.slice(0), maxRobots: state.maxRobots.slice(0)}
}

var ctr = 0
const NB_MINUTES_1 = 24
const NB_MINUTES_2 = 32

function simul(state, minutes, bp, NB_MINUTES) {
    //let chevrons = ' '.repeat(minutes) + "!"
    //console.log(chevrons, "simul: state.stocks", state.stocks, "robots", state.robots, "maxRobots", state.maxRobots, "minutes", minutes)

    ctr++
    let nbMinutesRestantes = NB_MINUTES - minutes + 1
    //console.log(chevrons, "> nbMinutesRestantes", nbMinutesRestantes)
    let max = state.stocks[3] + state.robots[3] * nbMinutesRestantes
    //if (max == 5) console.log("simul: state", state, "minutes", minutes)
    
    // Check des robots faisables
    
    for (let r = 0; r < 4; r++) {
        //console.log(chevrons, "> robot", r)
        if (state.robots[r] >= state.maxRobots[r]) continue
        
        let isPossible = true
        
        for (let i = 0; i < 3; i++) {
            //console.log(chevrons, " > res", i, bp[r][i], state.robots[i])
            if (bp[r][i] > 0 && state.robots[i] == 0) {
                isPossible = false
                break
            }
        }
        
        if (isPossible) {
            //console.log(chevrons, " > robot possible", r)
            let nbMinutesMax = 0
        
            for (let i = 0; i < 3; i++) {
                if (state.stocks[i] < bp[r][i]) {
                    let remain = bp[r][i] - state.stocks[i]
                    let nbMinutes = Math.ceil(remain / state.robots[i])
                    //console.log(chevrons, "   > res", i, "remain", remain, "nbMinutes", nbMinutes)
                    nbMinutesMax = Math.max(nbMinutesMax, nbMinutes)
                }
            }
            nbMinutesMax++
            
            //console.log(chevrons, "  > nbMinutesMax", nbMinutesMax)
            if (nbMinutesMax < nbMinutesRestantes) {
                let state2 = duplicateState(state)

                for (let i = 0; i < 4; i++) {
                    state2.stocks[i] += state.robots[i] * nbMinutesMax
                }
                //console.log(chevrons, "  > new stock", state2.stocks)

                for (let i = 0; i < 3; i++) {
                    state2.stocks[i] -= bp[r][i]
                }
                //console.log(chevrons, "  > new stock ap fabrication", state2.stocks)

                state2.robots[r]++                
                let val = simul(state2, minutes + nbMinutesMax, bp, NB_MINUTES)
                max = Math.max(max, val)
            } else {
                //console.log(chevrons, "  > ----- not enough time")
            }
        }        
    }
    
    //console.log(chevrons, "  > return", max)   
    return max
}

function resolve1(lines) {
    let bps = parse(lines)
    console.log("bps", bps);
    
    let initialState = {robots: [1, 0, 0, 0], stocks: [0, 0, 0, 0], maxRobots: [0, 0, 99, 99]}

    ctr = 0
    let sum = 0
    
    for (let i = 1; i < bps.length; i++) {
        initialState.maxRobots[0] = Math.max(bps[i][1][0], bps[i][2][0], bps[i][3][0])
        initialState.maxRobots[1] = Math.max(bps[i][2][1], bps[i][3][1])
        console.log("---- exo1 blueprint", i, bps[i]);    
        let val = simul(initialState, 1, bps[i], NB_MINUTES_1)
        console.log("> val", val);
        sum += val * i
    }

    console.log("ctr: ", ctr)
    console.log("*** response: ", sum)
    
    return sum
}

function resolve2(lines) {
    let bps = parse(lines)
    console.log("bps", bps);
    
    let initialState = {robots: [1, 0, 0, 0], stocks: [0, 0, 0, 0], maxRobots: [0, 0, 99, 99]}

    ctr = 0
    let res = 1
    
    for (let i = 1; i < bps.length; i++) {
        if (i >= 4) break
        initialState.maxRobots[0] = Math.max(bps[i][1][0], bps[i][2][0], bps[i][3][0])
        initialState.maxRobots[1] = Math.max(bps[i][2][1], bps[i][3][1])
        console.log("---- exo2 blueprint", i, bps[i]);    
        let val = simul(initialState, 1, bps[i], NB_MINUTES_2)
        console.log("> val", val);
        res *= val
    }

    console.log("ctr: ", ctr)
    console.log("*** response: ", res)
    
    return res
}


/////////////////////////////////////////////////////////////////////////////////////////

const lines0 = `1: Each ore robot costs 4 ore. Each clay robot costs 2 ore. Each obsidian robot costs 3 ore and 14 clay. Each geode robot costs 2 ore and 7 obsidian
2: Each ore robot costs 2 ore. Each clay robot costs 3 ore. Each obsidian robot costs 3 ore and 8 clay. Each geode robot costs 3 ore and 12 obsidian`

console.log("lines0", lines0)
 
if (resolve1(lines0.split("\n")) != 33) throw new Error("A0") 
console.log("jdd demo OK")

const lines1 = `1: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 17 clay. Each geode robot costs 4 ore and 20 obsidian
2: Each ore robot costs 3 ore. Each clay robot costs 4 ore. Each obsidian robot costs 3 ore and 17 clay. Each geode robot costs 3 ore and 8 obsidian
3: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 2 ore and 7 clay. Each geode robot costs 4 ore and 13 obsidian
4: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 2 ore and 10 clay. Each geode robot costs 3 ore and 14 obsidian
5: Each ore robot costs 4 ore. Each clay robot costs 3 ore. Each obsidian robot costs 2 ore and 17 clay. Each geode robot costs 3 ore and 16 obsidian
6: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 16 clay. Each geode robot costs 2 ore and 15 obsidian
7: Each ore robot costs 2 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 15 clay. Each geode robot costs 2 ore and 15 obsidian
8: Each ore robot costs 2 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 19 clay. Each geode robot costs 2 ore and 18 obsidian
9: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 7 clay. Each geode robot costs 2 ore and 19 obsidian
10: Each ore robot costs 3 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 6 clay. Each geode robot costs 3 ore and 16 obsidian
11: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 8 clay. Each geode robot costs 3 ore and 19 obsidian
12: Each ore robot costs 3 ore. Each clay robot costs 4 ore. Each obsidian robot costs 2 ore and 19 clay. Each geode robot costs 2 ore and 12 obsidian
13: Each ore robot costs 4 ore. Each clay robot costs 3 ore. Each obsidian robot costs 3 ore and 14 clay. Each geode robot costs 4 ore and 17 obsidian
14: Each ore robot costs 2 ore. Each clay robot costs 2 ore. Each obsidian robot costs 2 ore and 20 clay. Each geode robot costs 2 ore and 14 obsidian
15: Each ore robot costs 2 ore. Each clay robot costs 2 ore. Each obsidian robot costs 2 ore and 10 clay. Each geode robot costs 2 ore and 11 obsidian
16: Each ore robot costs 2 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 13 clay. Each geode robot costs 3 ore and 11 obsidian
17: Each ore robot costs 4 ore. Each clay robot costs 3 ore. Each obsidian robot costs 2 ore and 19 clay. Each geode robot costs 3 ore and 10 obsidian
18: Each ore robot costs 2 ore. Each clay robot costs 4 ore. Each obsidian robot costs 2 ore and 20 clay. Each geode robot costs 2 ore and 17 obsidian
19: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 11 clay. Each geode robot costs 4 ore and 12 obsidian
20: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 2 ore and 7 clay. Each geode robot costs 3 ore and 10 obsidian
21: Each ore robot costs 3 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 13 clay. Each geode robot costs 3 ore and 7 obsidian
22: Each ore robot costs 2 ore. Each clay robot costs 2 ore. Each obsidian robot costs 2 ore and 15 clay. Each geode robot costs 2 ore and 7 obsidian
23: Each ore robot costs 3 ore. Each clay robot costs 3 ore. Each obsidian robot costs 2 ore and 20 clay. Each geode robot costs 3 ore and 18 obsidian
24: Each ore robot costs 4 ore. Each clay robot costs 3 ore. Each obsidian robot costs 3 ore and 18 clay. Each geode robot costs 4 ore and 8 obsidian
25: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 3 ore and 14 clay. Each geode robot costs 4 ore and 15 obsidian
26: Each ore robot costs 4 ore. Each clay robot costs 3 ore. Each obsidian robot costs 2 ore and 20 clay. Each geode robot costs 3 ore and 9 obsidian
27: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 4 ore and 5 clay. Each geode robot costs 3 ore and 7 obsidian
28: Each ore robot costs 3 ore. Each clay robot costs 3 ore. Each obsidian robot costs 3 ore and 11 clay. Each geode robot costs 2 ore and 8 obsidian
29: Each ore robot costs 4 ore. Each clay robot costs 4 ore. Each obsidian robot costs 2 ore and 12 clay. Each geode robot costs 3 ore and 15 obsidian
30: Each ore robot costs 4 ore. Each clay robot costs 3 ore. Each obsidian robot costs 3 ore and 10 clay. Each geode robot costs 3 ore and 10 obsidian`

console.log("lines1", lines1)
 
if (resolve1(lines1.split("\n")) != 1681) throw new Error("A") 
console.log("jdd final OK")

 
//if (resolve2(lines0.split("\n")) != 56 * 62) throw new Error("B0") 
//console.log("exo2 jdd demo OK")

 
if (resolve2(lines1.split("\n")) != 5394) throw new Error("B") 
console.log("jdd final OK")
