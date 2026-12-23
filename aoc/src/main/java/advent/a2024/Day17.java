package advent.a2024;

/**
 * Chronospatial Computer
 * 
 * Exo 1:
 * Interpréteur de commande simple.
 * 
 * Exo 2:
 * En analysant le code, on s'apperçoit qu'il traite les bits de A, 3 par 3, en partant des bits de
 * poids faibles.
 * L'idée est donc de tester toutes les combinaisons des 3 bits de poids faible afin d'obtenir le
 * résultat correct en sortie. Ensuite, on garde ce résultat et on teste les 3 bits suivant, etc ...
 * 
 * Sauf que ça ne fonctionne pas. Il faut commencer par les bits de poids forts (je n'ai pas
 * d'explication).
 * 
 * On s'apperçoit aussi qu'il peut y avoir plusieurs combinaisons valables. Il faut donc tester
 * toute une arborescence de valeurs à l'aide d'une fonction récursive. 
 * 
 */
import java.io.IOException;
import java.net.URISyntaxException;
import java.util.*;

public class Day17 {

    public static void main(String[] args) {
        try {
            new Day17().run();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    static final String[] INSTR_CODE = "A = A >>,B = B ^,B = 111 &,jnz,B = B ^ C,out 111 &,B = A >> ,C = A >> "
            .split(",");
    static final boolean[] IS_COMBO = new boolean[] { true, false, true, false, false, true, false, false };
    static final int[] USE_OPERAND = new int[] { 1, 1, 1, 1, 0, 1, 1, 1 };

    long A;
    long B;
    long C;

    public String resolve1(String[] lines, boolean debug) {
        if (debug) System.out.println("------------------------------------------------------------");

        A = Long.parseLong(lines[0].trim().substring(12));
        B = Long.parseLong(lines[1].trim().substring(12));
        C = Long.parseLong(lines[2].trim().substring(12));
        String[] instrString = lines[4].substring(9).trim().split(",");
        int[] instr = new int[instrString.length];
        for (int i = 0; i < instrString.length; i++) {
            instr[i] = Integer.parseInt(instrString[i]);
        }

        if (debug) {
            System.out.println("---- i" + lines[4].substring(9));
            System.out.println("instr" + java.util.Arrays.toString(instr));
        }

        int ptr = 0;
        StringJoiner output = new StringJoiner(",");

        while (ptr < instr.length) {
            if (debug) {
                System.out.println("---- ptr " + ptr + ", A: " + A + " 8x" + Long.toOctalString(A) + ", B: " + B + " 8x"
                        + Long.toOctalString(B) + ", C: " + C + " 8x" + Long.toOctalString(C));
                System.out.println("instr: (" + instr[ptr] + ", " + instr[ptr + 1] + "), " + INSTR_CODE[instr[ptr]]
                        + (USE_OPERAND[instr[ptr]] == 1
                                ? (IS_COMBO[instr[ptr]] ? "Combo: " + getComboTitle(instr[ptr + 1])
                                        : "Literal: " + instr[ptr + 1])
                                : ""));
                System.out.println("");
            }

            switch (instr[ptr]) {
                case 0: // adv
                    A = A >> getCombo(instr[ptr + 1]);
                    break;
    
                case 1: // bxl
                    B = B ^ (long) instr[ptr + 1];
                    break;
    
                case 2: // bst
                    B = getCombo(instr[ptr + 1]) & (long) 0b111;
                    break;
    
                case 4: // bxc
                    B = B ^ C;
                    break;
    
                case 5: // out
                    output.add("" + (getCombo(instr[ptr + 1]) & 0b111));
                    if (debug) System.out.println(getCombo(instr[ptr + 1]) & 0b111);
                    break;
    
                case 6: // bdv
                    B = A >> getCombo(instr[ptr + 1]);
                    break;
    
                case 7: // cdv
                    C = A >> getCombo(instr[ptr + 1]);
                    break;
            }

            if (instr[ptr] == 3 && A != 0) {
                ptr = instr[ptr + 1];
            } else {
                ptr += 2;
            }
        }

        String result = output.toString();
        if (debug) System.out.println("result " + result);
        return result;
    }

    long getCombo(int n) {
        if (n == 4)
            return A;
        if (n == 5)
            return B;
        if (n == 6)
            return C;
        if (n == 7)
            throw new IllegalStateException("Invalid operand: " + n);
        return n;
    }

    String getComboTitle(int n) {
        if (n == 4)
            return "A";
        if (n == 5)
            return "B";
        if (n == 6)
            return "C";
        if (n == 7)
            throw new IllegalStateException("Invalid operand: " + n);
        return "value " + n;
    }
     
    long resolve2(String instrList) {

        String[] instrString = instrList.split(",");
        int[] instr = new int[instrString.length];
        for (int i = 0; i < instrString.length; i++) instr[i] = Integer.parseInt(instrString[i]);
       
        int N = instr.length;
        int[] soluce = new int[N];
 
        long result = resolve2Recurse(instrList, instr, N, 1, soluce);
        System.out.println("result: " + result);
        return result;
    }
    
    private long resolve2Recurse(String instrList, int[] instr, int N, int depth, int[] soluce) {
        
        String prefix = "                                                    ".substring(0, depth) + "! ";

        String[] lines = new String[5];
        lines[1] = "Register B: 0";
        lines[2] = "Register C: 0";
        lines[4] = "Program: " + instrList;

        StringJoiner toFindSj = new StringJoiner(",");
        for (int i = N - depth; i < N; i++) toFindSj.add("" + instr[i]);
        String toFind = toFindSj.toString();
        System.out.println(prefix + "---:- depth " + depth + ", toFind " + toFind);

        long result = Long.MAX_VALUE;
        
        for (int k = 0; k < 8; k++) {
            long A = 0;
            for (int j = 0; j < depth - 1; j++) {
                A = (A << 3) + soluce[j];
            }
            A = (A << 3) + k;

            System.out.println(prefix + "> k " + k + ", A " + A + ", octal: " + Long.toOctalString(A));
            lines[0] = "Register A: " + A;
            String outputs = resolve1(lines, false);
            System.out.println(prefix + " > outputs " + outputs);
            if (outputs.equals(toFind)) {
                soluce[depth - 1] = k;
                System.out.println(prefix + "  > *** GOOD. soluce: " + Arrays.toString(Arrays.copyOfRange(soluce, 0, depth)));

                long value;
                if (depth == N) {
                    value = A;
                } else {
                    value = resolve2Recurse(instrList, instr, N, depth + 1, soluce);
                }
                result = Math.min(value, result);
            }
        }

        System.out.println(prefix + "result " + result);
        return result;
    }

    public void run() throws IOException, URISyntaxException {
        {
            String input = """
                Register A: 10
                Register B: 0
                Register C: 0

                Program: 5,0,5,1,5,4""";
            String[] lines = input.split("\n");
            if (!resolve1(lines, true).equals("0,1,2")) throw new IllegalStateException("A0");
        }
        
        {
            String input = """
                Register A: 2024
                Register B: 0
                Register C: 0
                
                Program: 0,1,5,4,3,0""";
            String[] lines = input.split("\n");
            if (!resolve1(lines, true).equals("4,2,5,6,7,7,7,7,3,1,0")) throw new IllegalStateException("A1");
        }
        
        {
            String input = """
                Register A: 117440
                Register B: 0
                Register C: 0
                
                Program: 0,3,5,4,3,0""";
            String[] lines = input.split("\n");
            if (!resolve1(lines, true).equals("0,3,5,4,3,0")) throw new IllegalStateException("A1");
        }
        
        {
            String input = """
                Register A: 729
                Register B: 0
                Register C: 0
                
                Program: 0,1,5,4,3,0""";
            String[] lines = input.split("\n");
            if (!resolve1(lines, true).equals("4,6,3,5,6,3,5,2,1,0")) throw new IllegalStateException("A1");
        }
        
        {
            String input = """
                Register A: 25358015
                Register B: 0
                Register C: 0
                
                Program: 2,4,1,1,7,5,0,3,4,7,1,6,5,5,3,0""";
            String[] lines = input.split("\n");
            if (!resolve1(lines, true).equals("2,7,2,5,1,2,7,3,7")) throw new IllegalStateException("A1");
        }
        
        if (resolve2("2,4,1,1,7,5,0,3,4,7,1,6,5,5,3,0") != 247839002892474L) throw new IllegalStateException("D");
               
        System.out.println("done");
    }

}
