package advent.a2025.day10;

import java.util.Arrays;
import java.util.List;

class Solution implements Comparable<Solution> {
	int[] joltages;
	int nbPress;
	int nbPressRemainMin;
	
	Solution(int size) {
		joltages = new int[size];
	}
	
	public boolean isPossible(Problem problem) {
		nbPressRemainMin = 0;
		for (int i = 0; i < joltages.length; i++) {
			if (joltages[i] > problem.joltages.get(i)) return false;
			nbPressRemainMin = Math.max(nbPressRemainMin, problem.joltages.get(i) - joltages[i]);
		}
		return true;
	}

	public Solution dupplicate() {
		Solution newSolution = new Solution(joltages.length);
		newSolution.joltages = joltages.clone();
		newSolution.nbPress = nbPress;
		return newSolution;
	}
	
	public void addButton(List<Integer> button) {
		for (int i = 0; i < joltages.length; i++) {
			joltages[i] += button.get(i);				
		}
		nbPress++;
	}

	public boolean isFinished(Problem problen) {
		for (int i = 0; i < joltages.length; i++) if (joltages[i] != problen.joltages.get(i)) return false;
		return true;
	}

	@Override
	public int compareTo(Solution o) {
		// Prioritize by estimated total cost (g + h)
		int thisScore = this.nbPress + this.nbPressRemainMin;
		int otherScore = o.nbPress + o.nbPressRemainMin;
		return Integer.compare(thisScore, otherScore);
	}

	@Override
	public String toString() {
		return "Solution [joltages=" + Arrays.toString(joltages) + ", nbPress=" + nbPress + ", remain=" + nbPressRemainMin + "]";
	}
	
}