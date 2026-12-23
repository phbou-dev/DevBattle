package advent.a2025;

import java.nio.charset.Charset;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

import commons.graphes.misc.AlphaNonWeightedGraph;
/**
 * Exo 1 :
 * Je fais la liste de tous les chemins possibles.
 * 
 * Exo 2 :
 * Il y a une simplification car le graphe est hiérarchique (sans boucle)
 * à partir de "svr".
 * On peut alors faire un DP pour descendre l'arbre vers la solution. 
 */
public class Day11 {

	public static void main(String[] args) {
		try {
			new Day11().run();
		} catch (Exception e) {
			e.printStackTrace(System.out);
		}
	}
	
	AlphaNonWeightedGraph aGraph;

    int resolve1(List<String> lines, boolean debug) {
        System.out.println("-----------------------------------------");
        
        aGraph = new AlphaNonWeightedGraph(); 
        
        lines.forEach(l -> {
        	String[] parts = l.split(" ");
        	String from = parts[0].substring(0, parts[0].length() - 1);
        	if (debug) System.out.println("from: " + from);
        	for (int i = 1; i < parts.length; i++) {
        		aGraph.addEdge(from, parts[i]);
        		if (debug) System.out.println(" > " + parts[i]);
        	}
        });
        List<Integer>[] adj = aGraph.getGrapheNonPondere().adj;
        
        int result = dfs_paths(adj, aGraph.nameToCode.get("you"), aGraph.nameToCode.get("out"));
        
//        if (debug) {
//	        paths.forEach(p -> {
//	        	StringJoiner path = new StringJoiner(",");
//	        	p.forEach(n -> {path.add(aGraph.codeToName.get(n));});
//	        	System.out.println("path: " + path);
//	        });
//        }
        
        System.out.println("result: " + result);
        return result;
    }    
    
    /**
     * BFS : Parcours en largeur
     * 
     * @return Retoune la liste des noeuds par distance. Contient le noeud de départ. 
     */
    public List<Integer> bfs(List<Integer>[] adj, int start) {
        List<Integer> result = new ArrayList<>();
        
        boolean[] visited = new boolean[adj.length];
        Deque<Integer> pile = new ArrayDeque<>();
        
        pile.add(start);
        visited[start] = true;
        
        while (!pile.isEmpty()) {
            int noeud = pile.pop();
            result.add(noeud);
            //System.out.println("node:" + aGraph.codeToName.get(noeud));
            
            for (int neighbor : adj[noeud]) {
                if (!visited[neighbor]) { 
                    pile.add(neighbor);
                    visited[neighbor] = true;
                } else {
                	//System.out.println(" > neighbor already visited:" + aGraph.codeToName.get(neighbor));
                }
            }
        }
        return result;
    }
    
    long resolve2(List<String> lines, boolean debug) throws Exception {
        System.out.println("-----------------------------------------");
        
        // Parsing
        
        aGraph = new AlphaNonWeightedGraph(); 
        
        lines.forEach(l -> {
        	String[] parts = l.split(" ");
        	String from = parts[0].substring(0, parts[0].length() - 1);
        	//if (debug) System.out.println("from: " + from);
        	for (int i = 1; i < parts.length; i++) {
        		aGraph.addEdge(from, parts[i]);
        		if (debug) System.out.println(from + " " + parts[i]);
        	}
        });
        List<Integer>[] adj = aGraph.getGrapheNonPondere().adj;
        
        // Vérif qu'il n'y a pas de boucles dans le graphe
        
        List<Integer> childNodes = bfs(adj, aGraph.nameToCode.get("svr"));
        
        final AtomicInteger nbLoop = new AtomicInteger(0);
        
        childNodes.forEach(child -> {
        	System.out.println("child: " + aGraph.codeToName.get(child));
        	
        	adj[child].forEach(neigh -> {
    	        System.out.print("> " + aGraph.codeToName.get(neigh) + ", trajet au plus court " + aGraph.codeToName.get(neigh) + "/" + aGraph.codeToName.get(child) + ": ");
    	        List<Integer> path = bfs_trajet(adj, neigh, child);
    	    	StringJoiner pathString = new StringJoiner(",");
    	        if (path != null) {
    	        	path.forEach(n -> {pathString.add(aGraph.codeToName.get(n));});
    	        	nbLoop.set(nbLoop.get() + 1);
    	        }
    	    	System.out.println(pathString);
        		
        	});
        });
        
        System.out.println("nbLoop: " + nbLoop);
        
        if (nbLoop.get() > 0) throw new Exception("There is loops in the graph !!");
        
        long result1 = nbPaths(adj, aGraph.nameToCode.get("svr"), aGraph.nameToCode.get("fft"), 1); 
        long result2 = nbPaths(adj, aGraph.nameToCode.get("fft"), aGraph.nameToCode.get("dac"), result1); 
        long result = nbPaths(adj, aGraph.nameToCode.get("dac"), aGraph.nameToCode.get("out"), result2); 
        
        System.out.println("result: " + result);
        return result;
    }

	private long nbPaths(List<Integer>[] adj, int from, int to, long init) throws Exception {
		long[] memo = new long[adj.length];
        boolean[] visited = new boolean[adj.length];
        
        ArrayDeque<Integer> queue = new ArrayDeque<>(adj.length);
        
        System.out.println("from: " + from + ", to: " + to);
        
        queue.add(from);
        memo[from] = init;
        
        while (!queue.isEmpty()) {
            int node = queue.pop();
        	System.out.println("> node: " + node + " " + aGraph.codeToName.get(node) + " = " + memo[node]);
        	visited[node] = false;
        	
            if (node == to) continue;
            
            if (memo[node] == 0) throw new Exception("No counter");
            
            for (int neighbor : adj[node]) {
            	memo[neighbor] += memo[node];
            	if (!visited[neighbor]) {
	                queue.add(neighbor);
	                visited[neighbor] = true;
            	}
            }
        	memo[node] = 0;
            
        }
        
        long result = memo[to];
		return result;
	}
    
    private int dfs_paths(List<Integer>[] adj, int start, int end) {
    	int[] result = new int[1];
    	List<Integer> path = List.of(start);
    	int[] visited = new int[aGraph.nameToCode.size()];
    	visited[start] = 1;
    	
        dfs_pathsRecurs(adj, start, end, path, visited, result);
        return result[0];
    }
    
    private void dfs_pathsRecurs(List<Integer>[] adj, int current, int end, List<Integer> path,
    		int[] visited, int[] result) {

//    	String chevrons = "                                            ".substring(0, path.size()*2) + "!";
//      System.out.println(chevrons + " -- dfs " + current + " " + aGraph.codeToName.get(current) + " : " + visited);
     
    	if (current == end) {    		
        	StringJoiner pathString = new StringJoiner(",");
        	path.forEach(n -> {pathString.add(aGraph.codeToName.get(n));});
        	System.out.println("path found: " + pathString);

        	result[0]++;
    		
    	} else {

	    	for (int neigh : adj[current]) {
	            if (visited[neigh] == 0) {
	                //System.out.println(chevrons + " > "+noeud);
	            	List<Integer> forkedPath = new ArrayList<>(path);
	            	forkedPath.add(neigh);

	            	int[] forkedVisited = visited.clone();
	            	forkedVisited[neigh]++;
	            	
	            	dfs_pathsRecurs(adj, neigh, end, forkedPath, forkedVisited, result);
	            }
	        }
	    	
    	}
        
    }
	
	public void run() throws Exception {
		String year = "2025";
		String day = "11";
		
		List<String> linesSampleA = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-inputa.txt").toURI()), Charset.defaultCharset());
        
        if (resolve1(linesSampleA, true) != 5) throw new IllegalStateException("A0");
		
        List<String> lines = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-input.txt").toURI()), Charset.defaultCharset());
		
        if (resolve1(lines, false) != 701) throw new IllegalStateException("B");
		
		List<String> linesSampleB = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-inputb.txt").toURI()), Charset.defaultCharset());
        
        if (resolve2(linesSampleB, true) != 2) throw new IllegalStateException("C0");
        
        if (resolve2(lines, true) != 390108778818526L) throw new IllegalStateException("D");
        
        System.out.println("Done");
	}
		
    /**
     * BFS : Trajet pour aller d'un noeud à un autre
     * 
     * @return Retoune une liste de noeuds du suivant à from jusqu'à to inclus.
     * Le nb de noeud correspond à la distance.
     * Retourne null si pas de trajet. 
     * 
     */
    public List<Integer> bfs_trajet(List<Integer>[] adj, int from, int to) {
        
        boolean[] visited = new boolean[adj.length];
        int[] predecessor = new int[adj.length];
        ArrayDeque<Integer> pile = new ArrayDeque<>();
        
        pile.add(from);
        visited[from] = true;
        predecessor[from] = -1;
        predecessor[to] = -1;
        
        while (!pile.isEmpty()) {
            int node = pile.pop();
            
            if (node == to) break;
            
            for (int neighbor : adj[node]) {
                if (!visited[neighbor]) {
                    pile.add(neighbor);
                    visited[neighbor] = true;
                    predecessor[neighbor] = node;
                }
            }
            
        }
        
        if (predecessor[to] == -1) {
            return null;
        }

        LinkedList<Integer> result = new LinkedList<>();
        int node = to;
        
        while (predecessor[node] > -1) {
            result.addFirst(node);
            node = predecessor[node];
        }
        
        return result;
    }
}
