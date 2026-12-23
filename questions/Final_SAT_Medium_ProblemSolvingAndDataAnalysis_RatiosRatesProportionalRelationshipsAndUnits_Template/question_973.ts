import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 973
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [ratio j:k = 11:12, j×17, k×?]
 * - Difficulty factors: [Ratio preservation principle]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Answer is always same multiplier as j]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export const generator_973 = {
  metadata: {
    id: "973",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: j:k = 11:12, j×17, k×17 (answer is same multiplier)
    // Fixed: the ratio could come out unreduced or equal ("9 to 18", "7 to 7") and the
    // multiplier could repeat a ratio term ("9 to 18 ... multiplied by 9"), and j was always
    // the value multiplied. Now the ratio is in lowest terms with distinct terms, the
    // multiplier differs from both terms, and j or k is the given value at random.
    let ratio1 = 0, ratio2 = 0, multiplier = 0;
    do {
      ratio1 = getRandomInt(2, 20);
      ratio2 = getRandomInt(2, 20);
      multiplier = getRandomInt(2, 25);
    } while (ratio1 === ratio2 || gcd(ratio1, ratio2) !== 1 || multiplier === ratio1 || multiplier === ratio2);

    const jGiven = Math.random() < 0.5;
    const given = jGiven ? 'j' : 'k';
    const asked = jGiven ? 'k' : 'j';

    return {
      questionText: `For the values $j$ and $k$, the ratio of $j$ to $k$ is $${ratio1}$ to $${ratio2}$. If $${given}$ is multiplied by $${multiplier}$, what is $${asked}$ multiplied by in order to maintain the same ratio?`,
      figureCode: null,
      options: [],
      correctAnswer: multiplier.toString(),
      explanation: `The correct answer is ${multiplier}. The ratio of $j$ to $k$ is $\\frac{j}{k} = \\frac{${ratio1}}{${ratio2}}$. If one value is multiplied by a number, then the other value must be multiplied by the same number in order to maintain the same ratio, since $\\frac{${multiplier}j}{${multiplier}k} = \\frac{j}{k} = \\frac{${ratio1}}{${ratio2}}$. It's given that $${given}$ is multiplied by $${multiplier}$. Therefore, in order to maintain the same ratio, $${asked}$ must also be multiplied by $${multiplier}$.`
    };
  }
};
