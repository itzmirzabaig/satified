import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1199
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [c: positive constant, f(2) = 35 (double-digit)]
 * - Difficulty factors: [Functional equation f(cx) = x - 8, solving for constant c]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Inverse relationship, algebraic manipulation]
 * - Question type: [Word problem to fill in the blank]
 * - Figure generation: [None]
 *
 * REVIEW FIX: the explanation did not open with "The correct answer is" and
 * skipped the steps that solve t/c = D for c.
 */

export const generator_1199 = {
  metadata: {
    id: "1199",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

    const fValue = getRandomInt(20, 50); // f(targetInput) = this value
    const targetInput = getRandomInt(1, 5); // The "2" in f(2)
    const k = getRandomInt(5, 15); // The "8" in x - 8

    // Let cx = t. Then x = t/c, so f(t) = t/c - k = fValue and
    // c = t / (fValue + k), a proper fraction (denominator 25 to 65).
    const total = fValue + k;
    const g = gcd(targetInput, total);
    const num = targetInput / g;
    const den = total / g;
    const answerTex = `\\frac{${num}}{${den}}`;
    const chain = g > 1 ? `\\frac{${targetInput}}{${total}} = ${answerTex}` : answerTex;

    return {
      questionText: `For the function $f$, $f(cx) = x - ${k}$ for all values of $x$, where $c$ is a positive constant. If $f(${targetInput}) = ${fValue}$, what is the value of $c$? (Enter your answer as a fraction or decimal.)`,
      figureCode: null,
      options: [],
      correctAnswer: `${num}/${den}`,
      explanation: `The correct answer is $${answerTex}$. Since $f(cx) = x - ${k}$ for all values of $x$, the value of $f(${targetInput})$ can be found by using the value of $x$ for which $cx = ${targetInput}$. Dividing both sides of $cx = ${targetInput}$ by $c$ gives $x = \\frac{${targetInput}}{c}$, so $f(${targetInput}) = \\frac{${targetInput}}{c} - ${k}$. Since $f(${targetInput}) = ${fValue}$, it follows that $\\frac{${targetInput}}{c} - ${k} = ${fValue}$. Adding $${k}$ to both sides gives $\\frac{${targetInput}}{c} = ${total}$. Multiplying both sides by $c$ gives $${targetInput} = ${total}c$, and dividing both sides by $${total}$ gives $c = ${chain}$.`
    };
  }
};
