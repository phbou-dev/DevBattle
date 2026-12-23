package advent.a2022;

import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.*;
import java.util.*;

public class Template {

	public static void main(String[] args) {
		try {
			new Template().run();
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

	}
	
	
}
