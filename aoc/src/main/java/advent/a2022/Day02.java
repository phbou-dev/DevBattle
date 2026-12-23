package advent.a2022;

import java.io.*;
import java.nio.file.*;
import java.util.*;

public class Day02 {

    public static void main(String[] args) throws IOException {
        List<String> lines = Files.readAllLines(new File("C:/temp/advent/input2.txt").toPath());

        int[][] gains = new int[][] {
                            /*  A/Rock  B/Paper  C/Scissors *
             /* X : Rock    */ {  1+3,    1+0,        1+6},
             /* Y : Paper   */ {  2+6,    2+3,        2+0},
             /* Z : Scissor */ {  3+0,    3+6,        3+3}};

        int score = 0;

        for (String line : lines) {
            int adv = line.charAt(0) - 'A';
            int me = line.charAt(2) - 'X';

            score += gains[me][adv];
        }

        System.out.println("score: "+score);

    }

}