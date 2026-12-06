import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1265
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [fractions with denominator 2; integer coefficients scaled]
 * - Difficulty factors: [Complex fraction manipulation, no solution condition (parallel lines)]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [After clearing fractions, coefficients must be proportional but constants not]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: null
 */

export const generator_1265 = {
  metadata: {
    id: "1265",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Build the reduced standard forms FIRST, then render fractional displays
    // that provably reduce to them.
    //
    //   Eq1 (standard form):  A1 x + B1 y = C1
    //   Eq2 (standard form):  A2 x - p  y = D2
    //
    // No solution  <=>  parallel & distinct:
    //   A2 = k*A1 and -p = k*B1 (coefficients proportional)
    //   D2 != k*C1              (constants NOT proportional).
    //
    // Before: the display showed unreduced fractions such as 6/2 x, 24/2 x and
    // 6/1 (and 8/2 when a numerator was even), the explanation did not start with
    // the answer, used the hyphenated "x- and y-coefficients", and checked the
    // constants with an unreduced ratio. Now every fraction shown has an odd
    // numerator over 2 (already reduced) and x terms and constants are plain integers.
    const A1 = getRandomInt(2, 5);
    const B1 = getRandomElement([3, 5, 7]);   // odd, so B1/2 is reduced
    const C1 = getRandomInt(2, 9);
    const k = getRandomInt(2, 4);
    const A2 = A1 * k;
    const P = B1 * k;              // -p must equal this for parallel lines

    // Constant for Eq2's standard form; must NOT be proportional (D2 != C1*k).
    const D2 = C1 * k + getRandomInt(1, 5);   // strictly > C1*k, so never proportional

    // Eq1 display: split the y term across both sides so the solver must combine them.
    //   (B1/2) y + A1 x = C1 - (B1/2) y   =>   A1 x + B1 y = C1
    const eq1_text =
      `\\frac{${B1}}{2}y + ${A1}x = ${C1} - \\frac{${B1}}{2}y`;

    // Eq2 display: constants split as halves with odd numerators so they combine to D2.
    //   A2 x + e1/2 = p y + e2/2   =>   A2 x - p y = (e2 - e1)/2 = D2
    const e1 = getRandomElement([1, 3, 5, 7, 9]);
    const e2 = e1 + 2 * D2;   // odd as well, since 2*D2 is even
    const eq2_text =
      `${A2}x + \\frac{${e1}}{2} = py + \\frac{${e2}}{2}`;
    const answer = -P;

    return {
      questionText: `In the given system of equations, $p$ is a constant. If the system has no solution, what is the value of $p$? $$${eq1_text}$$ $$${eq2_text}$$`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. A system of two linear equations has no solution when its graphs are parallel and distinct: the coefficients of $x$ and $y$ in one equation are the same multiple of those in the other equation, but the constants are not. In the first equation, adding $\\frac{${B1}}{2}y$ to both sides gives $${A1}x + ${B1}y = ${C1}$. In the second equation, subtracting $py$ and $\\frac{${e1}}{2}$ from both sides gives $${A2}x - py = \\frac{${e2} - ${e1}}{2}$, or $${A2}x - py = ${D2}$. Since $${A2} = ${k}(${A1})$, the coefficient of $x$ in the second equation is ${k} times the coefficient of $x$ in the first equation, so the coefficient of $y$ must also be ${k} times as large: $-p = ${k}(${B1}) = ${P}$, which gives $p = ${answer}$. The constant ${D2} is not equal to $${k}(${C1}) = ${k * C1}$, so the lines are distinct and the system has no solution.`
    };
  }
};
