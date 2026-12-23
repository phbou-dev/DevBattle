package advent.a2022;

import java.io.*;
import java.nio.file.*;
import java.util.*;

public class Day01A {

    public static void main(String[] args) throws IOException {
        List<String> lines = Files.readAllLines(new File("E:/temp/advent/input1a.txt").toPath());
        
        int sum = 0;
        int max = Integer.MIN_VALUE;
        int nb = 0;
        
        List<Integer> elfes = new ArrayList<>();
        
        for (String line : lines) {
            if (line.length() == 0) {
                System.out.println("sum: "+ sum);
                if (sum > max) {
                    max = sum;
                    System.out.println("max: "+ max);
                }
                elfes.add(sum);
                sum = 0;
            } else {
                sum += Integer.parseInt(line);
            }
            nb++;
        }
        
        System.out.println("max: "+max+", nb: "+nb);

        Collections.sort(elfes);
        Collections.reverse(elfes);
        
        System.out.println("3 meilleurs: "+elfes.get(0)+", "+elfes.get(1)+", "+elfes.get(2));
        System.out.println("total: "+(elfes.get(0)+elfes.get(1)+elfes.get(2)));
        
    }

}
