package advent.a2023;

import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.List;

import commons.Logger;
import commons.graphes.WeightedGraph;

public class Day17 {
    Logger LOGGER = new Logger();
    
    public static void main(String[] args) {
        try {
            new Day17().run();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    
    public void run() throws IOException, URISyntaxException {
        
        List<String> demo1 = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader()
                        .getResource("a2023/input17a.txt").toURI()), Charset.defaultCharset());

        List<String> jdd = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader()
                        .getResource("a2023/input17f.txt").toURI()), Charset.defaultCharset());

        List<String> demo2 = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader()
                        .getResource("a2023/input17b.txt").toURI()), Charset.defaultCharset());
      
        if (102 != exo1(demo1)) throw new IllegalStateException("demo exo1");
        if (936 != exo1(jdd)) throw new IllegalStateException("jdd exo1");
        
        if (94 != exo2(demo1)) throw new IllegalStateException("demo1 exo2");
        if (71 != exo2(demo2)) throw new IllegalStateException("demo2 exo2");
        if (1157 != exo2(jdd)) throw new IllegalStateException("jdd exo2");
        

    }
    
    int exo1(List<String> lines) {
                
        for (int i = 0; i < lines.size(); i++) {
            System.out.println("line: " + lines.get(i));
        }
        
        int H = lines.size();
        int W = lines.get(0).trim().length();
        int N = H * W;
        LOGGER.info("H", H, "W", W, "nbCells", N);
        
        // Transfo lines en tableau d'entier
        
        int cells[][] = new int[H][W];
        
        for (int y = 0; y < H; y++) {
            char[] line = lines.get(y).toCharArray();
            for (int x = 0; x < W; x++) {
                cells[y][x] = line[x] - '0';
            }
        }
        
        WeightedGraph graphe = new WeightedGraph(N * 2);
        
        for (int y = 0; y < H; y++) {
            for (int x = 0; x < W; x++) {
                LOGGER.trace("--- x", x, "y", y);

                int c = y * W + x;
                
                // Les noeuds c ont des arcs verticaux et les noeuds c+N ont des arcs horizontaux
                
                // arcs vers le haut
                
                int from = c;
                if (x == 0 && y == 0) from = 0; // cas particulier du départ
                int dest = c + N;
                int cumul = 0;
                
                for (int i = 1; i < 4; i++) {
                    if (y - i < 0) break; 
                    cumul += cells[y - i][x];
                    dest -= W;
                    LOGGER.trace(" > ajoutArc haut :", from, dest, cumul);
                    graphe.addEdge(from, dest, cumul);
                }
                
                // arcs vers le bas

                dest = c + N;
                cumul = 0;

                for (int i = 1; i < 4; i++) {
                    if (y + i == H) break; 
                    cumul += cells[y + i][x];
                    dest += W;
                    if (x == W - 1 && y + i == H - 1) dest = N - 1; // cas particulier de la fin
                    LOGGER.trace(" > ajoutArc bas :", from, dest, cumul);
                    graphe.addEdge(from, dest, cumul);
                }
                
                // arcs vers la gauche
                
                from = c + N;
                if (x == 0 && y == 0) from = 0; // cas particulier du départ
                dest = c;
                cumul = 0;
                
                for (int i = 1; i < 4; i++) {
                    if (x - i < 0) break; 
                    cumul += cells[y][x - i];
                    dest--;
                    LOGGER.trace(" > ajoutArc gauche :", from, dest, cumul);
                    graphe.addEdge(from, dest, cumul);
                }
                
                // arcs vers la droite
                
                dest = c;
                cumul = 0;
                
                for (int i = 1; i < 4; i++) {
                    if (x + i == W) break; 
                    cumul += cells[y][x + i];
                    dest++;
                    if (x + i == W - 1 && y == H - 1) dest = N - 1; // cas particulier de la fin
                    LOGGER.trace(" > ajoutArc droite :", from, dest, cumul);
                    graphe.addEdge(from, dest, cumul);
                }

            }
        }        
        
        LOGGER.info("----- dijkstra");
        
        int res = graphe.dijkstra(0, N - 1);
        LOGGER.info("res:", res);
        return res;
    }

    int exo2(List<String> lines) {
        
        for (int i = 0; i < lines.size(); i++) {
            System.out.println("line: " + lines.get(i));
        }
        
        int H = lines.size();
        int W = lines.get(0).trim().length();
        int N = H * W;
        LOGGER.info("H", H, "W", W, "nbCells", N);
        
        // Transfo lines en tableau d'entier
        
        int cells[][] = new int[H][W];
        
        for (int y = 0; y < H; y++) {
            char[] line = lines.get(y).toCharArray();
            for (int x = 0; x < W; x++) {
                cells[y][x] = line[x] - '0';
            }
        }
        
        WeightedGraph graphe = new WeightedGraph(N * 2);
        
        for (int y = 0; y < H; y++) {
            for (int x = 0; x < W; x++) {
                LOGGER.trace("--- x", x, "y", y);

                int c = y * W + x;
                
                // Les noeuds c ont des arcs verticaux et les noeuds c+N ont des arcs horizontaux
                
                // arcs vers le haut
                
                int from = c;
                if (x == 0 && y == 0) from = 0; // cas particulier du départ
                int dest = c + N;
                int cumul = 0;
                
                for (int i = 1; i < 11; i++) {
                    if (y - i < 0) break; 
                    cumul += cells[y - i][x];
                    dest -= W;
                    if (i < 4) continue;
                    LOGGER.trace(" > ajoutArc haut :", from, dest, cumul);
                    graphe.addEdge(from, dest, cumul);
                }
                
                // arcs vers le bas

                dest = c + N;
                cumul = 0;

                for (int i = 1; i < 11; i++) {
                    if (y + i == H) break; 
                    cumul += cells[y + i][x];
                    dest += W;
                    if (x == W - 1 && y + i == H - 1) dest = N - 1; // cas particulier de la fin
                    if (i < 4) continue;
                    LOGGER.trace(" > ajoutArc bas :", from, dest, cumul);
                    graphe.addEdge(from, dest, cumul);
                }
                
                // arcs vers la gauche
                
                from = c + N;
                if (x == 0 && y == 0) from = 0; // cas particulier du départ
                dest = c;
                cumul = 0;
                
                for (int i = 1; i < 11; i++) {
                    if (x - i < 0) break; 
                    cumul += cells[y][x - i];
                    dest--;
                    if (i < 4) continue;
                    LOGGER.trace(" > ajoutArc gauche :", from, dest, cumul);
                    graphe.addEdge(from, dest, cumul);
                }
                
                // arcs vers la droite
                
                dest = c;
                cumul = 0;
                
                for (int i = 1; i < 11; i++) {
                    if (x + i == W) break; 
                    cumul += cells[y][x + i];
                    dest++;
                    if (x + i == W - 1 && y == H - 1) dest = N - 1; // cas particulier de la fin
                    if (i < 4) continue;
                    LOGGER.trace(" > ajoutArc droite :", from, dest, cumul);
                    graphe.addEdge(from, dest, cumul);
                }

            }
        }        
        
        LOGGER.info("----- dijkstra");
        
        int res = graphe.dijkstra(0, N - 1);
        LOGGER.info("res:", res);
        return res;
    }

}
