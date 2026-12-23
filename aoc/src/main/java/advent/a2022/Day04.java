package advent.a2022;

import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Day04 {

    public static void main(String[] args) throws IOException {
        List<String> lines = Files.readAllLines(new File("E:/temp/advent/input4.txt").toPath());
        
        int sum = 0;
        int sum2 = 0;
        
        for (String line : lines) {
            int[] values = parseIntegers(line);

            boolean contient = (values[0] >= values[2] && values[1] <= values[3])
                    || (values[2] >= values[0] && values[3] <= values[1]); 

            boolean overlap = (values[1] >= values[2] && values[0] <= values[2])
                    || (values[3] >= values[0] && values[2] <= values[0]); 
            
            if (contient) sum++;
            if (overlap) sum2++;
            System.err.println("line: "+line+" "+Arrays.toString(values)+", contient: "+contient+", overlap: "+overlap);
            
        }
        
        System.out.println("sum: "+sum);
        System.out.println("sum2: "+sum2);
        
    }
    
    static int[] parseIntegers(String s) {
        Pattern p = Pattern.compile("(\\d+)-(\\d+).(\\d+)-(\\d+)");
        Matcher m = p.matcher(s);

        if (m.matches()) {
            int[] ret = new int[4];
            for (int i = 0; i < 4; i++) {
                ret[i] = Integer.parseInt(m.group(i+1));
            }
            return ret;
        }
        return new int[0];
    }

}
