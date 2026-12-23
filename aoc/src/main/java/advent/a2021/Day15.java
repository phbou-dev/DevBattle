package advent.a2021;

import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.*;
import java.util.*;

import commons.graphes.WeightedGraph;

/**
 * C'est un Dijkstra.
 * Il suffit de transformer la grille en liste d'adjacence.
 */

public class Day15 {

    static final int[][] VECTORS = new int[][] {{0, -1}, {-1, 0}, {1, 0}, {0, 1}};

    public static void main(String[] args) {
		try {
			new Day15().run();
		} catch (Exception e) {
			e.printStackTrace(System.out);
		}
	}

    int resolve1(List<String> lines, boolean debug) {
        System.out.println("-----------------------------------------");
        
        int HEIGHT = lines.size();
        int WIDTH = lines.get(0).trim().length();
        System.out.println("HEIGHT: " + HEIGHT);
        System.out.println("WIDTH: " + WIDTH);
        
        int[][] grid = new int[HEIGHT][WIDTH];
        for (int y = 0; y < HEIGHT; y++) {
        	String line = lines.get(y);
        	for (int x = 0; x < WIDTH; x++) {
        		grid[y][x] = Integer.parseInt("" + line.charAt(x));
        	}
        }
        
        WeightedGraph graph = new WeightedGraph(HEIGHT * WIDTH);

        for (int y = 0; y < HEIGHT; y++) {
        	for (int x = 0; x < WIDTH; x++) {
                
                for (int i = 0; i < VECTORS.length; i++) {
                    int x2 = x + VECTORS[i][0];
                    int y2 = y + VECTORS[i][1];
                    
                    if (x2 >= 0 && x2 < WIDTH && y2 >= 0 && y2 < HEIGHT) {
                    	graph.addEdge(x + (y * WIDTH), x2 + (y2 * WIDTH), grid[y2][x2]);
                    }
                }
        		
        	}
        }

        int result = graph.dijkstra(0, (HEIGHT * WIDTH) - 1);
        System.out.println("result: " + result);
        return result;
    }

    int resolve2(List<String> lines, boolean debug) {
        System.out.println("-----------------------------------------");
        
        int HEIGHT = lines.size();
        int WIDTH = lines.get(0).trim().length();
        System.out.println("HEIGHT: " + HEIGHT);
        System.out.println("WIDTH: " + WIDTH);
        
        int[][] grid = new int[HEIGHT * 5][WIDTH * 5];
        for (int y = 0; y < HEIGHT; y++) {
        	String line = lines.get(y);
        	for (int x = 0; x < WIDTH; x++) {
       		
        		for (int ym = 0; ym < 5; ym++) {
        			for (int xm = 0; xm < 5; xm++) {
        				int val = 0;
                		// 3 cas :
        				
                		// 1/ On est dans le premier carré en haut à gauche, on prend la valeur du JDD
        				if (ym == 0 && xm == 0) {
        					val = Integer.parseInt("" + line.charAt(x));
        				} else if (ym == 0) {
        					// 2/ On est sur la première ligne => on prend comme base la valeur à gauche
        					val = Math.max(1, (grid[y][x + ((xm - 1) * WIDTH)] + 1) % 10);
        				} else {
        					// 3/ On n'est pplus sur la première ligne => on prend comme base la valeur de dessus
        					val = Math.max(1, (grid[y + ((ym - 1) * HEIGHT)][x + (xm * WIDTH)] + 1) % 10);
    					}
        				
        				grid[y + (ym * HEIGHT)][x + (xm * WIDTH)] = val;
        			}
        		}
        		
        	}
        }
        
        HEIGHT *= 5;
        WIDTH *= 5;

        if (debug) {
            for (int y = 0; y < HEIGHT; y++) {
            	if ((y % 10) == 0) System.out.println(); 
            	String line = "";
            	for (int x = 0; x < WIDTH; x++) {
            		if ((x % 10) == 0) line += " "; 
            		line += grid[y][x];
            	}
            	System.out.println(line);
            }
        }
        
        WeightedGraph graph = new WeightedGraph(HEIGHT * WIDTH);

        for (int y = 0; y < HEIGHT; y++) {
        	for (int x = 0; x < WIDTH; x++) {
                
                for (int i = 0; i < VECTORS.length; i++) {
                    int x2 = x + VECTORS[i][0];
                    int y2 = y + VECTORS[i][1];
                    
                    if (x2 >= 0 && x2 < WIDTH && y2 >= 0 && y2 < HEIGHT) {
                    	graph.addEdge(x + (y * WIDTH), x2 + (y2 * WIDTH), grid[y2][x2]);
                    }
                }
        		
        	}
        }
        
        int result = graph.dijkstra(0, (HEIGHT * WIDTH) - 1);
        System.out.println("result: " + result);
        return result;
    }

	public void run() throws IOException, URISyntaxException {
		String year = "2021";
		String day = "15";
		
		List<String> linesSampleA = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-inputa.txt").toURI()), Charset.defaultCharset());
        
        if (resolve1(linesSampleA, true) != 40) throw new IllegalStateException("A0");
		
        List<String> lines = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-input.txt").toURI()), Charset.defaultCharset());
		
        if (resolve1(lines, false) != 652) throw new IllegalStateException("B");
        
        //----------------------------------

        if (resolve2(linesSampleA, true) != 315) throw new IllegalStateException("C");
		
        if (resolve2(lines, false) != 2938) throw new IllegalStateException("D");

	}
	
}
