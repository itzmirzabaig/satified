import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 660
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Distributing, combining like terms]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Standard linear equation solving with an INTEGER solution]
 * - Question type: [Fill-in-the-blank]
 *
 * MATH NOTE: The equation is a(p+b) + c(p+d) = e*p. Expanding:
 *   (a + c)*p + (a*b + c*d) = e*p
 *   (a + c - e)*p = -(a*b + c*d)
 * The solution is drawn first and the numbers are redrawn until they fit it.
 *
 * REVIEW FIX:
 * - e was always a + c - 1, so after combining like terms the coefficient of p
 *   was always 1 and no division was ever needed; on some draws the solution
 *   was 0. The coefficient can now be any of 2 to 5 (or the negative of one),
 *   and the solution is never 0.
 * - The stem said "the equation above"; it now says "the given equation".
 */

export const generator_660 = {
  metadata: {
    id: "660",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const signed = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);

    let a = 3, b = 2, c = 6, d = -4, e = 7;
    for (let tries = 0; tries < 5000; tries++) {
      const aa = getRandomInt(2, 6);
      const cc = getRandomInt(2, 9);
      const bb = getRandomInt(1, 7);
      const dd = -getRandomInt(1, 7);
      const ee = getRandomInt(2, 12);
      const k = aa + cc - ee;
      const constant = aa * bb + cc * dd;
      if (Math.abs(k) < 2 || Math.abs(k) > 5) continue;
      if (constant === 0 || constant % k !== 0 || Math.abs(constant / k) > 20) continue;
      a = aa; b = bb; c = cc; d = dd; e = ee;
      break;
    }
    const k = a + c - e;
    const constant = a * b + c * d;
    const answer = -constant / k;

    const explanation = `The correct answer is ${answer}. Distributing on the left side gives $${a}p + ${a * b} + ${c}p - ${-c * d} = ${e}p$. Combining like terms gives $${a + c}p ${signed(constant)} = ${e}p$. Subtracting $${e}p$ from both sides gives $${k}p ${signed(constant)} = 0$. ${constant > 0 ? `Subtracting $${constant}$ from` : `Adding $${-constant}$ to`} both sides gives $${k}p = ${-constant}$. Dividing both sides by $${k}$ gives $p = ${answer}$.`;

    return {
      questionText: `$$${a}(p + ${b}) + ${c}(p - ${-d}) = ${e}p$$\nWhat value of $p$ is the solution to the given equation?`,
      figureCode: null,
      options: [],
      correctAnswer: `${answer}`,
      explanation: explanation
    };
  }
};
