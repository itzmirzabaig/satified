import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 671
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [fractions: 1/a, 1/b with a,b in 2..5; integer solution x]
 * - Difficulty factors: [Working with fractions, factoring common binomial]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Equation has common factor (x+c) that can be factored out;
 *   result is a clean integer and x is a clean positive integer for every draw]
 * - Question type: [Fill-in-the-blank]
 */

export const generator_671 = {
  metadata: {
    id: "671",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  // Fixed: the explanation multiplied by fractions such as 6/(-1) and 6/1 and used a
  // common denominator that was not the least one (8 for 1/2 and 1/4). It now multiplies
  // both sides by the least common denominator. The solution can also be negative.
  generate: (): QuestionData => {
    const gcd = (m: number, n: number): number => (n === 0 ? m : gcd(n, m % n));

    // (1/a)(x + c) - (1/b)(x + c) = result. With L the least common denominator,
    // (p - q)(x + c) = L * result, where p = L/a and q = L/b. Choose x + c = k * L.
    let a = 2, b = 3, c = 4, lcd = 6, p = 3, q = 2, k = 3, x = 14;
    do {
      a = getRandomInt(2, 8);
      b = getRandomInt(2, 8);
      c = getRandomInt(3, 12);
      lcd = (a * b) / gcd(a, b);
      p = lcd / a;
      q = lcd / b;
      k = getRandomInt(-4, 6);
      x = k * lcd - c;
    } while (a === b || k === 0 || lcd > 24 || Math.abs(x) < 2 || x < -40 || x > 80);

    const diff = p - q;            // nonzero because a and b are different
    const result = k * diff;
    const sum = k * lcd;           // x + c
    const right = lcd * result;    // right side after clearing the fractions
    const co = (n: number) => (n === 1 ? '' : n === -1 ? '-' : `${n}`);
    const isolate = diff === 1
      ? `Subtracting on the left side gives $x + ${c} = ${sum}$.`
      : `Subtracting on the left side gives $${co(diff)}(x + ${c}) = ${right}$. Dividing both sides by $${diff}$ gives $x + ${c} = ${sum}$.`;

    return {
      questionText: `$$\\frac{1}{${a}}(x+${c})-\\frac{1}{${b}}(x+${c})=${result}$$ What value of $x$ is the solution to the given equation?`,
      figureCode: null,
      options: [],
      correctAnswer: x.toString(),
      explanation: `The correct answer is ${x}. The least common denominator of $\\frac{1}{${a}}$ and $\\frac{1}{${b}}$ is $${lcd}$. Multiplying both sides of the equation by $${lcd}$ gives $${co(p)}(x + ${c}) - ${co(q)}(x + ${c}) = ${right}$. ${isolate} Subtracting $${c}$ from both sides gives $x = ${x}$.`
    };
  }
};
