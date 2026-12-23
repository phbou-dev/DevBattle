package advent.a2021;

import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.*;
import java.util.*;
import commons.graphes.misc.AlphaNonWeightedGraph;

public class Day12 {

	public static void main(String[] args) {
		try {
			new Day12().run();
		} catch (Exception e) {
			e.printStackTrace(System.out);
		}
	}
	
	AlphaNonWeightedGraph aGraph;

    int resolve(List<String> lines, int maxVisit, boolean debug) {
        System.out.println("-----------------------------------------");
        
        aGraph = new AlphaNonWeightedGraph();
        
        lines.forEach(l -> aGraph.addBiDirEdge(l.split("-")[0], l.split("-")[1]));
        List<Integer>[] adj = aGraph.getGrapheNonPondere().adj;
        
        Set<Integer> bigs = new HashSet<>();
        aGraph.nameToCode.entrySet().forEach(e -> {if (e.getKey().charAt(0) < 'a') bigs.add(e.getValue());});
        
        List<List<Integer>> paths = dfs_paths(adj, aGraph.nameToCode.get("start"), aGraph.nameToCode.get("end"), bigs, maxVisit);
        
        if (debug) {
	        paths.forEach(p -> {
	        	StringJoiner path = new StringJoiner(",");
	        	p.forEach(n -> {path.add(aGraph.codeToName.get(n));});
	        	System.out.println("path: " + path);
	        });
        }
        
        int result = paths.size();
        System.out.println("result: " + result);
        return result;
    }
    
    
    private List<List<Integer>> dfs_paths(List<Integer>[] adj, int start, int end, Set<Integer> bigs, int maxVisit) {
    	List<List<Integer>> result = new ArrayList<>();
    	List<Integer> path = List.of(aGraph.nameToCode.get("start"));
    	int[] visited = new int[aGraph.nameToCode.size()];
    	visited[aGraph.nameToCode.get("start")] = 2;
    	
        dfs_pathsRecurs(adj, start, end, path, visited, result, bigs, maxVisit);
        return result;
    }
    
    private void dfs_pathsRecurs(List<Integer>[] adj, int current, int end, List<Integer> path,
    		int[] visited, List<List<Integer>> result, Set<Integer> bigs, int maxVisit) {

//    	String chevrons = "                                            ".substring(0, path.size()*2) + "!";
//      System.out.println(chevrons + " -- dfs " + current + " " + aGraph.codeToName.get(current) + " : " + visited);
     
    	if (current == end) {
    		result.add(path);
    	} else {
	    	for (int neigh : adj[current]) {
	            if (visited[neigh] < maxVisit || bigs.contains(neigh)) {
	                //System.out.println(chevrons + " > "+noeud);
	            	List<Integer> forkedPath = new ArrayList<>(path);
	            	forkedPath.add(neigh);

	            	int[] forkedVisited = visited.clone();
	            	if (!bigs.contains(neigh)) forkedVisited[neigh]++;
	            	int newMaxVisit = (forkedVisited[neigh] > 1 ? 1 : maxVisit);
	            	
	            	dfs_pathsRecurs(adj, neigh, end, forkedPath, forkedVisited, result, bigs, newMaxVisit);
	            }
	        }
    	}
        
    }
	
	public void run() throws IOException, URISyntaxException {
		String year = "2021";
		String day = "12";
		
		List<String> linesSampleA = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-inputa.txt").toURI()), Charset.defaultCharset());
        
        if (resolve(linesSampleA, 1, true) != 10) throw new IllegalStateException("A0");
		
		List<String> linesSampleB = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-inputb.txt").toURI()), Charset.defaultCharset());
        
        if (resolve(linesSampleB, 1, true) != 19) throw new IllegalStateException("A1");
		
		List<String> linesSampleC = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-inputc.txt").toURI()), Charset.defaultCharset());
        
        if (resolve(linesSampleC, 1, true) != 226) throw new IllegalStateException("A2");
		
        List<String> lines = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-input.txt").toURI()), Charset.defaultCharset());
		
        if (resolve(lines, 1, false) != 4549) throw new IllegalStateException("B");
        
        //----------------------------------
        
        if (resolve(linesSampleA, 2, true) != 36) throw new IllegalStateException("C0");
        if (resolve(linesSampleB, 2, true) != 103) throw new IllegalStateException("C1");
        if (resolve(linesSampleC, 2, false) != 3509) throw new IllegalStateException("C2");
        if (resolve(lines, 2, false) != 120535) throw new IllegalStateException("D");
  
	}
	
}
