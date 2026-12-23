package advent.a2023;

import java.math.BigInteger;
import java.nio.charset.Charset;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/**
 * Principe pour l'exo 1 : on utilise l'algèbre linéaire.
 * On calcule le point d'intersection des grêlons. 
 * 
 * Pour l'exo 2 :
 * - Il faut trouver les coordonnées de départ de la pierre et sa vélocité. Ce qui fait 6 inconnues.
 *   Il va donc falloir faire des simplifications.
 * 
 * - En premier, on va simplifier le problème en considérant que la pierre est immobile.
 * - Au lieu d'avoir une pierre avec une vélocité V, on va considérer une pierre immobile
 *   et des grélons auxquels on va enlever la vélocité V et chercher à savoir si les grêlons vont
 *   se percuter entre eux (c'est à dire sur la pierre immobile).
 *  
 * - On va alors devoir tester toutes les vélocités possibles à 3 dimmensions pour trouver 
 *   la vélocité V qui va faire que tous les grêlons se percutent entre eux. Heureusement on peut
 *   limitter les vélocités entre -300 et 300.
 * 
 * - On fait ensuite une deuxième simplification en faisant 3 calculs d'interception à 2 dimensions
 *   plutot que de faire un calcul à 3 dimensions.
 *   Mais on va simplifier encore.
 *   On vérifie sur 2 dimensions si tous les grêlons se percutent entre eux.
 *   Si c'est le cas uniquement, on testera la solution sur la troisième dimmension.
 * 
 * - On peut aussi simplifier le problème en prenant les "n" premiers grêlons plutot que tous.
 *   (je prend les 10 premiers)
 * 
 * - Le résultat est immédiat.
 *   
 * - Attention aux calculs car avec des longs j'avais des dépassements de capacité et avec les
 *   doubles, j'avais des erreurs d'arrondi. J'ai donc du prendre des BigInteger. 
 *  
 */

public class Day24 {

    public static void main(String[] args) {
        try {
            new Day24().run();
        } catch (Exception e) {
            e.printStackTrace(System.out);
        }
    }
    
    public void run() throws Exception {

        List<String> demo1 = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader()
                        .getResource("a2023/input24a.txt").toURI()), Charset.defaultCharset());

        List<String> jdd = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader()
                        .getResource("a2023/input24f.txt").toURI()), Charset.defaultCharset());
        
        //Pour le jdd2 le résultat doit être :
        // x= 116689373784735, y= 348350724549432, z= 251559839225936 @  330 -94 303 = 
        
        List<String> jdd2 = Files.readAllLines(
                Paths.get(this.getClass().getClassLoader()
                        .getResource("a2023/input24b.txt").toURI()), Charset.defaultCharset());
        
        if (2 != resolve1(demo1, 7, 27)) throw new Exception("Exemple exo1");

        if (15107 != resolve1(jdd, 200_000_000_000_000L, 400_000_000_000_000L)) throw new Exception("jdd exo1");
        
        if (47 != resolve2(demo1, 25)) throw new Exception("Exemple exo2");

        //if (716599937560103L != resolve2(jdd2, 300)) throw new Exception("jdd2 exo2");
        
        //intersection found: Intersection [x=422644646660238, y=244357651988392, z=189640099899118]
        // vx: -260, vy: 34, vz: 181
        
        if (856642398547748L != resolve2(jdd, 300)) throw new Exception("jdd exo2");

    }
    
    record Hailstone (long[] coords, long[] v) {

        @Override
        public String toString() {
            return "Hailstone [coords=" + Arrays.toString(coords) + ", v=" + Arrays.toString(v) + "]";
        }
        
    }
    
    record Coords (long x, long y) {

        @Override
        public boolean equals(Object obj) {
            Coords other = (Coords) obj;
            return x == other.x && y == other.y;
        }
        
    }
    
    /**
     * Parse the input
     */

    List<Hailstone> parseInput(List<String> lines) {

        List<Hailstone> hailstones = new ArrayList<>();
        
        for (int i = 0; i < lines.size(); i++) {
            String[] parts = lines.get(i).split("@");
            System.out.println(Arrays.toString(parts));
            long[] coords = Arrays.stream(parts[0].split(",")).map(String::trim).mapToLong(Long::parseLong).toArray();
            long[] v = Arrays.stream(parts[1].split(",")).map(String::trim).mapToLong(Long::parseLong).toArray();

            hailstones.add(new Hailstone(coords, v));
        }
        return hailstones;
    }
    
    /**
     * Calcul de l'intersection à 2 dimensions.
     * Il y en a forcément une sauf si les droites sont paralelles.
     * 
     * On reçoit des équations paramétriques à 2 dimensions : coordonnées c*a, c*b et vecteur directeur v*a, v*b
     * 
     * Retourne les coordonées à 2 dimensions de l'intersection ou null.
     */

    Coords checkIntersection(long c1a, long c1b, long v1a, long v1b, long c2a, long c2b, long v2a, long v2b) {
        //System.out.println("checkIntersectio v3: "+c1a+", "+c1b+", "+v1a+", "+v1b+", "+c2a+", "+c2b+", "+v2a+", "+v2b);
        
        // Passage à la forme ax + by = c

        // long a1 = v1b, b1 = -v1a, c1 = a1 * c1a + b1 * c1b;
        // long a2 = v2b, b2 = -v2a, c2 = a2 * c2a + b2 * c2b;
        
        BigInteger a1 = BigInteger.valueOf(v1b);
        BigInteger b1 = BigInteger.valueOf(-v1a);
        BigInteger c1 = a1.multiply(BigInteger.valueOf(c1a)).add(b1.multiply(BigInteger.valueOf(c1b)));

        BigInteger a2 = BigInteger.valueOf(v2b);
        BigInteger b2 = BigInteger.valueOf(-v2a);
        BigInteger c2 = a2.multiply(BigInteger.valueOf(c2a)).add(b2.multiply(BigInteger.valueOf(c2b)));

        //System.out.println("v2    > a1 " + a1 + " b1 " + b1 + " c1 " + c1);
        //System.out.println("v2    > a2 " + a2 + " b2 " + b2 + " c2 " + c2);
        
        // Système :
        // a1x + b1y = c1
        // a2x + b2y = c2

        // a1b2x + b1b2y = b2c1 (muliplie par b2)
        // a2b1x + b2b1y = b1c2 (muliplie par b1)
        
        // On soustrait (1) de (2) :
        // a1b2x - a2b1x = b2c1 - b1c2
        // ==> x (a1b2 - a2b1) = b2c1 - b1c2
        // ==> x = (b2c1 - b1c2) / (a1b2 - a2b1)
        
        // Idem pour y qui donne
        // y = (a1c2 - a2c1) / (a1b2 - a2b1)
        
        // d = a1 * b2 - a2 * b1;
        
        BigInteger d = a1.multiply(b2).add(a2.multiply(b1).negate());
        
        //System.out.println("v3    > d" + d);
        
        if (d.equals(BigInteger.ZERO)) return null;
        
        // x = (b2 * c1 - b1 * c2) / d;
        // y = (a1 * c2 - a2 * c1) / d;
        
        BigInteger x = b2.multiply(c1).add(b1.multiply(c2).negate()).divide(d);
        BigInteger y = a1.multiply(c2).add(a2.multiply(c1).negate()).divide(d);
        
        double t_i = (x.longValue() - c1a) / (double) v1a;
        double t_j = (x.longValue() - c2a) / (double) v2a;
        //System.out.println("v2    > x " + x + " y " + y + " t_i " + t_i + " t_j " + t_j);
            
        if (t_i >= 0 && t_j >= 0) {
            return new Coords(x.longValue(), y.longValue());
        }

        return null;
            
    }    
    
    /**
     * Exercice 1
     */

    long resolve1(List<String> lines, long from, long to) {
        
        List<Hailstone> hailstones = parseInput(lines); 
        
        long ret = 0;
        for (int i = 0; i < hailstones.size() - 1; i++) {
            //System.out.println("> i", i, hailstones[i].coords, hailstones[i].v)
            for (int j = i + 1; j < hailstones.size(); j++) {
                //System.out.println("  > j", j, hailstones[j].coords, hailstones[j].v)
                
                Coords intersection = checkIntersection(
                    hailstones.get(i).coords[0], hailstones.get(i).coords[1],
                    hailstones.get(i).v[0], hailstones.get(i).v[1], 
                    hailstones.get(j).coords[0], hailstones.get(j).coords[1],
                    hailstones.get(j).v[0], hailstones.get(j).v[1]);
                    
                if (intersection != null) {
                    if (intersection.x >= from && intersection.x <= to && intersection.y >= from && intersection.y <= to) {
                        //System.out.println(" > ok")
                        ret++;
                    } else {
                        //System.out.println(" > KO")
                    }
                } else {
                    //System.out.println("    > parallel")
                }
            }
        }

        System.out.println("return " + ret);
        return ret;
    }
    
    /**
     * Exercice 2
     */

    long resolve2(List<String> lines, long MAX) {
        
        List<Hailstone> hailstones = parseInput(lines);
                
        for (long v1 = -MAX; v1 <= MAX; v1++) {
            System.out.println("v1: " + v1);
            for (long v2 = -MAX; v2 <= MAX; v2++) {
              
                Coords intersection1 = getCommonIntersection(hailstones, v1, v2, 0, 1);
                 
                if (intersection1 != null) {
                    //System.out.println("intersection 1 found: " + intersection1 + ", v2: " + v2);
                    
                    for (long v3 = -MAX; v3 <= MAX; v3++) {
                        Coords intersection2 = getCommonIntersection(hailstones, v1, v3, 0, 2);
                        if (intersection2 != null && intersection1.x == intersection2.x) {
                            System.out.println("intersection 1 found: " + intersection1 + ", v2: " + v2);
                            System.out.println(" > intersection 2 found: " + intersection1 + ", v3: " + v3);

                            Coords intersection3 = getCommonIntersection(hailstones, v2, v3, 1, 2);
                            if (intersection3 != null && intersection1.y == intersection3.x) {
                                System.out.println(" > intersection 3 found: " + intersection3);
                                
                                long sum = intersection1.x + intersection1.y + intersection2.y;
                                System.out.println("Return: " + sum);
                                return sum;
                                
                            }
                        }
                   }
                    
                }
                    
            }
        }
        
        return -1;
                 
    }
    
    /**
     * Recherche s'il existe une intersection commune à tous les grêlons avec ces vélocités.
     * 
     * Attention on simplifie le problème en travaillant à 2 dimensions 
     */
    
    Coords getCommonIntersection(List<Hailstone> hailstones, long v1, long v2, int index1, int index2) {
        Coords commonIntersection = null;
    
        int maxHailstones = Math.min(hailstones.size(), 10);
        
        for (int i = 0; i < maxHailstones - 1; i++) {
            //System.out.println("> i"+" "+i+" "+hailstones.get(i));
            
            for (int j = i + 1; j < maxHailstones; j++) {
                //System.out.println("  > j"+" "+ j+" "+hailstones.get(j));
                
                //if (areParallel(hailstones.get(i), hailstones.get(j), vx, vy, vz)) continue;
                
                Coords thisIntersection = checkIntersection(
                    hailstones.get(i).coords[index1], hailstones.get(i).coords[index2],
                    hailstones.get(i).v[index1] - v1, hailstones.get(i).v[index2] - v2, 
                    hailstones.get(j).coords[index1], hailstones.get(j).coords[index2],
                    hailstones.get(j).v[index1] - v1, hailstones.get(j).v[index2] - v2);
 
                if (commonIntersection == null) {
                    commonIntersection = thisIntersection;
                    
                } else if (thisIntersection != null && !thisIntersection.equals(commonIntersection)) {
                   return null;
                }
            }
        }
        
        return commonIntersection;
    }
    
}
