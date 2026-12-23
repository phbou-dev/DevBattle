const s = "Hello World";

console.log("Match",s, "=", [...s.matchAll(/[A-Z]/g)])
    
// Write an answer using console.log()
// To debug: console.error('Debug messages...');
r = []

for (e of s.matchAll(/[A-Z]/g)) r.push(e.index)
for (e of s.matchAll(/[A-Z]/g)) r.push(e[0])

if (r.length == 0) console.log("None")
else console.log(r.join(","));
