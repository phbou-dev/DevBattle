package advent.a2024;

import java.io.IOException;
import java.net.URISyntaxException;
import java.nio.charset.Charset;
import java.nio.file.*;
import java.util.*;

public class Day22 {

	public static void main(String[] args) {
		try {
			new Day22().run();
		} catch (Exception e) {
			e.printStackTrace();
		}
	}

	long resolve1(List<String> lines) {
	    int MASK = (1 << 24) - 1;
/*	    
	    System.out.println("test: " + (42 ^ 15));
	    System.out.println("test: " + (15 ^ 42));
	    System.out.println("test: " + (100000000 & MASK));
	    System.out.println("test: " + (100000000 % 16777216));
	    
	    int n = 123;
	    
	    for (int i = 0; i < 10; i++) {
	        n = ((n << 6) ^ n) & MASK;
	        n = ((n >> 5) ^ n) & MASK;
	        n = ((n << 11) ^ n) & MASK;
	        System.out.println("n: " + n);
	    }
*/
	    long result = 0;
	    for (String line : lines) {
	        int n = Integer.parseInt(line.trim());
	        
	        for (int i = 0; i < 2000; i++) {
	            n = ((n << 6) ^ n) & MASK;
	            n = ((n >> 5) ^ n) & MASK;
	            n = ((n << 11) ^ n) & MASK;
	        }
            System.out.println(line + ": " + n);
            result += n;
	    }
	    
	    System.out.println("result: " + result);
	    return result;
	}

    int resolve2(List<String> lines, int nbOcc, boolean debug) {
        System.out.println("-----------------------------------------");
        int MASK = (1 << 24) - 1;

        Map<String, Integer> allPricesSeq = new HashMap<>();
        int max = Integer.MIN_VALUE;
        
        for (int k = 0; k < lines.size(); k++) {
            String line = lines.get(k);
            int n = Integer.parseInt(line.trim());
            int[] secrets = new int[nbOcc + 1];
            int prev = n % 10;
            Map<String, Integer> pricesSeq = new HashMap<>();
            
            for (int i = 0; i < nbOcc; i++) {
                n = ((n << 6) ^ n) & MASK;
                n = ((n >> 5) ^ n) & MASK;
                n = ((n << 11) ^ n) & MASK;
                int price = n % 10;
                if (debug) System.out.println(line + ": " + n + "(price: " + price +")");
                
                int diff = price  - prev;
                if (debug) System.out.println(" > diff " + diff);
                secrets[i] = diff;
                if (i >= 3) {
                    String seq = "" + secrets[i - 3] 
                            + "," + secrets[i - 2]
                            + "," + secrets[i - 1]
                            + "," + diff;
                    //if (seq.equals("-2,1,-1,3")) System.out.println("$price: " + price);
                    if (debug) System.out.println("  > seq " + seq);
                    if (!pricesSeq.containsKey(seq)) {
                        pricesSeq.put(seq, price);
                    }
                }
                prev = price;
            }
            
            for (Map.Entry<String, Integer> e : pricesSeq.entrySet()) {
                Integer prevSum = allPricesSeq.get(e.getKey());
                if (prevSum == null) prevSum = 0;
                int newValue = prevSum + e.getValue();
                allPricesSeq.put(e.getKey(), newValue);
                if (newValue > max) {
                    max = newValue;
                    System.out.println("max: " + max + " > seq: " + e.getKey() + ", price: " + e.getValue());
                }
            }
            
        }
        
//        for (Map.Entry<String, Integer> e : allPricesSeq.entrySet()) {
//            System.out.println("> seq: " + e.getKey() + " = " + e.getValue());
//        }
        
        System.out.println("a: " + allPricesSeq.get("-2,1,-1,3"));
        System.out.println("size: " + lines.size());
        
        System.out.println("max: " + max);
        return max;
    }
    
	
	public void run() throws IOException, URISyntaxException {
		List<String> linesSample = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a2024/input22-sample.txt").toURI()), Charset.defaultCharset());
		
        List<String> lines = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader().getResource("a2024/input22.txt").toURI()), Charset.defaultCharset());
        
		if (resolve1(linesSample) != 37327623L) throw new IllegalStateException("B");
        
        if (resolve1(lines) != 20068964552L) throw new IllegalStateException("C");

        
        List<String> linesSample2 = new ArrayList<>();
        linesSample2.add("123");
        
        if (resolve2(linesSample2, 9, true) != 6) throw new IllegalStateException("D1");
        
        List<String> linesSample3 = new ArrayList<>();
        linesSample3.add("1");
        linesSample3.add("2");
        linesSample3.add("3");
        linesSample3.add("2024");
      
        if (resolve2(linesSample3, 2000, false) != 23) throw new IllegalStateException("D2");
        
        if (resolve2(lines, 2000, false) != 2246) throw new IllegalStateException("E");
       
	}
	
}
