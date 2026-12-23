package advent.a2022;
/**
 * 
 * #GRAPH #FLOYDWARSHALL
 */
import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import commons.Logger;
import commons.graphes.FloydWarshallAlgorithm;
import commons.graphes.NonWeightedGraph;

public class Day16 {
	private static final Logger LOGGER = new Logger();
	
	Map<String, String[]> dataIn;
    Map<String, Integer> nameToCode;
    Map<Integer, String> codeToName;
    Map<Integer, Integer> rates;
	int[][] distances;
	int[][] gain;
	int[] ratedNodes;
	
	public static void main(String[] args) {
		try {
			LOGGER.level = 1;
			LOGGER.printer = System.out;
			new Day16().run();
		} catch (Exception e) {
			e.printStackTrace(System.out);
		}
	}
	
	public void run() throws IOException, URISyntaxException {
		List<String> demo = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a2022/input16a.txt").toURI()), Charset.defaultCharset());

		List<String> jdd = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a2022/input16f.txt").toURI()), Charset.defaultCharset());
		
		long ts = System.currentTimeMillis();
		
		if (1651 != exo1(demo, 30)) throw new IllegalStateException("invalid response for exo1 demo");
		if (1580 != exo1(jdd, 30)) throw new IllegalStateException("invalid response for exo1 jdd");
		if (1707 != exo2(demo, 26)) throw new IllegalStateException("invalid response for exo2 demo");
		if (2213 != exo2(jdd, 26)) throw new IllegalStateException("invalid response for exo2 jdd");
		
		LOGGER.info("Duration:", (System.currentTimeMillis() - ts) / 1_000);
	}

	private void calculateInformations(List<String> lines, int nbMinutes) {
		
		dataIn = new HashMap<>();
        nameToCode = new HashMap<>();
        codeToName = new HashMap<>();
        rates = new HashMap<>();
        
        int N = 0;
        
        for (int i = 0; i < lines.size(); i++) {
        	String line = lines.get(i);
            System.out.println("line: " + line);
            
            // Valve JE has flow rate=16; tunnels lead to valves AD, JG, EN, ZZ, WF
            // 012345678901234567890123456
            String node = line.substring(6, 8);
            int pos1 = line.indexOf(";");
            int pos2 = line.indexOf("valves");
            int pos3 = line.indexOf("valve");
            
            String rateS = line.substring(23, pos1);
            int rate = Integer.parseInt(rateS);
            
            String valves = null;
            if (pos2 > -1) valves = line.substring(pos2 + 7);
            else valves = line.substring(pos3 + 6);
            
            String[] neighbors = valves.trim().split(", ");
            
            System.out.println(" > node: " + node + ", rate: " + rate + ", valves: " + valves + " = " + Arrays.toString(neighbors));
            
            dataIn.put(node, neighbors);
            
            if (!nameToCode.containsKey(node)) {
            	nameToCode.put(node, N);
                codeToName.put(N, node);
                N++;
            }
            
            for (String name : neighbors) {
                if (!nameToCode.containsKey(name)) {
                    nameToCode.put(name, N);
                    codeToName.put(N, name);
                    N++;
                }
            }
            
            if (rate > 0) {
            	rates.put(nameToCode.get(node), rate);
            }
            
        }
        
        nameToCode.forEach((name, code) -> System.out.println("nameToCode: " + name + " to " + code));
        codeToName.forEach((code, name) -> System.out.println("codeToName: " + code + " to " + name));
        
        // Création d'un graphe simple
        
        NonWeightedGraph graphNP = new NonWeightedGraph(N);
        
        System.out.println("Edges:");
        
        for (Map.Entry<String, String[]> e : dataIn.entrySet()) {
            int from = nameToCode.get(e.getKey());
            
            for (String destName : e.getValue()) {
                int dest = nameToCode.get(destName);
                System.out.println(from + " " + dest);
                //System.out.println("addEdge: " + from + " > " + dest);
                graphNP.addBiDirEdge(from, dest);
            }

        }
        
        distances = FloydWarshallAlgorithm.getDistanceMatrix(graphNP.adj);
        
        for (int i = 0; i < N; i++) {
        	System.out.println("distances[" + i + "] = " + Arrays.toString(distances[i]));
        }
        
        System.out.println("rates count: " + rates.size());
        ratedNodes = new int[rates.size()];
        
        // trier les rates par gain décroissant
        
        List<Map.Entry<Integer, Integer>> ratesList = new ArrayList<>(rates.entrySet());
        ratesList.sort(Map.Entry.comparingByValue());
        Collections.reverse(ratesList);
        
        {
        	int i = 0;
	        for (Map.Entry<Integer, Integer> e : ratesList) {
	        	System.out.println(" > rates: " + e);
	        	ratedNodes[i] = e.getKey();
	        	i++;
	        }
	        System.out.println("ratedNodes = " + Arrays.toString(ratedNodes));
        }
        
        gain = new int[N][31]; 
        for (Map.Entry<Integer, Integer> e : rates.entrySet()) {
        	for (int i = 0; i <= 30; i++) {
        		gain[e.getKey()][i] = e.getValue() * (nbMinutes - i); 
        	}
        	System.out.println("gain[" + e.getKey() + "] = " + Arrays.toString(gain[e.getKey()]));
        }
	}
	
   	private int exo1(List<String> lines, int nbMinutes) {
   		calculateInformations(lines, nbMinutes);
        
        bestScore = 0;
        
        exo1Reccursif(0, nameToCode.get("AA"), new boolean[rates.size()], 0);
        
        LOGGER.info("best:", bestScore);
        
        return bestScore;
	}

	int bestScore = 0;
	long countCombinaison = 0;
	
	void exo1Reccursif(int depth, int node, boolean[] visited, int sum) {
		String chevrons = "                                                          ".substring(0, depth + 1) + "!";
		
		LOGGER.trace(chevrons, "exo1Recc: depth", depth, "node", codeToName.get(node), "sum", sum);

		
		// Coupure de branche (mais qui sert à rien dans l'exo1)
		
	    int simulMaxScore = sum;
	    for (int i = 0; i < ratedNodes.length; i++) {
	        if (!visited[i]) simulMaxScore += gain[ratedNodes[i]][depth]; 
	    }
	    LOGGER.trace(chevrons, " > simulMaxScore:", simulMaxScore);
	    if (simulMaxScore < bestScore) {
	        LOGGER.trace("back track", simulMaxScore, bestScore);
	        return;
	    }
		
		boolean terminal = true;
		for (int i = 0; i < ratedNodes.length; i++) {
			if (!visited[i]) {
				int distance = distances[node][ratedNodes[i]];
				int newDepth = depth + distance + 1;
				LOGGER.trace(chevrons, "> next node", codeToName.get(ratedNodes[i]), "distance", distance, "newDepth", newDepth);
				if (newDepth < 30) {
					LOGGER.trace(chevrons, "  >> gain", gain[ratedNodes[i]][newDepth]);
					terminal = false;
					visited[i] = true;
					exo1Reccursif(newDepth, ratedNodes[i], visited, sum + gain[ratedNodes[i]][newDepth]);
					visited[i] = false;
				}
			}
		}
		
		if (terminal) {
			LOGGER.trace(chevrons, " >> final: sum", sum);
			if (sum > bestScore) {
				bestScore = sum;
				LOGGER.trace(chevrons, " ********* bestExo1", bestScore);
			}
		}
		
	}
    
    private int exo2(List<String> lines, int nbMinutes) {
        calculateInformations(lines, nbMinutes);
        
        bestScore = 0;
        countCombinaison = 0;
        int startingNode = nameToCode.get("AA");
        
        exo2Reccursif(new int[] {0, 0}, new int[] {startingNode, startingNode}, new boolean[rates.size()], 0);
        
        LOGGER.info("best:", bestScore, "countCombinaison:", countCombinaison);
        
        return bestScore;
    }
    
    void exo2Reccursif(int[] depths, int[] nodes, boolean[] visited, int sum) {
        int minDepth = Math.min(depths[0],  depths[1]);
        String chevrons = "                                                          ".substring(0, minDepth + 1) + "!";
        
        LOGGER.trace(chevrons, "exo2Recc: depths", Arrays.toString(depths), "nodes", codeToName.get(nodes[0]), codeToName.get(nodes[1]), "sum", sum);
        
        // Coupure de branche
        
        int nodeOfLowestDepth = nodes[0];
        if (minDepth == depths[1]) nodeOfLowestDepth = nodes[1];
        int simulMaxScore = sum;
        for (int i = 0; i < ratedNodes.length; i++) {
            if (!visited[i]) {
            	int distance = distances[nodeOfLowestDepth][ratedNodes[i]];
            	int newDepth = minDepth + distance + 1;
            	if (newDepth < 26) simulMaxScore += gain[ratedNodes[i]][minDepth];
            }
        }
        LOGGER.trace(chevrons, " > simulMaxScore:", simulMaxScore);
        if (simulMaxScore < bestScore) {
            LOGGER.trace("back track", simulMaxScore, bestScore);
            return;
        }
       
        boolean terminal = true;
        boolean oneLoop = depths[0] == 0 && depths[1] == 0;
        
        for (int i = 0; i < ratedNodes.length; i++) {
            if (!visited[i]) {
                for (int j = 0; j < 2; j++) {
                    if (depths[j] != minDepth) continue;
                    
                    int node = nodes[j];
                    int distance = distances[node][ratedNodes[i]];

                    int depth = depths[j];
                    int newDepth = depth + distance + 1;
                    
                    LOGGER.trace(chevrons, "> next node", j, codeToName.get(ratedNodes[i]), "distance", distance, "newDepth", newDepth);
                    if (newDepth < 26) {

                        int[] newDepths = depths.clone();
                        int[] newNodes = nodes.clone();
                        newDepths[j] = newDepth;
                        newNodes[j] = ratedNodes[i];

                        LOGGER.trace(chevrons, "  >> gain", gain[ratedNodes[i]][newDepth]);
                        terminal = false;
                        visited[i] = true;
                        exo2Reccursif(newDepths, newNodes, visited, sum + gain[ratedNodes[i]][newDepth]);
                        visited[i] = false;
                    }
                    
                    if (oneLoop) break;
                }
            }
        }
        
        if (terminal) {
        	countCombinaison++;
            LOGGER.trace(chevrons, " >> final: sum", sum);
            if (sum > bestScore) {
                bestScore = sum;
                LOGGER.info(chevrons, " ********* BEST", bestScore);
            }
        }
        
    }

}
