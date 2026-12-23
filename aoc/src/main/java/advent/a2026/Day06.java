package advent.a2026;

import java.nio.charset.Charset;
import java.nio.file.*;
import java.util.*;

import commons.graphes.NonWeightedGraph;
import commons.graphes.misc.AlphaNonWeightedGraph;
/**
 * Exo 1 :
 * Je trouve la solution en travaillant uniquement sur les distances entre les noeuds.
 * 
 * Exo 2 :
 * Je reconstruite l'array2D et je calcule les coordonnées du target en essayant de faire la
 * correspondance entre les axes.
 */
public class Day06 {
	
	AlphaNonWeightedGraph aGraph;
	
	public static void main(String[] args) {
		try {
			new Day06().run();
		} catch (Exception e) {
			e.printStackTrace(System.out);
		}
	}
	
	public void run() throws Exception {
		String year = "2026";
		String day = "06";
		
		List<String> linesSampleA = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-inputa.txt").toURI()), Charset.defaultCharset());
		
        List<String> lines = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-input.txt").toURI()), Charset.defaultCharset());
		
        if (resolve1(linesSampleA, true) != 6) throw new IllegalStateException("A");        
        
        if (resolve1(lines, false) != 1492) throw new IllegalStateException("B");
        
        int[][] coordsA = new int[][] {
				{11,20},
				{10,22},
				{12,22}
		};
        if (!resolve2(linesSampleA, coordsA, "7", true).equals("12,22")) throw new IllegalStateException("C");
        
        int[][] coordsA2 = new int[][] {
				{20,11},
				{22,10},
				{22,12}
		};
        if (!resolve2(linesSampleA, coordsA2, "7", true).equals("22,12")) throw new IllegalStateException("C2");
        
        int[][] coords = new int[][] {
				{47,30},
				{29,59},
				{56,35}
		};        
        if (!resolve2(lines, coords, "2026", false).equals("46,48")) throw new IllegalStateException("D");
        
        int[][] coords2 = new int[][] {
				{30,47},
				{59,29},
				{35,56}
		};        
        if (!resolve2(lines, coords2, "2026", false).equals("48,46")) throw new IllegalStateException("D");
        
        System.out.println("Done");
	}
    
    int resolve1(List<String> lines, boolean debug) {
        System.out.println("-----------------------------------------");
        parseInput(lines, debug);
        
        List<Integer>[] adj = aGraph.getGrapheNonPondere().adj;
        
        List<Integer> corners = new ArrayList<>();
        for (int i = 0; i < adj.length; i++) {
        	List<Integer> neightbors = adj[i];
        	if (neightbors.size() == 2) {
				System.out.println("corner: #" + i + " = " + aGraph.codeToName.get(i));
				corners.add(i);
			}
		}

        int minDist = Integer.MAX_VALUE;
        int maxDist = Integer.MIN_VALUE;
        
        for (int i = 0; i < corners.size() - 1; i++) {
			for (int j = i+1; j < corners.size(); j++) {
				int from = corners.get(i);
				int to = corners.get(j);
				List<Integer> path = NonWeightedGraph.bfs_trajet(adj, from, to);
				System.out.print("dist corner: #" + i + " = " + aGraph.codeToName.get(from));
				System.out.print(" to corner: #" + i + " = " + aGraph.codeToName.get(to));
				System.out.println(" = " + path.size());
				minDist = Math.min(minDist, path.size());
				maxDist = Math.max(maxDist, path.size());
			}
		}
        
        Set<Integer> common = null;
        for (int i = 0; i < corners.size() - 1; i++) {
        	System.out.println("corner: #" + i + " = " + aGraph.codeToName.get(i));
        	int from = corners.get(i);
        	List<List<Integer>> distances = NonWeightedGraph.bfs_nodesByDistance(adj, from);
			Set<Integer> set = new HashSet<>();
			for (int node : distances.get(minDist)) {
				System.out.println(" > node: #" + node + " = " + aGraph.codeToName.get(node));
				set.add(node);
			}
        	
			if (common == null) {
				common = set;
			} else {
				common.retainAll(set);
			}
        }
                
        System.out.println("common: " + common);
        int center = common.iterator().next();
        System.out.println("center: #" + center + " = " + aGraph.codeToName.get(center));

        int result = Integer.parseInt(aGraph.codeToName.get(center));
        
        System.out.println("result: " + result);
        return result;
    }
    
    String resolve2(List<String> lines, int[][] coords, String target, boolean debug) {
        System.out.println("-----------------------------------------");
        parseInput(lines, debug);
        
        List<Integer>[] adj = aGraph.getGrapheNonPondere().adj;
        
        // Generate the 2D array from the adjacency list.
        int[][] array2D = generateArray2D(adj, debug);
        
        // Find the coordinates of the 3 given nodes in the array2D.
        int[][] coordsInArray2D = new int[3][2];
        int[] coordsTarget= null;
        
        for (int y = 0; y < array2D.length; y++) {
        	for (int x = 0; x < array2D.length; x++) {
            	if (aGraph.codeToName.get(array2D[x][y]).equals("1")) {
            		coordsInArray2D[0] = new int[] {x, y};
            		System.out.println("Found 1 at " + Arrays.toString(coordsInArray2D[0]));
            	} 
            	if (aGraph.codeToName.get(array2D[x][y]).equals("2")) {
            		coordsInArray2D[1] = new int[] {x, y};
            		System.out.println("Found 2 at " + Arrays.toString(coordsInArray2D[1]));
            	} 
            	if (aGraph.codeToName.get(array2D[x][y]).equals("3")) {
            		coordsInArray2D[2] = new int[] {x, y};
            		System.out.println("Found 3 at " + Arrays.toString(coordsInArray2D[2]));
            	} 
            	if (aGraph.codeToName.get(array2D[x][y]).equals(target)) {
            		coordsTarget = new int[] {x, y};
            		System.out.println("Found target at " + Arrays.toString(coordsTarget));
            	} 
        	}
        }        
        
        // Recherche des coordonnées du target dans l'array2D à partir des coordonnées des 3 points connus.
        // On détermine si les X/Y correspondent en calculant des similis vecteurs entre les 3 points
        // connus et en comparant avec les similis vecteurs des 3 points dans l'array2D.
        
        String result = "";
        int x_of_target, y_of_target;
        
        if (coordsInArray2D[0][0] - coordsInArray2D[1][0] == coords[0][0] - coords[1][0]
        		&& coordsInArray2D[1][0] - coordsInArray2D[2][0] == coords[1][0] - coords[2][0]) {
        	System.out.println("X corresponding (not tested)");
        	x_of_target = coords[0][0] - coordsInArray2D[0][0] + coordsTarget[0]; // not tested
        			
        } else if (coordsInArray2D[0][0] - coordsInArray2D[1][0] == - (coords[0][0] - coords[1][0])
        		&& coordsInArray2D[1][0] - coordsInArray2D[2][0] == - (coords[1][0] - coords[2][0])) {
        	System.out.println("X corresponding but reversed");
        	x_of_target = coords[0][0] + coordsInArray2D[0][0] - coordsTarget[0]; // tested
        	
        } else if (coordsInArray2D[0][1] - coordsInArray2D[1][1] == (coords[0][0] - coords[1][0])
        		&& coordsInArray2D[1][1] - coordsInArray2D[2][1] == (coords[1][0] - coords[2][0])) {
        	System.out.println("X switched but sense of X corresponding " + (coordsInArray2D[0][1] - coordsInArray2D[1][1]) + " / " + (coords[0][0] - coords[1][0]));
        	x_of_target = coords[0][0] - coordsInArray2D[0][1] + coordsTarget[1]; // tested
        	
        } else if (coordsInArray2D[0][1] - coordsInArray2D[1][1] == - (coords[0][0] - coords[1][0])
        		&& coordsInArray2D[1][1] - coordsInArray2D[2][1] == - (coords[1][0] - coords[2][0])) {
        	System.out.println("X switched and sense of X reversed");
        	x_of_target = coords[0][0] + coordsInArray2D[0][1] - coordsTarget[1]; // tested
        	
        } else {
			throw new IllegalStateException("X/Y not corresponding");
		}
        
        if (coordsInArray2D[0][1] - coordsInArray2D[1][1] == coords[0][1] - coords[1][1]
        		&& coordsInArray2D[1][1] - coordsInArray2D[2][1] == coords[1][1] - coords[2][1]) {
        	System.out.println("Y corresponding");
        	y_of_target = coords[0][1] - coordsInArray2D[0][1] + coordsTarget[1]; // tested
        			
        } else if (coordsInArray2D[0][1] - coordsInArray2D[1][1] == - (coords[0][1] - coords[1][1])
        		&& coordsInArray2D[1][1] - coordsInArray2D[2][1] == - (coords[1][1] - coords[2][1])) {
        	System.out.println("Y corresponding but reversed");
        	y_of_target = coords[0][1] + coordsInArray2D[0][1] - coordsTarget[1]; // tested
        	
        } else if (coordsInArray2D[0][0] - coordsInArray2D[1][0] == + (coords[0][1] - coords[1][1])
        		&& coordsInArray2D[1][0] - coordsInArray2D[2][0] == + (coords[1][1] - coords[2][1])) {
        	System.out.println("Y switched but Y corresponding (not tested)");
        	y_of_target = coords[0][1] + coordsInArray2D[0][0] + coordsTarget[0]; // not tested
        	
        } else if (coordsInArray2D[0][0] - coordsInArray2D[1][0] == - (coords[0][1] - coords[1][1])
        		&& coordsInArray2D[1][0] - coordsInArray2D[2][0] == - (coords[1][1] - coords[2][1])) {
        	System.out.println("Y switched and Y reversed");
        	y_of_target = coords[0][1] + coordsInArray2D[0][0] - coordsTarget[0]; // tested
        	
        } else {
			throw new IllegalStateException("Y/X not corresponding");
		}
       
        result = "" + x_of_target + "," + y_of_target;
        
        System.out.println("result: " + result);
        return result;    	
    }
    
    public int[][] generateArray2D(List<Integer>[] adj, boolean debug) {
        
    	// Look for the corners (they have only 2 neighbors).
    	
        Map<Integer, List<Integer>> cornersAdj = new HashMap<>();
        
        for (int i = 0; i < adj.length; i++) {
        	List<Integer> neightbors = adj[i];
        	if (neightbors.size() == 2) {
				System.out.println("corner: #" + i + " = " + aGraph.codeToName.get(i));
				cornersAdj.put(i, new ArrayList<>());
			}
		}

        // Create an adjacence list between the corners, by checking if the distance between them
        // is equal to the square size - 1.
        
        // En premier, on détermine les coins.
        
        int squareSize = (int) Math.sqrt(adj.length);
        System.out.println("squareSize: " + squareSize);
        
        Integer[] corners = cornersAdj.keySet().toArray(new Integer[0]);
        
        for (int i = 0; i < cornersAdj.size() - 1; i++) {
			for (int j = i+1; j < cornersAdj.size(); j++) {
				int from = corners[i];
				int to = corners[j];
				List<Integer> path = NonWeightedGraph.bfs_trajet(adj, from, to);
				if (debug) {
					System.out.print("dist corner: #" + i + " = " + aGraph.codeToName.get(from));
					System.out.print(" to corner: #" + i + " = " + aGraph.codeToName.get(to));
					System.out.println(" = " + path.size());
				}
				if (path.size() == squareSize - 1) {
					cornersAdj.get(Integer.valueOf(from)).add(to);
					cornersAdj.get(Integer.valueOf(to)).add(from);
				}
			}
		}

        if (debug) {
        	cornersAdj.forEach((k,v) -> {
        		System.out.println("cornersAdj: " + aGraph.codeToName.get(k));
        		v.forEach(c -> System.out.println(" > " + aGraph.codeToName.get(c)));
        	});
        }

        // On créer un carré de 2x2 avec les 4 coins.
        
        int[][] cornersArray2D = new int[2][2];
        cornersArray2D[0][0] = corners[0];
        cornersArray2D[0][1] = cornersAdj.get(corners[0]).get(0);
        cornersArray2D[1][0] = cornersAdj.get(corners[0]).get(1);
        
        int upRightCorner = cornersArray2D[1][0];
        System.out.println("upLeftCorner: " + aGraph.codeToName.get(corners[0]));
        System.out.println("upRightCorner: " + aGraph.codeToName.get(upRightCorner));
        System.out.println(" > 0 = " + aGraph.codeToName.get(cornersAdj.get(upRightCorner).get(0)));
        System.out.println(" > 1 = " + aGraph.codeToName.get(cornersAdj.get(upRightCorner).get(1)));
        
        if (!cornersAdj.get(upRightCorner).get(0).equals(corners[0])) {
			cornersArray2D[1][1] = cornersAdj.get(upRightCorner).get(0);
		} else {
			cornersArray2D[1][1] = cornersAdj.get(upRightCorner).get(1);
		}
        System.out.println("Array:");
        System.out.println(aGraph.codeToName.get(cornersArray2D[0][0]) + " " + aGraph.codeToName.get(cornersArray2D[1][0]));
        System.out.println(aGraph.codeToName.get(cornersArray2D[0][1]) + " " + aGraph.codeToName.get(cornersArray2D[1][1]));
        
        // On génère la colonne de gauche et de droite à partir des 2 coins de gauche et de droite.
        // Puis on génère les lignes à partir des points de droite et de gauche.
        
        int[][] array2D = new int[squareSize][squareSize];
        
        List<Integer> pathLeft = NonWeightedGraph.bfs_trajet(adj, cornersArray2D[0][0], cornersArray2D[0][1]);
        List<Integer> pathRight = NonWeightedGraph.bfs_trajet(adj, cornersArray2D[1][0], cornersArray2D[1][1]);
        
    	array2D[0][0] = cornersArray2D[0][0];
    	array2D[squareSize - 1][0] = cornersArray2D[0][1];
		
        for (int y = 0; y < squareSize - 1; y++) {
        	array2D[0][y + 1] = pathLeft.get(y);
			array2D[squareSize - 1][y + 1] = pathRight.get(y);
        }
        
        for (int y = 0; y < squareSize; y++) {
        	List<Integer> path = NonWeightedGraph.bfs_trajet(adj, array2D[0][y], array2D[squareSize - 1][y]);
        	System.out.print("line:" + y + " = " + aGraph.codeToName.get(array2D[0][y]) + " ");
        	for (int x = 0; x < squareSize - 1; x++) {
				array2D[x + 1][y] = path.get(x);
				System.out.print(aGraph.codeToName.get(array2D[x + 1][y]) + " ");
			}
			System.out.println();
        }
        
        return array2D;
    }
    
    void parseInput(List<String> lines, boolean debug) {
        
        aGraph = new AlphaNonWeightedGraph(); 
                
        lines.forEach(l -> {
        	if (debug) System.out.println("line: " + l);
        	String[] parts = l.split("-");
        	String[] neighbors = parts[1].split(",");
        	String from = parts[0];
        	
        	if (debug) System.out.println("from: " + from + " > " + Arrays.toString(neighbors));
        	for (int i = 0; i < neighbors.length; i++) {
        		aGraph.addBiDirEdge(from, neighbors[i]);
        		if (debug) System.out.println(" > " + neighbors[i]);
        	}
        });

    }

}
