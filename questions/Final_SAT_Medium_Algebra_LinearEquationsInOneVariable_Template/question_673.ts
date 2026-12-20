import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 673
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 2, 1, 4, constants: -10, 40]
 * - Difficulty factors: [Solving for expression bt rather than t]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Target expression bt appears naturally in solution]
 * - Question type: [Fill-in-the-blank]
 */

export const generator_673 = {
  metadata: {
    id: "673",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  // Fixed: the explanation did not start with the correct answer and ended its solution
  // with "4 = t". When 3t = 18 already showed the answer it still divided by 3 and then
  // multiplied by 3, so k is never equal to b now. The value of t can also be negative.
  generate: (): QuestionData => {
    // a(bt - c) + t = d + et, so (ab + 1 - e)t = d + ac. Choose t first, then d.
    let a = 2, b = 3, c = 5, t = 6, k = 3, e = 4, d = 8;
    do {
      a = getRandomInt(2, 5);
      b = getRandomInt(2, 6);
      c = getRandomInt(2, 12);
      t = getRandomInt(-6, 12);
      k = getRandomInt(2, Math.min(8, a * b - 1));
      e = a * b + 1 - k;              // at least 2
      d = k * t - a * c;
    } while (k === b || Math.abs(t) < 2 || Math.abs(d) < 2 || Math.abs(d) > 80);

    const answer = b * t;
    const ab = a * b;
    const ac = a * c;

    return {
      questionText: `If $${a}(${b}t - ${c}) + t = ${d} + ${e}t$, what is the value of $${b}t$?`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. Distributing $${a}$ on the left side gives $${ab}t - ${ac} + t = ${d} + ${e}t$. Combining like terms on the left side gives $${ab + 1}t - ${ac} = ${d} + ${e}t$. Subtracting $${e}t$ from both sides and adding $${ac}$ to both sides gives $${k}t = ${d + ac}$. Dividing both sides by $${k}$ gives $t = ${t}$. Multiplying both sides by $${b}$ gives $${b}t = ${answer}$.`
    };
  }
};
