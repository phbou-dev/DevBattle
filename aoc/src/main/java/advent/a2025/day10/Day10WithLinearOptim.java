package advent.a2025.day10;

import java.nio.charset.Charset;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.*;

import org.apache.commons.math3.optim.MaxIter;
import org.apache.commons.math3.optim.PointValuePair;
import org.apache.commons.math3.optim.linear.LinearConstraint;
import org.apache.commons.math3.optim.linear.LinearConstraintSet;
import org.apache.commons.math3.optim.linear.LinearObjectiveFunction;
import org.apache.commons.math3.optim.linear.NonNegativeConstraint;
import org.apache.commons.math3.optim.linear.Relationship;
import org.apache.commons.math3.optim.linear.SimplexSolver;
import org.apache.commons.math3.optim.nonlinear.scalar.GoalType;

/**
 * Je fais un DFS pour trouver la solution optimale.
 * Mais les combinaisons sont très nombreuses.
 * J'essaie donc d'utiliser un solveur d'équation linéaire pour avoir une estimation du nombre de pressions par bouton.
 * 
 * Soit l'optimisation linéaire me donne une liste d'entiers et je le prend tel quel avec vérification.
 * 
 * Soit elle me donne des valeurs décimales et je fais un DFS en testant les valeurs + ou - 4 autour de la valeur décimale.
 * Comme mon DFS n'est pas hyper-optimisé en coupant des branches, Ca met près de 10s à répondre.
 * Voir les TODO dans la fonction recurse pour améliorer le pruning.
 * 
 */

public class Day10WithLinearOptim {
	
	int nbSolutionsChecked;
	
    // Range autour de l'estimation pour le DFS
	static final int RANGE = 4; // Plus petite valeur pour mon JDD
	
	public static void main(String[] args) {
		
		try {
			new Day10WithLinearOptim().run();
		} catch (Exception e) {
			e.printStackTrace(System.out);
		}

	}
	
    long resolve2(List<String> lines, boolean debug, boolean trace) {
   	
    	long result = 0;
    	
    	int i = 1;
    	for (String line : lines) {
    		long start = System.nanoTime();
    		line = line.trim();
    	
	    	System.out.println("--- Line: (" + i + "): " + line);
			Problem problem = new Problem(line);
			System.out.println(">  " + problem);
			
			// On simplifie le problème car il peut y avoir des coups forcés qui s'enchainent 
			problem.simplify();
			System.out.println(">> " + problem);
			
			// Les cas simple : la simplification a résolu le problème.
			// Il vaut mieux sortir dès maintenant car le code qui suit va planter avec 0 ou 1 bouton.
			if (problem.buttons.isEmpty()) {
				System.out.println("No buttons left, result = " + problem.simplification);
				result += problem.simplification;
				i++;
				continue;
			}
			
			// Tri des boutons pour avoir les plus impactant en premier (c'est à dire les joltages qui
			// ont le moins de boutons qui agissent dessus puis, en second, sur le boutons qui agissent
			// sur le plus de joltages différents).
			problem.sortButtons();
			
			// Recherche des nb press par boutons avec l'optimisation linéaire
			int equationSolution = equationSolvers(problem);
			
			// Si l'optimisation linéaire donne une solution entière, on la prend telle quelle
			if (equationSolution > -1) {
				System.out.println("Equation solver found solution with " + equationSolution + " presses");
				result += equationSolution + problem.simplification;
				i++;
				continue;
			}
			
			// Sinon on fait un DFS en testant les valeurs autour de l'estimation
			
			BestSolution bestSolution = new BestSolution(problem);
			
			int[] joltages = new int[problem.joltages.size()];
			for (int m = 0; m < joltages.length; m++) joltages[m] = problem.joltages.get(m);
			int[] solution = new int[problem.buttons.size()];
			
			problem.calculateLastButtons();
			recurse(problem, bestSolution, joltages, solution, 0, 0, debug, trace);
			
			if (bestSolution.nb != Integer.MAX_VALUE) {
				int nbPress = bestSolution.nb + problem.simplification;
				if (debug) {
					System.out.println("Best solution found: " + bestSolution + " => total presses = " + nbPress);
					System.out.println("Solutions checked: " + nbSolutionsChecked);
				}
				result += nbPress;
				i++;
				continue;
			}

			i++;
			
			throw new IllegalStateException("No solution found with equations");
    	}
    	
    	System.out.println("Result: " + result);
    	return result;
    }
    
	void recurse(Problem problem, BestSolution bestSolution, int[] joltages, int[] solution,
			int nbPress, int depth, boolean debug, boolean trace) {
		
		String indent = "                                    ".substring(0, depth * 2);
		if (trace) {
			System.out.println(indent + "Recurse depth=" + depth + " nbPress=" + nbPress + " joltages=" + Arrays.toString(joltages));
		}
		
		if (depth == problem.buttons.size()) {
			nbSolutionsChecked++;
			if (nbSolutionsChecked != 0 && nbSolutionsChecked % 10_000_000 == 0) {
				System.out.println("  > Solutions checked: " + nbSolutionsChecked);
			}
			boolean allZeros = true;
			for (int m = 0; m < joltages.length; m++) if (joltages[m] != 0) allZeros = false;
			
			if (allZeros && nbPress < bestSolution.nb) {
				bestSolution.nb = nbPress;
				bestSolution.solution = solution.clone();
				System.out.println("*** New best solution : " + bestSolution);
			}
			return;
		}
		
		//----------------------------------
		// Add several press on a button
		//----------------------------------
		
		// Calculate max press for that button
		int nbMax = problem.estim[depth] + RANGE;
		int nbMin = Math.max(0, problem.estim[depth] - RANGE);
		
		// SIMPLIFICATION : si un bouton est le dernier à agir sur un joltage alors le coup
		// est forcé à la valeur du joltage (ce qui est la cas sur le dernier bouton).
		
		if (!problem.lastButtons.get(depth).isEmpty()) {
			nbMax = 0;
			nbMin = 999_999;
			
			for (int m : problem.lastButtons.get(depth)) {
				nbMax = Math.max(nbMax, joltages[m]);
				nbMin = Math.min(nbMin, joltages[m]);
			}
			//System.out.println(indent + "  #Button " + depth + " can be pressed between " + nbMin + " and " + nbMax);
			if (nbMin != nbMax) return;
			
		} else {
			
			// Ajustement de nbMax en fonction des joltages restants
			
			// TODO : Ne pas faire ce code dans le else mais le faire de toute façon pour au moins controler 
			// le nbMax calculé par l'algorithme du last button.
			
			for (int m = 0; m < joltages.length; m++) {
				if (problem.buttons.get(depth).get(m) == 0) continue;
				if (joltages[m] == 0) nbMax = 0;
				else nbMax = Math.min(nbMax, joltages[m]);
			}
			
		}
		
		// Appel récursif pour chaque possibilité
		
		if (trace) {
			System.out.println(indent + "  Button " + depth + " can be pressed between " + nbMin + " and " + nbMax);
		}
		
		// TODO : trier les p de façon à essayer d'abord les valeurs proches de l'estimation
		// puis de couper les branches rapidement avec un pruning plus efficace.
		for (int p = nbMax; p >= nbMin; p--) {
			if (depth == 0) System.out.println(indent + "  recurse button 0: " + p);
			
			// Pruning
			// TODO : faire un meilleure estimation du nbPress minimal restant.
			// Idées :
			// - le nb de press est à minima le max des joltages restants.
			// - certains joltages n'ont pas de boutons en commun, il faut donc les aditionner.
			
			if (nbPress + p >= bestSolution.nb) continue;
			
			int[] newJoltages = joltages.clone();
			for (int m = 0; m < joltages.length; m++) {
				if (problem.buttons.get(depth).get(m) != 0) newJoltages[m] -= p;
			}
			solution[depth] = p;
			recurse(problem, bestSolution, newJoltages, solution, nbPress + p, depth + 1, debug, trace);
		}

	}
	
    public void run() throws Exception {
		String year = "2025";
		String day = "10";
		
		List<String> linesTest = List.of("[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}");
		if (resolve2(linesTest, true, true) != 11) throw new IllegalStateException("Z");
		
		List<String> linesSampleA = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-inputa.txt").toURI()), Charset.defaultCharset());
		
		List<String> lines = Files.readAllLines(
			    Paths.get(this.getClass().getClassLoader().getResource("a" + year + "/" + day + "-input.txt").toURI()), Charset.defaultCharset());
         
         
        if (resolve2(linesSampleA, true, false) != 33) throw new IllegalStateException("A");
        
        if (resolve2(lines, true, false) != 22430L) throw new IllegalStateException("B");
        System.out.println("Done");
	}
    
	
	int equationSolvers(Problem problem) {

		double[] objectiveCoefficients = new double[problem.buttons.size()];
		Arrays.fill(objectiveCoefficients, 1D);

        LinearObjectiveFunction func = new LinearObjectiveFunction(objectiveCoefficients, 0);

        Collection <LinearConstraint> constraints = new ArrayList <LinearConstraint> ();
        
        // LGS constraints

		for (int m = 0; m < problem.joltages.size(); m++) {
			double[] coefs = new double[problem.buttons.size()];

			for (int b = 0; b < problem.buttons.size(); b++) {
				coefs[b] = problem.buttons.get(b).get(m);
			}
			constraints.add(new LinearConstraint(coefs, Relationship.EQ, problem.joltages.get(m)));
		}

        SimplexSolver solver = new SimplexSolver();
        PointValuePair solution = solver.optimize(
            new MaxIter(100),                       // stop after a hundred iterations
            func,                                   // given function
            new LinearConstraintSet(constraints),   // constraints
            GoalType.MINIMIZE,                      // we want to minimize
            new NonNegativeConstraint(true));       // x1, x2x, x3 >= 0

        System.out.println("getValue: " + solution.getValue());
        System.out.println("getPoint: " + Arrays.toString(solution.getPoint()));
        System.out.println("getFirst: " + Arrays.toString(solution.getFirst()));
        System.out.println("getKey: " + Arrays.toString(solution.getKey()));
        System.out.println("getSecond: " + solution.getSecond());
			
		// Reconstitution de la solution complète
		
		int[] buttons = new int[problem.buttons.size()];
		
		boolean allNatural = true;
		for (int b = 0; b < buttons.length; b++) {
			if (!isNaturalInteger(solution.getPoint()[b])) {
				allNatural = false;
			}
			buttons[b] = (int) Math.round(solution.getPoint()[b]);
		}
		problem.estim = buttons;
		System.out.println("  >> " + Arrays.toString(buttons));
		
		if (!allNatural) {
			System.out.println("  >>> Invalid: not all natural integers");
			return -1;
		}
		
		// Vérification de la solution
		
		boolean valid = true;
		for (int m = 0; m < problem.joltages.size(); m++) {
			int sumCheck = 0;
			for (int b = 0; b < problem.buttons.size(); b++) {
				sumCheck += buttons[b] * problem.buttons.get(b).get(m);
			}
			if (sumCheck != problem.joltages.get(m)) {
				valid = false;
				System.out.println("  >>> Invalid on joltage " + m + ": expected " + problem.joltages.get(m) + " but got " + sumCheck);
				break;
			}
		}

		if (!valid) return -1;
		
		int nbPress = (int) Math.round(solution.getValue());
		System.out.println("  >>> Nb press: " + nbPress);
		
		return nbPress;
	}

	private boolean isNaturalInteger(double entry) {
		double rounded = Math.rint(entry);
		if (Math.abs(entry - rounded) < 0.0001D && rounded >= 0D) return true;
		return false;
	}
	
	class BestSolution {
		int nb = Integer.MAX_VALUE;
		int[] solution;
		
		BestSolution(Problem problem) {
			solution = new int[problem.joltages.size()];
		}

		@Override
		public String toString() {
			return "BestSolution [nb=" + nb + ", solution=" + Arrays.toString(solution) + "]";
		}
		
	}

}
