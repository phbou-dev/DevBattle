const fs = require('fs');

const filePath = 'C:/Dev/BattleDev/projet_aoc/src/main/resources/a2023/input05f.txt';

const fileContent = fs.readFileSync(filePath, 'utf-8');
const lines = fileContent.split('\n');

function logDebug(...args) {
	//console.log(args.join(" "))
} 

let seeds = lines[0].split(" ").map(Number)
seeds.shift()

let mappings = []

for (let i = 2; i < lines.length; i++) {
  i++
  console.log("----")

  let line = lines[i].trim()

  let rules = []
  while (line.length > 0) {
    console.log("line", line)
    let rule = {}
    let t = line.split(" ").map(Number)
    rule.to = t[0]
    rule.start = t[1]
    rule.end = t[1] + t[2] - 1
    rule.zap = t[0] - t[1]
	rules.push(rule)      
    
    i++
    if (i == lines.length) break
    line = lines[i].trim()
  }
  
  console.log("rules", rules)
  mappings.push(rules)
}

// Boucle sur les groupes de graines

let min = 2 ** 31

for (let s = 0; s < seeds.length; s += 2) {
	let seedsGroups = [{start: seeds[s], end: seeds[s] + seeds[s + 1] - 1}]
	logDebug("---- new seeedsGroups", seedsGroups)
	
	// Boucle sur les mappings
	
	for (let m = 0; m < mappings.length; m++) {
		logDebug("> mapping", m, "seedsGroups", seedsGroups)

		let rules = mappings[m]

		let newSeedsGroup = []
				
		// Boucle sur les rules
		
		for (let r = 0; r < rules.length; r++) {
			let rule = rules[r]
			logDebug(" >> rule", rule)
			
			for (let i = 0; i < seedsGroups.length; i++) {
				let seed = seedsGroups[i];
				logDebug("  >>> seed", seed)
				
				if (rule.end < seed.start || rule.start > seed.end) {
					logDebug("   >> la rule ne s'applique pas");
				} else {
					
					// Calcul de l'intervale sur lequel la rule s'applique
					
					let interval = {
						start: Math.max(rule.start, seed.start),
						end: Math.min(rule.end, seed.end)	
					}
					logDebug("   >> interval applied", interval);
					
					// Mapping de l'intervale de seeds
					
					let seedsMapped = {
						start: interval.start + rule.zap,
						end: interval.end + rule.zap
					}
					logDebug("   >> seedsMapped", seedsMapped);
					newSeedsGroup.push(seedsMapped)
					
					// Création des nouveaux intervales de seeds
					
					if (seed.start == interval.start && seed.end == interval.end) {
						logDebug("   >> l'intervale recouvre entierement le groupe de seeds");
						seed.deleted = true;
						
					} else if (seed.start < interval.start && seed.end > interval.end) {
						// On ne passe pas ici dans le cas de test donné de base !!
						 
						// Il reste alors 2 groupes de seeds de part et d'autre de l'intervale
						// -> on en créé un nouveau et on modifie l'actuel
						
						let newGroup = {
							start: interval.end + 1,
							end: seed.end
						}
						logDebug("   >> newGroup", newGroup)
						seedsGroups.push(newGroup)
						
						seed.end = interval.start - 1
						
						
					} else if (seed.start < interval.start) {
						seed.end = interval.start - 1
						
					} else {
						seed.start = interval.end + 1
						
					}
					logDebug("   >> update seed", seed)
					
				}
				
			}
			
		}
		logDebug("> seeds restant", seedsGroups)
		
		for (let i = 0; i < seedsGroups.length; i++) {
			if (seedsGroups[i].deleted == undefined) newSeedsGroup.push(seedsGroups[i])
		}
		
		seedsGroups = newSeedsGroup;
		logDebug("> seeds nouv", seedsGroups)
		
	}
  		
	for (let i = 0; i < seedsGroups.length; i++) {
		min = Math.min(min, seedsGroups[i].start)
	}
  
}  
  
console.log("min (46/148041808)", min)
