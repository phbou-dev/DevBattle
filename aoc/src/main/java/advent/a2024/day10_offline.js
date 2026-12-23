
let fileContentSample = `89010123
78121874
87430965
96549874
45678903
32019012
01329801
10456732`
let linesSample = fileContentSample.split('\n');

let fileContent = `123454078104569871014321021321012349878967874
002965169245678562105489110456701256767456983
411873254324329453456976522343812323454305432
320984589010012306567887431098943210563216761
458976673407873210698790346787654329874109850
367887654356912348787891245497645698556780943
656792343105401059678712312338562107649891234
343001643234332769589600404329431236032321104
102198756121049878465521565010120345121430213
234567987012156912374437674320345034560345412
126898776103457809983398983011276127672126703
045678945434967618812287034567689018984035894
034989876325898507600176127698548109123445665
121070165016785216010165018345630678006510778
015676234245234345323234509216721565217329889
104389892104101059654965432101892674398456788
010210743233298128760870123438984583212105998
327805654654567637201256754347673294303614854
476912348723498542112349861243100185454783763
585210239010101443009659870652231256765692152
694332108212012356788778778701645899801087001
783445098302345653299894389614556732112396503
612956789401298764108763210543678945013765412
107810987567889655895654101012109876894894321
016721076101910346781565092325012345765765010
145432345234581232690478783234540332345654321
298703876501698701541089654129651231056310145
387212965012787650132108543098774340987234236
456903454323456043236719612012589656891105687
125876561210798101045898703343478797650112793
034329870325887232784387643296556788943289832
105610711456976545693211234187645019850176541
612789804567803456789800105098732134567654320
523898714326512101234764306789678325478956010
630145625613456780345605219812569210329547854
549234034702102395653216984503431678017632903
678432129899801234764567893689120589098701012
569562101234710109803891012778021432176512343
450691032105676541012764569865434501089400154
541782145694589132123453678345123671078321965
432679238785410016787652101254010982361267873
121018019856321125696545610763010973450398654
038967025657689434545236789892129887650367743
127652134768976521430129865430034796341459812
234543089867987010321010178921015601232378103`

let lines = fileContent.split('\n');

let VECTORS = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }]
let W, H, plan;

function resolve1(lines, debug) {

    W = lines[0].trim().length;
    H = lines.length

    // Read the plan

    plan = Array(H)

    for (let y = 0; y < H; y++) {
      const line = lines[y]
      console.log("line", line)
      plan[y] = line.trim().split("").map(Number);
    }

    let result = 0
    
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (plan[y][x] == 0) result += bfs(x, y, debug)
      }
    }

    console.log("result", result)
    return result
}

function bfs(x, y, debug) {
  console.log("bfs> x", x, "y", y);
  
  let ctr = 0
  let stack = [{x: x, y: y}]
  let visited = Array(H)
  for (let y = 0; y < H; y++) visited[y] = Array(W).fill(false)
  visited[y][x] = true
  
  while (stack.length > 0) {
    
    let cell = stack.shift()
    if (debug) console.log("cell", cell, plan[cell.y][cell.x]);
    
    if (plan[cell.y][cell.x] == 9) ctr++
    
    for (let i = 0; i < 4; i++) {
      let x2 = cell.x + VECTORS[i].x
      let y2 = cell.y + VECTORS[i].y
      if (debug) {
        //console.log(" > x2", x2, "y2", y2)
        //if (x2 >= 0 && x2 < W && y2 >= 0 && y2 < H) console.log(visited[y2][x2], Math.abs(plan[cell.y][cell.x] - plan[y2][x2]));
      }
      
      if (x2 >= 0 && x2 < W && y2 >= 0 && y2 < H
          && !visited[y2][x2] && (plan[y2][x2] - plan[cell.y][cell.x]) == 1) {
        visited[y2][x2] = true;
        stack.push({x: x2, y: y2})    
      }
    }
    
  }  
  
  console.log("= ctr", ctr)
  return ctr;
}

function resolve2(lines, debug) {

    W = lines[0].trim().length;
    H = lines.length

    // Read the plan

    plan = Array(H)

    for (let y = 0; y < H; y++) {
      const line = lines[y]
      console.log("line", line)
      plan[y] = line.trim().split("").map(Number);
    }

    let result = 0

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (plan[y][x] == 0) result += bfs2(x, y, debug)
      }
    }

    console.log("result", result)
    return result
}

function bfs2(x, y, debug) {
  console.log("bfs> x", x, "y", y);

  let ctr = 0
  let stack = [{x: x, y: y}]
  let visited = Array(H)
  for (let y = 0; y < H; y++) visited[y] = Array(W).fill(0)
  visited[y][x] = 1

  while (stack.length > 0) {

    let cell = stack.shift()
    if (debug) console.log("cell", cell, plan[cell.y][cell.x]);

    if (plan[cell.y][cell.x] == 9) ctr += visited[cell.y][cell.x]

    for (let i = 0; i < 4; i++) {
      let x2 = cell.x + VECTORS[i].x
      let y2 = cell.y + VECTORS[i].y
      if (debug) {
        //console.log(" > x2", x2, "y2", y2)
        //if (x2 >= 0 && x2 < W && y2 >= 0 && y2 < H) console.log(visited[y2][x2], Math.abs(plan[cell.y][cell.x] - plan[y2][x2]));
      }

      if (x2 >= 0 && x2 < W && y2 >= 0 && y2 < H
          && (plan[y2][x2] - plan[cell.y][cell.x]) == 1) {
        if (visited[y2][x2] == 0) {
          visited[y2][x2] = visited[cell.y][cell.x]
          stack.push({x: x2, y: y2})
        } else {
          visited[y2][x2] += visited[cell.y][cell.x]
        }
      }
    }

  }  

  console.log("= ctr", ctr)
  return ctr;
}

console.time("traitement");

if (resolve1(linesSample, true) != 36) throw new Error("A")
console.log("exo 1 / sample OK");

if (resolve1(lines, false) != 517) throw new Error("B")
console.log("exo 1 / jdd OK");

if (resolve2(linesSample, true) != 81) throw new Error("C")
console.log("exo 2 / sample OK");

if (resolve2(lines, false) != 1116) throw new Error("D")
console.log("exo 2 / jdd OK");

console.timeEnd("traitement");
