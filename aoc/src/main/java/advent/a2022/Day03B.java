package advent.a2022;

import java.io.*;
import java.nio.file.*;
import java.util.*;

public class Day03B {

    public static void main(String[] args) throws IOException {
        List<String> lines = Files.readAllLines(new File("E:/temp/advent/input3.txt").toPath());
        
        int sum = 0;
        int[] pows = new int[] { 0b001, 0b010, 0b100}; 
        
        for (int i = 0; i < lines.size(); i += 3) {
            
            int[] presence = new int[200];

            for (int e = 0; e < 3; e++) {
                String line = lines.get(i+e);
                
                for (int j = 0; j < line.length(); j++) {
                    presence[line.charAt(j)] = presence[line.charAt(j)] | pows[e];
                }
            }

            int doublon = '?';
            for (int j = 0; j < 200; j++) {
                if (presence[j] == 0b111) {
                    doublon = j;
                    break;
                }
            }
                
            int prio = 0;
            if (doublon >= 'a' && doublon <= 'z') {
                prio = doublon - 'a' + 1; 
            } else {
                prio = doublon - 'A' + 27;
            }
            sum += prio;
            System.err.println("doublon: "+doublon+", prio: "+prio);
            
        }
        
        System.out.println("sum: "+sum);
        
    }

}
