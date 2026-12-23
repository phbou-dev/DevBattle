package advent.a2022;

import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Day05 {

    public static void main(String[] args) throws IOException {
        List<String> lines = Files.readAllLines(new File("C:/temp/aoc2022/input5.txt").toPath());

        LinkedList<String>[] pile = new LinkedList[9];
        for (int j = 0; j < 9; j++) {
            pile[j] = new LinkedList<String>();
        }

        for (int i = 0; i < 8; i++) {

            // [W] [J] [L] [J] [S] [P] [F] [S] [L]
            // 01234567890
            for (int j = 0; j < 9; j++) {
                String caisse = lines.get(i).substring(j * 4 + 1, j * 4 + 2);
                if (!caisse.equals(" ")) {
                    pile[j].add(caisse);
                }
            }
        }
        printSituation(pile);

        for (int i = 10; i < lines.size(); i++) {
            String line = lines.get(i);
            int[] values = parseIntegers(line);

            LinkedList<String> temp = new LinkedList<>();

            for (int j = 0; j < values[0]; j++) {
                String caisse = pile[values[1] - 1].pop();
/*
                temp.push(caisse);
            }

            for (int j = 0; j < values[0]; j++) {
                String caisse = temp.pop();
        */
                pile[values[2] - 1].push(caisse);
            }

            System.err.println("----- line: " + line);
            printSituation(pile);

        }

        for (int j = 0; j < 9; j++) {
            System.err.print(pile[j].peek());
        }
        System.err.println();

    }

    private static void printSituation(LinkedList<String>[] pile) {
        for (int j = 0; j < 9; j++) {
            System.err.println("pile[" + (j + 1) + "] = " + Arrays.toString(pile[j].toArray()));
        }
    }

    static int[] parseIntegers(String s) {
        Pattern p = Pattern.compile("move (\\d+) from (\\d) to (\\d)");
        Matcher m = p.matcher(s);

        if (m.matches()) {
            int[] ret = new int[3];
            for (int i = 0; i < 3; i++) {
                ret[i] = Integer.parseInt(m.group(i + 1));
            }
            return ret;
        }
        return new int[0];
    }

}