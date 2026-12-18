import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 634
 * 
 * FIXES:
 * - Ensured integer arithmetic by forcing the line slope ($m$) to be even.
 * - Improved LaTeX formatting to handle negative signs cleanly (avoiding "+ -" or "- -").
 * - Changed `options` to `[]` to prevent potential null-reference errors in frontend renderers.
 * - Simplified logic to guarantee a single intersection point (tangency).
 */
export const generator_634 = {
  metadata: {
    id: "634",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // FIX NOTES:
    // - The explanation printed (x - -1)^2, "+ 0", and "+ 0x" for many draws, was
    //   a stack of bare equations, and did not start with "The correct answer is".
    //   Every polynomial now goes through one helper that drops zero terms, and the
    //   solution and the vertex are never at x = 0.
    // 1. Math Setup: Intersection of Parabola and Line (Tangent Case)
    // Start with the intersection point (xSol, ySol) and the line y = mx + b.
    // The slope m is even so the vertex h = xSol - m/2 is an integer.
    let xSol = 0;
    let m = 2;
    let h = 0;
    while (xSol === 0 || h === 0) {
      xSol = getRandomInt(-5, 5);
      m = getRandomInt(1, 3) * 2 * (Math.random() < 0.5 ? 1 : -1); // -6, -4, -2, 2, 4, 6
      // Tangency condition: slope of the parabola at xSol equals m, 2(xSol - h) = m
      h = xSol - m / 2;
    }
    const b = getRandomInt(-10, 15);
    const ySol = m * xSol + b;

    // Parabola y = (x - h)^2 + k passes through (xSol, ySol): k = ySol - (m/2)^2
    const k = ySol - (m / 2) * (m / 2);

    // 2. String Formatting
    // A signed constant to put after a term, or nothing when it is 0
    const plus = (num: number) => num === 0 ? '' : num > 0 ? ` + ${num}` : ` - ${-num}`;
    // x^2 + (c1)x + c0 with zero terms dropped (c1 is always even, so never 1 or -1)
    const quadratic = (c1: number, c0: number) =>
      `x^2${c1 === 0 ? '' : `${plus(c1)}x`}${plus(c0)}`;
    const squared = (root: number) => `(x${plus(-root)})^2`;

    const parabolaSide = `${squared(h)}${plus(k)}`;
    const lineSide = `${m}x${plus(b)}`;

    return {
      questionText: `In the $xy$-plane, what is the $y$-coordinate of the point of intersection of the graphs of $y = ${parabolaSide}$ and $y = ${lineSide}$?`,
      figureCode: null,
      options: [], // Empty array for fill-in-the-blank
      correctAnswer: ySol.toString(),
      explanation: `The correct answer is $${ySol}$. At a point where the graphs intersect, the two expressions for $y$ are equal, so $${parabolaSide} = ${lineSide}$. Expanding the squared binomial and combining like terms on the left side of this equation yields $${quadratic(-2 * h, h * h + k)} = ${lineSide}$. Moving every term to the left side of this equation yields $${quadratic(-2 * xSol, xSol * xSol)} = 0$, which can be rewritten as $${squared(xSol)} = 0$. The only solution to this equation is $x = ${xSol}$, so the graphs intersect at exactly one point. Substituting $${xSol}$ for $x$ in $y = ${lineSide}$ yields $y = ${m}(${xSol})${plus(b)}$, or $y = ${ySol}$. Therefore, the $y$-coordinate of the point of intersection is $${ySol}$.`
    };
  }
};
