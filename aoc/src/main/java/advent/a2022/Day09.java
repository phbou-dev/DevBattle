package advent.a2022;

import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.*;
import java.util.*;

public class Day09 {

	public static void main(String[] args) {
		try {
			new Day09().run();
		} catch (Exception e) {
			e.printStackTrace();
		}
	}
	
	public void run() throws IOException, URISyntaxException {
		List<String> lines = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a2022/input09a.txt").toURI()), Charset.defaultCharset());
		
		char[] dir = new char[lines.size()];
		int[] steps = new int[lines.size()];
		
		for (int i = 0; i < lines.size(); i++) {
			System.out.println("line: " + lines.get(i));
			String[] splits = lines.get(i).split(" ");
			dir[i] = splits[0].charAt(0);
			steps[i] = Integer.parseInt(splits[1]);
		}
		
		int x = 0, y = 0, maxX = 0, minX = 0, minY = 0, maxY = 0;
		
		for (int i = 0; i < lines.size(); i++) {
			if (dir[i] == 'U') y -= steps[i];
			if (dir[i] == 'D') y += steps[i];
			if (dir[i] == 'R') x += steps[i];
			if (dir[i] == 'L') x -= steps[i];
			
			System.out.println("x: " + x + ", y:" + y);
			
			minX = Math.min(minX, x);
			maxX = Math.max(maxX, x);
			minY = Math.min(minY, y);
			maxY = Math.max(maxY, y);
			
			System.out.println(" > x: [" + minX + "," + maxX + "], y: [" + minY + "," + maxY + "]");
		}

	}
	
	
}
