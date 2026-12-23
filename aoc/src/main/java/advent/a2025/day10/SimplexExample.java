package advent.a2025.day10;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;

import org.apache.commons.math3.optim.MaxIter;
import org.apache.commons.math3.optim.PointValuePair;
import org.apache.commons.math3.optim.linear.LinearConstraint;
import org.apache.commons.math3.optim.linear.LinearConstraintSet;
import org.apache.commons.math3.optim.linear.LinearObjectiveFunction;
import org.apache.commons.math3.optim.linear.NonNegativeConstraint;
import org.apache.commons.math3.optim.linear.Relationship;
import org.apache.commons.math3.optim.linear.SimplexSolver;
import org.apache.commons.math3.optim.nonlinear.scalar.GoalType;

public class SimplexExample {
    public static void main(String[] args) {

        LinearObjectiveFunction func = new LinearObjectiveFunction(new double[] {1, 1, 1, 1, 1, 1}, 0);

        Collection <LinearConstraint> constraints = new ArrayList <LinearConstraint> ();
        // LGS constraints
        constraints.add(new LinearConstraint(new double[] { 0, 0, 0, 0, 1, 1 },Relationship.EQ, 3));
        constraints.add(new LinearConstraint(new double[] { 0, 1, 0, 0, 0, 1 },Relationship.EQ, 5));
        constraints.add(new LinearConstraint(new double[] { 0, 0, 1, 1, 1, 0 },Relationship.EQ, 4));
        constraints.add(new LinearConstraint(new double[] { 1, 1, 0, 1, 0, 0 },Relationship.EQ, 7));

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
    }
}