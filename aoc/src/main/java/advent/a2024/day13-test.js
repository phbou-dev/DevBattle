let ax = 94
let ay = 34
let bx = 22
let by = 67
let X=8400, Y=5400

let B = ((ay * X) - (ax * Y)) / ((bx * ay) - (by * ax))
console.log("B", B)

let A = (X - (bx * B)) / ax
console.log("A", A)