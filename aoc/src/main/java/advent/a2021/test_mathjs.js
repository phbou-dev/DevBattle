// 2 lignes pour authoriser le "require".
import { createRequire } from "module";
const require = createRequire(import.meta.url);

import math from 'file://C:/temp/math.js';

console.log(math.sqrt(-4).toString()) 

const grid = math.zeros(3, 2, "Array");

grid._data[1][1] = 1;

console.log("grid", grid);

for (let i of math.range(0, 5)._data) console.log("i", i);
math.range(0, 5).forEach(j => console.log("j", j))

