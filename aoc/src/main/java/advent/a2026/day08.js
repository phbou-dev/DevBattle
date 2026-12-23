
function resolve1(param, debug) {
    let pass = param.seed;

    let extend = extendPassToLength(param.seed, param.passwordStart + param.passwordLength, debug);
        
    //if (debug) console.log("test", (pass.length < param.passwordStart + param.paswordLength), pass.length, param.passwordStart, param.passwordLength);
        
    let result = extend.substring(param.passwordStart - 1, param.passwordStart - 1 + param.passwordLength);
    console.log("result", result)
    return result
}

function extendPassToLength(seed, minLength, debug) {
    let extend = seed;
    let step = 0;
    while (extend.length < minLength) {
        let extract = extend.substring(step, step + step + 1);
        extend += extract.split("").reverse().join("");
        if (debug) console.log("extract", extract, "extend", extend)
        step++;
    }
    return extend;
}

function resolve1v2(param, incr, debug) {
    console.log("************** resolve1v2", param, incr)
    let pass = new Array(param.passwordLength);
    let maxLength = param.passwordStart + param.passwordLength + incr;
    
    for (let i = 0; i < param.seed.length; i++) {
        let letter = param.seed[i];
        if (debug) console.log("---- letter", letter)
        let positions = [i+1];
        if (debug) console.log("positions", positions)
        let step = 1;
        let length = param.seed.length;
    
        while (length < maxLength) {
            console.log("step", step, "length", length, "positions", positions.length);
            let posFrom = step; let posTo = step+step-1;

            let newPositions = [];
            for (let pos of positions) {
                if (pos < step) continue;
                newPositions.push(pos);
                if (pos < posFrom || pos > posTo) {
                    continue;
                }
                let relativePos = pos - step;
                let newPos = length + step - relativePos;
                newPositions.push(newPos);
            }
            
            positions = newPositions;
            if (debug) console.log("step", step, "positions", positions, "length", length)
            length += step;
            step++;        
        }
        
        for (let pos of positions) {
            if (pos >= param.passwordStart + incr
                    && pos < param.passwordStart + param.passwordLength + incr) {
                let relativePos = pos - param.passwordStart - incr;
                pass[relativePos] = letter;
            }
        }
    }        

    let result = pass.join("");
    console.log("result", result)
    return result
}

function resolve2(param, incr, debug) {
    console.log("************** resolve2", param, incr);
    let passPos = param.passwordStart + incr;
    let step1 = getStepFromPosition(passPos, param.seed);
    
    let charsBefore1 = passPos - getLength(step1, param.seed);
    console.log("charsBefore: ", charsBefore1);
    
    let prevPassPos = (step1 + step1 - 1) - charsBefore1 - param.passwordLength;
    console.log("password reversed at: ", prevPassPos);
        
    let step2 = getStepFromPosition(prevPassPos, param.seed);
    
    let charsBefore2 = prevPassPos - getLength(step2, param.seed);
    console.log("charsBefore2: ", charsBefore2);
    
    let realPassPos = (step2 + step2 - 1) - charsBefore2 - param.passwordLength;
    console.log("password is at: ", realPassPos);
    
    let extend = extendPassToLength(param.seed, realPassPos + param.passwordLength, debug);
    let result = extend.substring(realPassPos - 1, realPassPos - 1 + param.passwordLength);
    console.log("result", result)
    return result
}

function getStepFromPosition(pos, seed) {
    console.log("---- getStepFromPosition step:", pos);
    let step = Math.floor(Math.sqrt(2 * pos));
    while (pos > getLength(step + 1, seed)) {
        step++;
        console.log(" > trying:", step, getLength(step, seed), "/", getLength(step+1, seed));
    }

    console.log("step:", step, "from", getLength(step, seed), "to", getLength(step, seed)+step);
    return step;
}

function getLength(step, seed) {
    return seed.length + ((step*(step-1))/2);
}

let paramSample = {
    seed: "abcde",
    passwordStart: 60,
    passwordLength: 8    
}

let param = {
    seed: "kjfvqbtp",
    passwordStart: 1506,
    passwordLength: 16    
}

console.time("traitement");

if (resolve1(paramSample, true) != "dceacbed") throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(param, false) != "tbqvkptbqjfqvftb") throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve1v2(paramSample, 0, true) != "dceacbed") throw new Error("A2")
console.log("exo 1 algo v2 / sample OK");

if (resolve1v2(param, 0, false) != "tbqvkptbqjfqvftb") throw new Error("B2")
console.log("exo 1 algo v2 / jdd OK");

if (resolve2(paramSample, 100000000000000, false) != "edebcaac") throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(param, 100000000000000, false) != "fkpttfvqjfkpqbqj") throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");

function range(from, to, step) {
	if (to == undefined) {
		to = from;
		from = 0;
	}
	if (step == undefined) step = 1;
		 
	let arr=[];
	for(let i=from;i<to;i+=step)arr.push(i);
	return arr;
}