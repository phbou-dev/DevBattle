package advent.a2022;

import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.*;
import java.util.*;

public class Day08a {

	public static void main(String[] args) {
		try {
			new Day08a().run();
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	public void run() throws IOException, URISyntaxException {
		List<String> lines = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a2022/input08a.txt").toURI()), Charset.defaultCharset());
		
		for (int i = 0; i < lines.size(); i++) {
			System.out.println("line: " + lines.get(i));
		}
		
		int WIDTH = lines.get(0).length();
		int HEIGHT = lines.size();
		
		int[][] treeSize = new int[HEIGHT][WIDTH];
		
		for (int y = 0; y < HEIGHT; y++) {
			String line = lines.get(y);
			for (int x = 0; x < WIDTH; x++) {
				treeSize[y][x] = line.charAt(x) - '0';
			}
		}
		
		a(WIDTH, HEIGHT, treeSize);
		b(WIDTH, HEIGHT, treeSize);

	}

	private void a(int WIDTH, int HEIGHT, int[][] treeSize) {
	
		boolean[][] visible = new boolean[HEIGHT][WIDTH];
		
		// From left to right
		
		for (int y = 0; y < HEIGHT; y++) {
			visible[y][0] = true;
			int size = treeSize[y][0];
			for (int x = 1; x < WIDTH; x++) {
				if (treeSize[y][x] > size) {
					visible[y][x] = true;
					size = treeSize[y][x];
				}
			}
		}
		
		// From right to left
		
		for (int y = 0; y < HEIGHT; y++) {
			visible[y][WIDTH - 1] = true;
			int size = treeSize[y][WIDTH - 1];
			for (int x = WIDTH - 2; x >= 0; x--) {
				if (treeSize[y][x] > size) {
					visible[y][x] = true;
					size = treeSize[y][x];
				}
			}
		}
		
		// From top to bottom
		
		for (int x = 0; x < WIDTH; x++) {
			visible[0][x] = true;
			int size = treeSize[0][x];
			for (int y = 1; y < HEIGHT; y++) {
				if (treeSize[y][x] > size) {
					visible[y][x] = true;
					size = treeSize[y][x];
				}
			}
		}
		
		// From bottom to top
		
		for (int x = 0; x < WIDTH; x++) {
			visible[HEIGHT - 1][x] = true;
			int size = treeSize[HEIGHT - 1][x];
			for (int y = WIDTH - 2; y >= 0; y--) {
				if (treeSize[y][x] > size) {
					visible[y][x] = true;
					size = treeSize[y][x];
				}
			}
		}
		
		// Count the visible trees
		
		int ctr = 0;
		for (int y = 0; y < HEIGHT; y++) {
			for (int x = 0; x < WIDTH; x++) {
				if (visible[y][x]) ctr++;
			}
		}
		
		System.out.println("ctr: " + ctr);
	}
	

	private void b(int WIDTH, int HEIGHT, int[][] treeSize) {
	
		int maxScore = 0;
		
		for (int y = 1; y < HEIGHT - 1; y++) {
			for (int x = 1; x < WIDTH - 1; x++) {
				
				int size = treeSize[y][x];
				
				int right = 1;
				if (x < WIDTH - 1) for (int a = 1; x + a < WIDTH; a++) {
					right = a;
					if (treeSize[y][x+a] >= size) {
						break;
					}
				}

				int left = 1;
				if (x > 0) for (int b = 1; x - b >= 0; b++) {
					left = b;
					if (treeSize[y][x-b] >= size) {
						break;
					}
				}

				int bot = 1;
				if (y < HEIGHT - 1) for (int c = 1; y + c < HEIGHT; c++) {
					bot = c;
					if (treeSize[y+c][x] >= size) {
						break;
					}
				}

				int top = 1;
				if (y > 0) for (int d = 1; y - d >= 0; d++) {
					top = d;
					if (treeSize[y-d][x] >= size) {
						break;
					}
				}
				
				int score = right * left * top * bot;
				//System.out.println("x: " + x + ", y:" + y + ", right:" + right + ", left:" + left + ", bot:" + bot + ", top:" + top + " = " + score);
				
				maxScore = Math.max(maxScore, score);
				
			}
		}
		
		System.out.println("maxScore (314820): " + maxScore);
		
	}
}
