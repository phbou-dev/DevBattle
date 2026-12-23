package advent.a2025.day10;

import java.nio.charset.Charset;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.*;

import org.apache.commons.math3.linear.*;

/**
 * Test résolveur d'équation d'Apache Java Math  
 */

public class TestEquations {

	public static void main(String[] args) {
	
		{
			System.out.println("Plus de boutons que de machines:");
			System.out.println("(3) (1,3) (2) (2,3) (0,2) (0,1)    {3,5,4,7}");

			RealMatrix coefficients =
				    new Array2DRowRealMatrix(new double[][] {
				    	{ 0, 0, 0, 0, 1, 1 },
				    	{ 0, 1, 0, 0, 0, 1 },
				    	{ 0, 0, 1, 1, 1, 0 },
				    	{ 1, 1, 0, 1, 0, 0 }
				    },
				    false);
			
			RealVector constants = new ArrayRealVector(new double[] { 3, 5, 4, 7}, false);

			System.out.println("Solution is : 1, 3, 0, 3, 0, 1, 2");
			
			solveEquation(coefficients, constants);
		}
		
		System.out.println("---------------------------------------------------------------");
		
		{
			System.out.println("Autant de boutons que de machines:");
			System.out.println("(0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4)          {7,5,12,7,2}");

			RealMatrix coefficients =
				    new Array2DRowRealMatrix(new double[][] {
				    	{ 1, 0, 1, 1, 0 },
				    	{ 0, 0, 0, 1, 1 },
				    	{ 1, 1, 0, 1, 1 },
				    	{ 1, 1, 0, 0, 1 },
				    	{ 1, 0, 1, 0, 1 }
				    },
				    false);
			
			RealVector constants = new ArrayRealVector(new double[] { 7, 5, 12, 7, 2}, false);

			System.out.println("Solution is : 2, 5, 0, 5, 0");
			
			solveEquation(coefficients, constants);
			
		}
		
		System.out.println("---------------------------------------------------------------");
		
		{
			System.out.println("Autant de boutons que de machines:");
			System.out.println("(0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4)          {7,5,12,7,2}");

			RealMatrix coefficients =
				    new Array2DRowRealMatrix(new double[][] {
				    	{ 1, 0, 1, 1, 0 },
				    	{ 0, 0, 0, 1, 1 },
				    	{ 1, 1, 0, 1, 1 },
				    	{ 1, 1, 0, 0, 1 },
				    	{ 1, 0, 1, 0, 1 }
				    },
				    false);
			
			RealVector constants = new ArrayRealVector(new double[] { 7, 5, 12, 7, 2}, false);

			System.out.println("Solution is : 2, 5, 0, 5, 0");
			
			solveEquation(coefficients, constants);
		}
		
		System.out.println("---------------------------------------------------------------");
		
		{
			System.out.println("Moins de boutons que de machines:");
			System.out.println("(0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2)         {10,11,11,5,10,5}");

			RealMatrix coefficients =
				    new Array2DRowRealMatrix(new double[][] {
				    	{ 1, 1, 1, 0 },
				    	{ 1, 0, 1, 1 },
				    	{ 1, 0, 1, 1 },
				    	{ 1, 1, 0, 0 },
				    	{ 1, 1, 1, 0 },
				    	{ 0, 0, 1, 0 }
				    },
				    false);
			
			RealVector constants = new ArrayRealVector(new double[] { 10,11,11,5,10,5}, false);

			System.out.println("Solution is : 5, 0, 5, 1");
			
			solveEquation(coefficients, constants);
		}		

		System.out.println("---------------------------------------------------------------");
		{
			System.out.println("Après simplification sur le 5:");
			System.out.println("(0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2)         {10,11,11,5,10,5}");
			System.out.println(" => (0,1,2,3,4) (0,3,4) (1,2)         {5,6,6,5,5}");

			RealMatrix coefficients =
				    new Array2DRowRealMatrix(new double[][] {
				    	{ 1, 1, 0 },
				    	{ 1, 0, 1 },
				    	{ 1, 0, 1 },
				    	{ 1, 1, 0 },
				    	{ 1, 1, 0 },
				    },
				    false);
			
			RealVector constants = new ArrayRealVector(new double[] { 5,6,6,5,5 }, false);

			System.out.println("Solution is : 5, 0, 1");
			
			solveEquation(coefficients, constants);
		}		

//		{
//			
//			System.out.println("Autant de boutons que de machines:");
//			System.out.println("(0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4)          {7,5,12,7,2}");
//
//			//(3,4,5,6) (0,2,3,5,6,8,9) (0,1,2,3,4,5,8,9) (1,6,7,8) (0,1,2,4,5,6,8,9) (0,1,3,5,7,8)
//			// (2,5,6,7) (1,2,4,5,7,9) (0,3,7,9) {82,53,68,90,49,107,71,61,69,65}
//			RealMatrix coefficients =
//				    new Array2DRowRealMatrix(new double[][] {
//				    	{ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 },
//				    	{ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 },
//				    	{ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 },
//				    	{ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 },
//				    },
//				    false);
//			
//			RealVector constants = new ArrayRealVector(new double[] { 7, 5, 12, 7, 2}, false);
//			
//			System.out.println("solution: 2, 5, 0, 5, 0");
//			
//			solveEquation(coefficients, constants);
//		}
		
    }

	private static void solveEquation(RealMatrix coefficients, RealVector constants) {
		
		for (int i = 0; i < coefficients.getRowDimension(); i++) {
			System.out.println("  " + Arrays.toString(coefficients.getRow(i)) + " = " + constants.getEntry(i));
		}	
		
		Map<String, DecompositionSolver> solvers = new HashMap<>();
		try {
			solvers.put("LUDecomposition", new LUDecomposition(coefficients).getSolver());
		} catch (Exception e) {
			System.out.println("** Exception on LUDecomposition: " + e);
		}
		
		try {
			solvers.put("CholeskyDecomposition", new CholeskyDecomposition(coefficients).getSolver());
		} catch (Exception e) {
			System.out.println("** Exception on CholeskyDecomposition: " + e);
		}
		
		try {
			solvers.put("QRDecomposition", new QRDecomposition(coefficients).getSolver());
		} catch (Exception e) {
			System.out.println("** Exception on QRDecomposition: " + e);
		}
					
		try {
			solvers.put("EigenDecomposition", new EigenDecomposition(coefficients).getSolver());
		} catch (Exception e) {
			System.out.println("** Exception on EigenDecomposition: " + e);
		}	
		
		try {
			solvers.put("SingularValueDecomposition", new SingularValueDecomposition(coefficients).getSolver());
		} catch (Exception e) {
			System.out.println("** Exception on SingularValueDecomposition: " + e);
		}

		for (Map.Entry<String, DecompositionSolver> entry : solvers.entrySet()) {		
			System.out.println("> Try to solve With: " + entry.getKey());
			try {
				RealVector solution = entry.getValue().solve(constants);
				System.out.println("  > " + solution);
				
				double sum = 0;
				for (int i = 0; i < solution.getDimension(); i++) {
					sum += solution.getEntry(i);
				}
				System.out.println("  = " + sum);
				
				for (int i = 0; i < solution.getDimension(); i++) {
					if (solution.getEntry(i) < 0) {
					}
				}
				
				
			} catch (Exception e) {
				System.out.println("  > Exception: " + e);
			}
		}
	}

}
