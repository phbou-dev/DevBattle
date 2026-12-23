package advent.a2023;

/**
 * 
 * #GRAPHFLOW #EDMONDSKARP #GRAPHMINIMUMCUT Couper un graphe en 2.
 */
import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.*;

import commons.Logger;
import commons.graphes.FlowEdmondsKarp;
import commons.graphes.NonWeightedGraph;
import commons.graphes.Kosaraju;

public class Day25 {
    Logger LOGGER = new Logger();
    
    public static void main(String[] args) {
        try {
            new Day25().run();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    
    public void run() throws IOException, URISyntaxException {

        List<String> demo1 = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader()
                        .getResource("a2023/input25a.txt").toURI()), Charset.defaultCharset());

        List<String> jdd = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader()
                        .getResource("a2023/input25f.txt").toURI()), Charset.defaultCharset());
      
        if (54 != exo1(demo1)) throw new IllegalStateException("demo exo1");
        if (544523 != exo1(jdd)) throw new IllegalStateException("jdd exo1");

    }
    
    int exo1(List<String> lines) {

        Map<String, String[]> dataIn = new HashMap<>();
        Map<String, Integer> nameToCode = new HashMap<>();
        Map<Integer, String> codeToName = new HashMap<>();
        
        int N = 0;
        
        List<Integer> higestNeighbors = new ArrayList<>();
        int nbEdges = 0;
        
        for (int i = 0; i < lines.size(); i++) {
            System.out.println("line: " + lines.get(i));
            
            String[] split1 = lines.get(i).split(":");
            String[] split2 = split1[1].trim().split(" ");
            
            dataIn.put(split1[0], split2);
            
            if (!nameToCode.containsKey(split1[0])) {
                
                if (split2.length > 3) {
                	higestNeighbors.add(N);
                }

            	nameToCode.put(split1[0], N);
                codeToName.put(N, split1[0]);
                N++;
            }
            
            for (String name : split2) {
                if (!nameToCode.containsKey(name)) {
                    nameToCode.put(name, N);
                    codeToName.put(N, name);
                    N++;
                }
            }
            nbEdges += split2.length;
            
        }
        
        nameToCode.forEach((name, code) -> System.out.println("nameToCode: " + name + " to " + code));
        codeToName.forEach((code, name) -> System.out.println("codeToName: " + code + " to " + name));
        
        // Recherche d'une source et d'un puit
        
        // Création d'un graphe simple
        
        NonWeightedGraph graph = new NonWeightedGraph(N);
        
        System.out.println("Edges:");
        
        for (Map.Entry<String, String[]> e : dataIn.entrySet()) {
            int from = nameToCode.get(e.getKey());
            
            for (String destName : e.getValue()) {
                int dest = nameToCode.get(destName);
                System.out.println(from + " " + dest);
                //System.out.println("addEdge: " + from + " > " + dest);
                graph.addBiDirEdge(from, dest);
            }

        }

        // Recherche de 2 noeuds éloignées
        
        System.out.println("Highest neighbors: " + higestNeighbors);
        
        int source = -1, puit = -1, distanceSourcePuit = -1;
        
        for (int node : higestNeighbors) {
        	System.out.println("node: " + node);
        
	        List<List<Integer>> distances = NonWeightedGraph.bfs_nodesByDistance(graph.adj, node);
	        
	        for (int i = 0; i < distances.size(); i++) {
	        	System.out.println("distance: " + i + " => " + distances.get(i));
	        }
	        
	        if (distances.size() > distanceSourcePuit) {
	        	Optional<Integer> node2 = distances.get(distances.size() - 1).stream().filter(n -> graph.adj[n].size() >= 3).findAny();
	        	if (node2.isPresent()) {
	        		source = node;
	        		puit = node2.get();
	        	}
	        }
	        
        }
        System.out.println("source: " + source + ", puit: " + puit);
        
        // Creation graphe pour max flow
        
        System.out.println("nbNodes: " + N + ", nbEdges: " + nbEdges);
        
        FlowEdmondsKarp fek = new FlowEdmondsKarp(N + nbEdges);
        int edgeIndex = N;
        
        for (Map.Entry<String, String[]> e : dataIn.entrySet()) {
            int from = nameToCode.get(e.getKey());
            
            for (String destName : e.getValue()) {
                int dest = nameToCode.get(destName);
                //System.out.println(from + " " + dest);
                //System.out.println("addEdge: " + from + " > " + dest);
                
        		fek.addEdge(from, dest, 1);
        		fek.addEdge(dest, edgeIndex, 1);
        		fek.addEdge(edgeIndex, from, 1);
        		edgeIndex++;
            }

        }
       
        // On fait un max flow pour bloquer les arcs qui relient les 2 blocs 
        
        int maxFlow= fek.edmondsKarp(source, puit);
        System.out.println("maxFlow: " + maxFlow);
        if (maxFlow != 3) throw new IllegalStateException("maxFlow != 3");

        // On liste les nodes accessible de la source
        // mais on enlève les faux nodes qui ont été ajouté pour les arcs retour. 

        List<Integer> nodesReachable = fek.mincut(source);
        LOGGER.info("nodesReachable:", nodesReachable);
        final int max = N;
        long realNodes = nodesReachable.stream().filter(n -> n < max).count();
        
        // Résultat
        
        int res = (int) (realNodes * (N - realNodes));
        LOGGER.info("res:", res);
        return res;
    }

}
