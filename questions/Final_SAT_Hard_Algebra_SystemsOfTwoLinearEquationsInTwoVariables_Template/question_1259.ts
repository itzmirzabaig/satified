import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1259
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: -1, 1, 3, constants: -3.5, 9.5 (decimals)]
 * - Difficulty factors: [Elimination method with decimals, solving for specific variable]
 * - Question type: [Text→Fill in blank]
 *
 * REVIEW FIX:
 * - Stem said "the system of equations below"; it now says "the given system".
 * - Explanation did not start with the answer, and printed "9 + -3.5" when the
 *   second constant was negative.
 * - The y-coefficient of the second equation was always 3; it is now 2 to 5.
 */

export const generator_1259 = {
  metadata: {
    id: "1259",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // System: -x + y = c1, x + ky = c2. Adding gives (k + 1)y = c1 + c2.
    let k = 2, yTarget = 1.5, c1 = 1, c2 = 1;
    // Redraw when a constant is 0, which would print "10.5 + 0" in the explanation
    do {
      k = getRandomInt(2, 5);
      yTarget = getRandomInt(1, 5) + 0.5;      // 1.5 to 5.5, so y is never a whole number
      c1 = getRandomInt(-10, 10) + (getRandomElement([0, 0.5]) as number);
      const xValue = yTarget - c1;             // from -x + y = c1
      c2 = xValue + k * yTarget;               // from x + ky = c2
    } while (c1 === 0 || c2 === 0);
    const sumC = c1 + c2;                      // = (k + 1) * yTarget

    // Values here are multiples of 0.5, so one decimal place is exact
    const formatNum = (n: number) => (Number.isInteger(n) ? n.toString() : n.toFixed(1));
    const plus = (n: number) => (n < 0 ? `- ${formatNum(-n)}` : `+ ${formatNum(n)}`);

    const eq1 = `-x + y = ${formatNum(c1)}`;
    const eq2 = `x + ${k}y = ${formatNum(c2)}`;
    const half = `\\frac{${2 * yTarget}}{2}`;

    return {
      questionText: `If $(x, y)$ satisfies the given system of equations, what is the value of $y$? $$${eq1}$$ $$${eq2}$$`,
      figureCode: null,
      options: [],
      correctAnswer: yTarget.toString(),
      explanation: `The correct answer is ${yTarget}. Adding the two equations eliminates $x$: the left sides add to $(-x + y) + (x + ${k}y) = ${k + 1}y$, and the right sides add to $${formatNum(c1)} ${plus(c2)} = ${formatNum(sumC)}$. So $${k + 1}y = ${formatNum(sumC)}$, and dividing each side by $${k + 1}$ gives $y = ${yTarget}$. Note that $${yTarget} = ${half}$, so the answer may also be entered as ${2 * yTarget}/2.`
    };
  }
};
