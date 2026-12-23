package advent.a2025.day10;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Problem {
	List<List<Integer>> buttons = new ArrayList<>();
	List<Integer> joltages = new ArrayList<>();
	int simplification = 0;
	List<List<Integer>> lastButtons;
	int[] estim; 
	
	public Problem(String line) {
		String parts[] = line.split(" ");
		
		String joltagesS = parts[parts.length - 1];
		joltagesS = joltagesS.substring(1, joltagesS.length() - 1);
		for (String j : joltagesS.split(",")) joltages.add(Integer.parseInt(j));
		
		for (int i = 1; i < parts.length - 1; i++) {
			String buttonsS = parts[i];
			buttonsS = buttonsS.substring(1, buttonsS.length() - 1);
			ArrayList<Integer> values = new ArrayList<>(joltages.size());
			for (int k = 0; k < joltages.size(); k++) values.add(0);
			for (String j : buttonsS.split(",")) values.set(Integer.parseInt(j), 1);
			buttons.add(values);
		}
	}
	
	void simplify() {
		
		while (true) {
			int[] joltagesButtons = new int[joltages.size()];
			for (List<Integer> button : buttons) {
				for (int m = 0; m < joltages.size(); m++) joltagesButtons[m] += button.get(m);
			}
			int oneButtonForMachine = -1;
			for (int m = 0; m < joltages.size(); m++) {
				if (joltagesButtons[m] == 1) {
					oneButtonForMachine = m;
					break;
				}
			}
			if (oneButtonForMachine > -1) {
				System.out.println("deleteMachine: " + oneButtonForMachine);
				deleteMachine(oneButtonForMachine);
				
				// TODO : si un joltage est à zéro alors enlever la machine et tous les
				// boutons qui jouent dessus.
				// Enlever la condition à if (lastButton > -1) lastButtons.get(lastButton).add(m);

			} else {
				break;
			}
		}
		
	}
	
	/**
	 * Delete a machine because there is only one button that impact it.
	 * Delete also the button.
	 */

	private void deleteMachine(int oneButtonForMachine) {
		int joltageValue = joltages.get(oneButtonForMachine);
		simplification += joltageValue;
		
		// Suppression du bouton
		for (int b = 0; b < buttons.size(); b++) {
			List<Integer> button = buttons.get(b);
			if (button.get(oneButtonForMachine) == 1) {
				for (int m = 0; m < joltages.size(); m++) {
					if (button.get(m) == 1) {
						joltages.set(m, joltages.get(m) - joltageValue);
					}
				}
				buttons.remove(b);
				break;
			}
			
		}
		// Suppression de la machine
		buttons.forEach(button -> button.remove(oneButtonForMachine));
		joltages.remove(oneButtonForMachine);
		System.out.println("After deleteMachine, problem is: " + this);
	}

	void calculateLastButtons() {
		
		lastButtons = new ArrayList<>();
		for (int b = 0; b < buttons.size(); b++) lastButtons.add(new ArrayList<>());
		
		for (int m = 0; m < joltages.size(); m++) {
			int lastButton = -1;
			for (int b = 0; b < buttons.size(); b++) if (buttons.get(b).get(m) == 1) lastButton = b;
			if (lastButton > -1) lastButtons.get(lastButton).add(m);
		}
		
		for (int b = 0; b < buttons.size(); b++) {
			System.out.println("Bouton " + b + " dernier pour machines: " + lastButtons.get(b));
		}
	}

	void sortButtons() {
		int[] ctrButtonsPerMachines = new int[joltages.size()];
		for (int m = 0; m < joltages.size(); m++) {
			for (int b = 0; b < buttons.size(); b++) if (buttons.get(b).get(m) == 1) ctrButtonsPerMachines[m]++;
		}
		System.out.println("ctrButtonsPerMachines: " + Arrays.toString(ctrButtonsPerMachines));
		
		Map<List<Integer>, Integer> buttonsWeight = new HashMap<>();
		for (List<Integer> button : buttons) {
			int weight = 999_999;
			int count = 0;
			for (int m = 0; m < joltages.size(); m++) {
				if (button.get(m) != 0) weight = Math.min(weight, ctrButtonsPerMachines[m]);
				count += button.get(m);
			}

			if (count == 1) weight = 100;
			System.out.println("button: " + button + " = " + weight);
			buttonsWeight.put(button, weight);
		}
		
		buttons.sort((b1, b2) -> {
			int weight1 = buttonsWeight.get(b1);
			int weight2 = buttonsWeight.get(b2);
			return Integer.compare(weight1,  weight2);
		});
		
	}
	
	@Override
	public String toString() {
		String s = "Problem [buttons=" + buttons + ", joltages=" + joltages + "]";
		return s;
	}
	
}