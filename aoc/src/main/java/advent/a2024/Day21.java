package advent.a2024;

import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.*;
import java.util.*;

import commons.array2d.Array2DSnippets;
import commons.array2d.Coords;

/**
 * Partie 1:
 * On résoud le problème par la combinatoire à l'aide de fonctions récursives qui testent toutes
 * les combinaisons possibles.
 * Algo:
 * code numérique
 * --> Liste des combinaison de déplacements sur le numpad
 * --> Pour chaque combinaison de déplacement, générer les combinaisons de déplacement du robot suivant
 * --> Pas la peine de refaire une génération de combinaisons. On utilise directement le nb de touches à taper
 * 
 * Partie 2:
 * On repart de l'idée du nb de touche à taper et on remonte dans les robots.
 * 
 * Par exemple sur le dernier robot pour aller de A à v, il faut taper "v<A" soit 3 touches à la finale.
 * Mais sur le robot précédent, si on doit aller de A à v, il faut taper "v<A" sur le suivant puis
 * "v<A<A>>^A" soit l'équivalent des déplacements "Av" (2), "v<" (2) et "<A" (3) si l'on était sur le
 * dernier robot.
 * et ainsi de suite.
 * 
 * On calcule la longueur de chaque transition de touches sur le dirpad d'un robot à l'aide de ce 
 * que l'on a calculé pour le robot suivant.
 *   
 * 
 */
public class Day21 {
    
    static final String[] DIRS = new String[] {">", "v", "<", "^", "A"};
    static final int[] CHAR_TO_DIRS = new int[256];
    
    static {
        for (int i = 0; i < DIRS.length; i++) CHAR_TO_DIRS[DIRS[i].charAt(0)] = i;
    }
    
    static final String[][][] DIRS_TO_MOVES_ON_DIRECTIONNAL_KEYPAD = new String[5][5][];
    static final int[][] NB_DIRS_ON_DIRECTIONNAL_KEYPAD = new int[5][5];
    
    static {
        
        char[][] plan = new char[][] {
            "#..".toCharArray(), 
            "...".toCharArray()
        };

        int[][] dirsOnPanel = new int[][] {
            {-1,  3,  4},
            { 2,  1,  0}
        };
        
        int HEIGHT = 2, WIDTH = 3;
        
        for (int y0 = 0; y0 < HEIGHT; y0++) {
            for (int x0 = 0; x0 < WIDTH; x0++) {
                if (dirsOnPanel[y0][x0] == -1) continue;
                int from = dirsOnPanel[y0][x0];
                
                System.out.println("--------- " + DIRS[from] + " ---------");
                
                List<List<Coords>>[][] paths = new Array2DSnippets().bfs_paths(plan, x0, y0);
                
                for (int y = 0; y < HEIGHT; y++) {
                    for (int x = 0; x < WIDTH; x++) {
                        if (dirsOnPanel[y][x] == -1) continue;
                        
                        int to = dirsOnPanel[y][x];
                                
                        if (paths[y][x] == null) {
                            System.out.println("---- " + DIRS[to] + ", no paths");
                        } else {
                            System.out.println("---- " + DIRS[to] + ", paths: " + paths[y][x].size());
                            DIRS_TO_MOVES_ON_DIRECTIONNAL_KEYPAD[from][to] = new String[paths[y][x].size()];
                            for (int i = 0; i < paths[y][x].size(); i++) {
                                List<Coords> path = paths[y][x].get(i);
                                String line = "";
                                for (Coords c : path) if (c.value > -1) line += DIRS[c.value];
                                line += "A";
                                DIRS_TO_MOVES_ON_DIRECTIONNAL_KEYPAD[from][to][i] = line;
                                NB_DIRS_ON_DIRECTIONNAL_KEYPAD[from][to] = line.length();
                            }
                        }
                        System.out.println("    " + Arrays.toString(DIRS_TO_MOVES_ON_DIRECTIONNAL_KEYPAD[from][to])
                                + ", len: " + NB_DIRS_ON_DIRECTIONNAL_KEYPAD[from][to]);
                    }
                }
            }
        }
        
    }
    
    static final String[][][] DIRS_TO_MOVES_ON_NUMERICAL_KEYPAD = new String[11][11][];
    
    static {
        
        char[][] plan = new char[][] {
            "...".toCharArray(),
            "...".toCharArray(),
            "...".toCharArray(),
            "#..".toCharArray()
        };

        int[][] dirsOnPanel = new int[][] {
            { 7,  8,  9},
            { 4,  5,  6},
            { 1,  2,  3},
            {-1,  0, 10}
        };
        
        int HEIGHT = 4, WIDTH = 3;
                
        for (int y0 = 0; y0 < HEIGHT; y0++) {
            for (int x0 = 0; x0 < WIDTH; x0++) {
                if (dirsOnPanel[y0][x0] == -1) continue;
                int from = dirsOnPanel[y0][x0];
                
                //System.out.println("--------- " +from + " ---------");
                
                List<List<Coords>>[][] paths = new Array2DSnippets().bfs_paths(plan, x0, y0);
                
                for (int y = 0; y < HEIGHT; y++) {
                    for (int x = 0; x < WIDTH; x++) {
                        if (dirsOnPanel[y][x] == -1) continue;
                        
                        int to = dirsOnPanel[y][x];
                                
                        if (paths[y][x] == null) {
                            //System.out.println("---- " + to + ", no paths");
                        } else {
                            //System.out.println("---- " + to + ", paths: " + paths[y][x].size());
                            DIRS_TO_MOVES_ON_NUMERICAL_KEYPAD[from][to] = new String[paths[y][x].size()];
                            for (int i = 0; i < paths[y][x].size(); i++) {
                                List<Coords> path = paths[y][x].get(i);
                                String line = "";
                                for (Coords c : path) if (c.value > -1) line += DIRS[c.value];
                                line += "A";
                                DIRS_TO_MOVES_ON_NUMERICAL_KEYPAD[from][to][i] = line;
                            }
                            //System.out.println("    " + Arrays.toString(DIRS_TO_MOVES_ON_NUMERICAL_KEYPAD[from][to]));
                        }
                    }
                }
            }
        }
        
    }
    
	long resolve1(List<String> lines) {
        int result = 0;
        
        List<String> results = new ArrayList<>();
        
        for (String line : lines) {
    	    String code = line.trim();
    	    int min = calculateBestSoluce(code);
    	    int score = Integer.parseInt(code.substring(0, 3)) * min;
    	    System.out.println("score for code " + code + " = " + score);
    	    result += score;
    	    
    	    results.add(code + "=" + score);
        }
        
        results.forEach(System.out::println);
	    System.out.println("result: " + result);
	    return result;
	}
    
    int calculateBestSoluce(String code) {
        
        List<String> soluces = new ArrayList<>();
        recurseNumPad(code, 0, "", 'A', soluces);
        
        System.out.println("soluces for :" + code);
        soluces.forEach(System.out::println);

        int min = Integer.MAX_VALUE;
        
        for (String dirsOnNumPad : soluces) {
            System.out.println("----- Dig in dirsOnNumPad: " + dirsOnNumPad + ", eval: " + evaluate(dirsOnNumPad));
            List<String> soluces2 = new ArrayList<>();
            recurseDirPad(dirsOnNumPad, 0, "", 'A', soluces2);
            
            System.out.println("soluces2:");
            for (String soluce : soluces2) {
                int eval = evaluate(soluce);
                min = Math.min(min, eval);
            }
        }
        System.out.println(">> min: " + min);
        
        return min;
    }
    
	private int evaluate(String soluce) {
	    char currentKey = 'A';
	    int sum = 0;
	    for (int i = 0; i < soluce.length(); i++) {
	        int fromKey = getDirKey(currentKey);
	        int toKey = getDirKey(soluce.charAt(i));
	        if (NB_DIRS_ON_DIRECTIONNAL_KEYPAD[fromKey][toKey] == 0) throw new IllegalStateException();
	        sum += NB_DIRS_ON_DIRECTIONNAL_KEYPAD[fromKey][toKey];
	        
	        currentKey = soluce.charAt(i);
	    }
	    System.out.println(soluce + " " + sum);
	    
        return sum;
    }

    void recurseNumPad(String code, int index, String soluce, char currentKey, List<String> soluces) {
	    
	    if (index == code.length()) {
	        soluces.add(soluce);
	        return;
	    }
	    
        int fromKey = getNumKey(currentKey);
        int toKey = getNumKey(code.charAt(index));
        
        String[] paths = DIRS_TO_MOVES_ON_NUMERICAL_KEYPAD[fromKey][toKey];
        
        if (paths.length == 0) throw new IllegalStateException();

        for (int i = 0; i < paths.length; i++) {
            recurseNumPad(code, index + 1, soluce + paths[i], code.charAt(index), soluces);
        }
	    
	}
    
    int getNumKey(char key) {
        if (key == 'A') return 10;
        return key - '0';
    }
    
    void recurseDirPad(String code, int index, String soluce, char currentKey, List<String> soluces) {
        
        if (index == code.length()) {
            soluces.add(soluce);
            return;
        }
        
        int fromKey = getDirKey(currentKey);
        int toKey = getDirKey(code.charAt(index));
        
        String[] paths = DIRS_TO_MOVES_ON_DIRECTIONNAL_KEYPAD[fromKey][toKey];
        
        if (paths.length == 0) throw new IllegalStateException();
        
        for (int i = 0; i < paths.length; i++) {
            recurseDirPad(code, index + 1, soluce + paths[i], code.charAt(index), soluces);
        }
        
    }
    
    int getDirKey(char key) {
        return CHAR_TO_DIRS[key];
    }
    
	long resolve2(List<String> lines, int nbRobots) {
		long[][][] transitions = new long[5][5][25];
		
        for (int from = 0; from < 5; from++) {
            for (int to = 0; to < 5; to++) {
            	transitions[from][to][0] = NB_DIRS_ON_DIRECTIONNAL_KEYPAD[from][to];
            }
        }

        for (int n = 1; n < 25; n++) {
	        for (int from = 0; from < 5; from++) {
	            for (int to = 0; to < 5; to++) {
	            	
	            	long min = Long.MAX_VALUE;
	            	String[] paths = DIRS_TO_MOVES_ON_DIRECTIONNAL_KEYPAD[from][to];
	            	
	            	for (String path : paths) {
	            		char current = 'A';
	            		long sum = 0;
	            		for (int i = 0; i < path.length(); i++) {
	            			int from2 = getDirKey(current);
	            			int to2 = getDirKey(path.charAt(i));
	            			sum += transitions[from2][to2][n - 1];
	            			current = path.charAt(i);
	            		}
	            		min = Math.min(min, sum);
	            	}
	            	
	            	transitions[from][to][n] = min;
	            }
	        }
        }
		
        List<String> results = new ArrayList<>();
        long result = 0;
        
        for (String line : lines) {
    	    String code = line.trim();
	
	        List<String> soluces = new ArrayList<>();
	        recurseNumPad(code, 0, "", 'A', soluces);
	        
	        System.out.println("soluces for: " + code);
	        soluces.forEach(System.out::println);
	        
	        long min = Long.MAX_VALUE;
	        
	        for (String soluce : soluces) {
			    char currentKey = 'A';
			    long sum = 0;
			    for (int i = 0; i < soluce.length(); i++) {
			        int fromKey = getDirKey(currentKey);
			        int toKey = getDirKey(soluce.charAt(i));
			        sum += transitions[fromKey][toKey][nbRobots - 1];
			        currentKey = soluce.charAt(i);
			    }
			    System.out.println(soluce + " " + sum);
			    min = Math.min(min, sum);
	        }
	        
	        long score = Integer.parseInt(code.substring(0, 3)) * min;
	        
    	    System.out.println("score for code " + code + " = " + score);
    	    result += score;
    	    
    	    results.add(code + " * " + min + "=" + score);
        }
        
        results.forEach(System.out::println);
	    System.out.println("result: " + result);
	    return result;
        
	}
	
    public static void main(String[] args) {
        try {
            new Day21().run();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
	
	public void run() throws IOException, URISyntaxException {
		List<String> linesSample = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a2024/input21-sample.txt").toURI()), Charset.defaultCharset());

		List<String> linesMartin = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a2024/input21_martin.txt").toURI()), Charset.defaultCharset());
		
        List<String> lines = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader().getResource("a2024/input21.txt").toURI()), Charset.defaultCharset());
        
		if (resolve1(linesSample) != 126384) throw new IllegalStateException("A");
        
		if (resolve1(linesMartin) != 156714) throw new IllegalStateException("A");
        
        if (resolve1(lines) != 94426) throw new IllegalStateException("B");
        
		if (resolve2(linesSample, 2) != 126384) throw new IllegalStateException("A");
        
		if (resolve2(linesMartin, 2) != 156714) throw new IllegalStateException("A");
        
        if (resolve2(lines, 2) != 94426) throw new IllegalStateException("C");
        
        if (resolve2(lines, 25) != 118392478819140L) throw new IllegalStateException("C");
      
	}
	
}
