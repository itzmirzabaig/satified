import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 654 (Placeholder ID for infinitely many solutions question)
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 2, 16, 8 (small integers)]
 * - Difficulty factors: [Understanding infinite solutions condition for linear equations]
 * - Distractor patterns: [Various integers that don't satisfy both coefficient and constant equality]
 * - Constraints: [For infinite solutions: ax + b = cx + d requires a=c and b=d]
 * - Question type: [Fill-in-the-blank]
 */

export const generator_654 = {
  metadata: {
    id: "654",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },
  
  // FIX: there were only 16 versions, with an answer from 2 to 5, and the
  // explanation did not open with the answer and said left-hand side. Now the
  // numbers have a wider range, the sign and the letter of the constant vary,
  // and the explanation starts with the correct answer.
  generate: (): QuestionData => {
    // mx + mp = a(x + p) is true for every x only when a = m. p may be negative.
    const m = getRandomInt(2, 12);
    const p = getRandomElement([-1, 1]) * getRandomInt(2, 9);
    const a = getRandomElement(['a', 'b', 'c', 'k', 'p']);

    const sign = p < 0 ? '-' : '+';
    const size = Math.abs(p);
    const constant = m * size;

    return {
      questionText: `$$${m}x ${sign} ${constant} = ${a}(x ${sign} ${size})$$\nIn the given equation, $${a}$ is a constant. The equation has infinitely many solutions. What is the value of $${a}$?`,
      figureCode: null,
      options: [],
      correctAnswer: m.toString(),
      explanation: `The correct answer is ${m}. A linear equation in one variable has infinitely many solutions when its two sides are equal for every value of $x$. Distributing $${a}$ in the given equation gives $${m}x ${sign} ${constant} = ${a}x ${sign} ${size}${a}$. For the two sides to be equal for every value of $x$, the coefficients of $x$ must be equal, so $${a} = ${m}$. The constant terms must also be equal, so $${m * p} = ${p}${a}$, and dividing both sides by $${p}$ gives $${a} = ${m}$ again. Both conditions are met when $${a} = ${m}$.`
    };
  }
};
