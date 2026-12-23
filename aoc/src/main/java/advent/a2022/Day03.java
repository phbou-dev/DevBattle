package advent.a2022;

import java.io.*;
import java.nio.file.*;
import java.util.*;

public class Day03 {

    public static void main(String[] args) throws IOException {
        List<String> lines = Files.readAllLines(new File("E:/temp/advent/input3.txt").toPath());
        
        int[] presence = new int[200];
        
        int sum = 0;
        
        for (int i = 1; i <= lines.size(); i++) {
            String line = lines.get(i-1);
            int moite = line.length() / 2;
            byte[] car = line.getBytes();
            
            for (int j = 0; j < moite; j++) {
                presence[car[j]] = i;
            }
            
            char doublon = '?';
            for (int j = moite; j < line.length(); j++) {
                if (presence[car[j]] == i) {
                    doublon = line.charAt(j);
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
