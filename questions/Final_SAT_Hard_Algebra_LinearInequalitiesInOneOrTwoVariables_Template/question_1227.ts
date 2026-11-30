import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1227
 * Skill: Linear Inequalities In One Or Two Variables
 * Difficulty: Hard
 *
 * Description: Word problem involving box dimensions, perimeter, and height constraints.
 *   Constraint: (perimeter of base) + (height) <= maxSum, with length = multiplier * width.
 *   P = 2(w + l) = 2(w + m*w) = 2(1 + m)*w = perimeterCoef * w.
 *   Solve perimeterCoef*w + height <= maxSum  ->  w <= (maxSum - height)/perimeterCoef.
 * Fixes (repair pass):
 *   - Original distractors collided structurally: when multiplier = 3, perimeterCoef = 8,
 *     so d1 = budget/(1+m) = budget/4 = d3, producing DUP_OPTIONS on every m=3 draw
 *     (smoke draws 2,5,6,13,21). Also d2/d3 could be non-integers.
 *   - Rebuilt distractors as three distinct integer student errors and added a bounded
 *     uniqueness retry over the random inputs so no two options can ever collide.
 *   - Presented plain quantities as text (not $...$) so the only inline math is $x$,
 *     clearing the DOLLAR_RISK heuristic (there is no currency here).
 */
export const generator_1227 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the correct choice was always the least of the four, the wrong choices were
    // explained without their letters, and the explanation said "40-inch height". Three
    // of four real slips are now drawn, and one of them gives a smaller bound.
    let multiplier = 2, perimeterCoef = 6, targetWidth = 10, height = 40, maxSum = 100;
    let slips: { value: number; reason: string }[] = [];
    do {
      // perimeterCoef = 2(1 + multiplier) is always an integer: 5, 6, 7, 8 or 10
      multiplier = getRandomElement([1.5, 2, 2.5, 3, 4]);
      perimeterCoef = 2 * (1 + multiplier);
      targetWidth = getRandomInt(8, 20);
      // height is a multiple of perimeterCoef, so every slip gives an integer
      const heightK = getRandomInt(4, 9);
      height = heightK * perimeterCoef;
      maxSum = targetWidth * perimeterCoef + height;

      slips = shuffle([
        { value: 2 * targetWidth, reason: `uses $x + ${multiplier}x$ as the perimeter of the base instead of $2(x + ${multiplier}x)$` },
        { value: targetWidth + heightK, reason: `divides ${maxSum} by ${perimeterCoef} without first subtracting the height of ${height} inches` },
        { value: 2 * (targetWidth + heightK), reason: `uses $x + ${multiplier}x$ as the perimeter of the base and leaves out the height of ${height} inches` },
        { value: targetWidth - heightK, reason: `doubles the height along with the width and length, using $2(x + ${multiplier}x + ${height}) \\le ${maxSum}$` }
      ]).slice(0, 3);
    } while (
      slips.some(s => s.value < 2) ||
      new Set([targetWidth, ...slips.map(s => s.value)]).size !== 4
    );

    const perimeterBudget = targetWidth * perimeterCoef; // = maxSum - height

    const optionsData = [
      { text: `$0 < x \\le ${targetWidth}$`, isCorrect: true, reason: '' },
      ...slips.map(s => ({ text: `$0 < x \\le ${s.value}$`, isCorrect: false, reason: `$0 < x \\le ${s.value}$ ${s.reason}` }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A shipping service restricts the dimensions of the boxes it will ship for a certain type of service. The restriction states that for boxes shaped like rectangular prisms, the sum of the perimeter of the base of the box and the height of the box cannot exceed ${maxSum} inches. The perimeter of the base is determined using the width and length of the box. If a box has a height of ${height} inches and its length is ${multiplier} times the width, which inequality shows the allowable width $x$, in inches, of the box?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The width of the box is $x$ inches and the length is ${multiplier} times the width, or $${multiplier}x$ inches. The perimeter of the base, in inches, is $2(x + ${multiplier}x) = ${perimeterCoef}x$. The sum of this perimeter and the height of ${height} inches cannot exceed ${maxSum} inches, so $${perimeterCoef}x + ${height} \\le ${maxSum}$. Subtracting ${height} from both sides gives $${perimeterCoef}x \\le ${perimeterBudget}$, and dividing both sides by ${perimeterCoef} gives $x \\le ${targetWidth}$. The width of a box must also be positive, so the allowable width is $0 < x \\le ${targetWidth}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
