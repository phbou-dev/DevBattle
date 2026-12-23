package advent.a2024;

import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.TimeUnit;

import org.jgrapht.graph.DefaultUndirectedGraph;
import org.jgrapht.Graph;
import org.jgrapht.alg.clique.BronKerboschCliqueFinder;
import org.jgrapht.graph.DefaultEdge;

public class Day23 {

	public static void main(String[] args) {
		try {
			new Day23().run();
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

    String resolve2(List<String> lines, boolean debug) {
        System.out.println("-----------------------------------------");

        Graph<String, DefaultEdge> g = new DefaultUndirectedGraph<>(DefaultEdge.class);
        
        for (int k = 0; k < lines.size(); k++) {
            String line = lines.get(k).trim();
            String[] nodes = line.split("-");
            if (debug) System.out.println("nodes: " + nodes[0] + " <> " + nodes[1]);
            if (!g.containsVertex(nodes[0])) g.addVertex(nodes[0]);
            if (!g.containsVertex(nodes[1])) g.addVertex(nodes[1]);
            g.addEdge(nodes[0], nodes[1]);     
        }
        
        BronKerboschCliqueFinder bkcf = new BronKerboschCliqueFinder(g, 30, TimeUnit.SECONDS);
        
        List<Set<String>> cliques = new ArrayList<>();
        
        bkcf.forEach(e -> {
            Set<String> clique = (Set<String>) e;
            cliques.add(clique);
            System.out.println("clique: " + clique);
        });
        
        int bestLength = -1;
        String result = null;
        for (Set<String> clique : cliques) {
                        
            if (clique.size() > bestLength) {
                List<String> list = new ArrayList<>();
                clique.forEach(list::add);
                Collections.sort(list);
                StringJoiner sj = new StringJoiner(",");
                list.forEach(sj::add);
                result = sj.toString();
                bestLength = clique.size();
                System.out.println("best result : " + result);
            }
        }
        
        System.out.println("bestLength: " + bestLength);
        System.out.println("result: " + result);
        return result;
    }
    
	
	public void run() throws IOException, URISyntaxException {
		List<String> linesSample = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a2024/input23-sample.txt").toURI()), Charset.defaultCharset());
		
        List<String> lines = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader().getResource("a2024/input23.txt").toURI()), Charset.defaultCharset());
        
        if (!resolve2(linesSample, true).equals("co,de,ka,ta")) throw new IllegalStateException("A");
		
        if (!resolve2(lines, false).equals("as,bu,cp,dj,ez,fd,hu,it,kj,nx,pp,xh,yu")) throw new IllegalStateException("C");
  
	}
	
}
