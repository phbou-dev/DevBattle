package advent.a2022;

/*
 * 
 * #BFSArray2D avec des altitudes par cases
 */
import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.LinkedList;
import java.util.List;

public class Day12a {

	public static void main(String[] args) {
		try {
			new Day12a().run();
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	public void run() throws IOException, URISyntaxException {
		List<String> lines = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a2022/input12f.txt").toURI()), Charset.defaultCharset());
	
		char[][] carte = new char[lines.size()][]; 
		Coords start = null;
		Coords exit = null;
		System.out.println("lines: " + lines.size());
		
		for (int y = 0; y < lines.size(); y++) {
			String line = lines.get(y);
			System.out.println("line: " + line);
			carte[y] = lines.get(y).toCharArray();
			
			int posS = line.indexOf("S");
			if (posS > -1) {
				start = new Coords(posS, y);
				carte[y][posS] = 'a';
			}
			
			int posE = line.indexOf("E");
			if (posE > -1) {
				exit = new Coords(posE, y);
				carte[y][posE] = 'z';
			}
		}
		System.out.println("start: " + start);
		System.out.println("exit: " + exit);
		System.out.println("len: " + bfs(carte, exit, start, false));
	}

    public int bfs(char[][] carte, Coords depart, Coords cible, boolean diagonales) { 
        
        // Choisir le mode de déplacement
        
        int[][] vector = diagonales ?
                new int[][] { {-1, -1}, {0, -1}, {1, -1},
                              {-1,  0},          {1,  0},
                              {-1,  1}, {0,  1}, {1,  1} }:
                new int[][] {{0, -1}, {-1, 0}, {1, 0}, {0, 1}};
        
        // Choisir la taille du tableau
        
        int xMax = carte[0].length;
        int yMax = carte.length;
    
        boolean[][] visited = new boolean[yMax][xMax];
        LinkedList<Coords> pile = new LinkedList<>();
        depart.dist = 0;
        pile.add(depart);
        visited[depart.y][depart.x] = true;
        int dist = -1;
        
        while (!pile.isEmpty()) {
            
        	//printCarte(carte, visited);
        	
            Coords cell = pile.poll();
            if (carte[cell.y][cell.x] == 'a') {
                return cell.dist;
            }
            
            for (int i = 0; i < vector.length; i++) {
                int x1 = cell.x + vector[i][0];
                int y1 = cell.y + vector[i][1];
                
                if (x1 >= 0 && x1 < xMax && y1 >= 0 && y1 < yMax) {
                    if (!visited[y1][x1] && carte[y1][x1] >= carte[cell.y][cell.x]-1) {
                        pile.add(new Coords(x1, y1, cell.dist + 1));
                        visited[y1][x1] = true;
                    }
                }
            }
        }
        
        return -1;
        
    }
    
    void printCarte(char[][] carte, boolean[][] visited) {
        int xMax = carte[0].length;
        int yMax = carte.length;
        
        System.out.println("carte:");
        
        for (int y = 0; y < yMax; y++) {
        	String line = "";
        	for (int x = 0; x < xMax; x++) {
        		if (visited[y][x]) line += ("" + carte[y][x]).toUpperCase();
        		else line += "" + carte[y][x];
        	}
        	System.out.println(line);
        }

    }
    
    public class Coords {
        int x;
        int y;
        int dist;

        Coords(int x, int y) {this.x = x; this.y = y;}
        Coords(int x, int y, int dist) {this.x = x; this.y = y; this.dist = dist;}

        @Override
        public boolean equals(Object o) {
            if (o instanceof Coords) {
                Coords c = (Coords) o;
                return c.x == x && c.y == y;
            } else {
                return false;
            }
        }
        public String toString() {return "[" + x + ", " + y + ", " + dist + "]";}
    }
}
