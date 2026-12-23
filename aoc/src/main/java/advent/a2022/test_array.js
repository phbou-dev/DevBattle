t=[]
t[1]="un"
t[3]="trois"
console.log("t", t)
for (k in t) console.log("k", k)
for (v of t) console.log("v", v)

for (i=0;i<5;i++) {
	if (t[i] == undefined) console.log(i, "is undefined")
}