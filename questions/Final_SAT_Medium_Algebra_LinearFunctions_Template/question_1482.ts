import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1482
 *
 * ANALYSIS:
 * - Context: Linear Equation Solving.
 * - Function: f(x) = (A/B)x + C/B, both fractions in lowest terms.
 * - Task: Given f(x) = k, find x.
 * - Logic: multiply by B to get Ax + C = kB, so x = (kB - C) / A.
 */
export const generator_1482 = {
  metadata: {
    id: "1482",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Easy"
  },

  generate: (): QuestionData => {
    // Fixed: the fractions were often unreduced or whole (7/7, 8/4, 4/4), the explanation did
    // not start with "The correct answer is" and was a stack of bare equations, and x, k and
    // the constant term were always positive. Now A/B and C/B are lowest-terms fractions
    // (B shares no factor with A or C), the constant can be negative, x and k can be
    // negative, and the steps are written in sentences.
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

    let A = 0, B = 0, C = 0, xSol = 0, k = 0;
    let tries = 0;
    do {
      B = getRandomInt(2, 9);
      A = getRandomInt(2, 12);
      xSol = getRandomInt(-6, 10);
      k = getRandomInt(-9, 20);
      C = k * B - A * xSol;      // makes f(xSol) = k exactly
    } while (
      tries++ < 200 &&
      (gcd(A, B) !== 1 || xSol === 0 || k === 0 || C === 0 ||
       Math.abs(C) > 40 || gcd(Math.abs(C), B) !== 1)
    );

    const cSign = C < 0 ? '-' : '+';
    const cAbs = Math.abs(C);
    const kB = k * B;
    const ax = kB - C;           // equals A * xSol
    const moveStep = C > 0
      ? `Subtracting $${cAbs}$ from both sides gives $${A}x = ${ax}$.`
      : `Adding $${cAbs}$ to both sides gives $${A}x = ${ax}$.`;

    return {
      questionText: `The function $f$ is defined by $f(x) = \\frac{${A}}{${B}}x ${cSign} \\frac{${cAbs}}{${B}}$. For what value of $x$ is $f(x) = ${k}$?`,
      figureCode: null,
      options: [], // Fill in blank
      correctAnswer: xSol.toString(),
      explanation: `The correct answer is $${xSol}$. Substituting $${k}$ for $f(x)$ gives $\\frac{${A}}{${B}}x ${cSign} \\frac{${cAbs}}{${B}} = ${k}$. Multiplying both sides of this equation by $${B}$ gives $${A}x ${cSign} ${cAbs} = ${kB}$. ${moveStep} Dividing both sides by $${A}$ gives $x = ${xSol}$.`
    };
  }
};
