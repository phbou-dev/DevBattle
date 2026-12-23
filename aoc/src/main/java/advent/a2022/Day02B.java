package advent.a2022;

import java.io.*;
import java.nio.file.*;
import java.util.*;

public class Day02B {

    public static void main(String[] args) throws IOException {
        List<String> lines = Files.readAllLines(new File("C:/temp/advent/input2.txt").toPath());

        int[][] gains = new int[][] {
                            /*  X/Perd   Y/Null   Z/Gain *
             /* A : Rock    */ {  3+0,     1+3,     2+6},
             /* B : Paper   */ {  1+0,     2+3,     3+6},
             /* C : Scissor */ {  2+0,     3+3,     1+6}};

        int score = 0;

        for (String line : lines) {
            int adv = line.charAt(0) - 'A';
            int me = line.charAt(2) - 'X';
            score += gains[adv][me];
        }

        System.out.println("score: "+score);

    }

}
