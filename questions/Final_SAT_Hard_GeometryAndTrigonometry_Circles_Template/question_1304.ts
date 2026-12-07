import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1304
 * Skill: Circles (Completing the Square)
 * Difficulty: Hard
 *
 * Description: Find the radius of a circle given its equation in general form (x^2 + bx + y^2 + cy = D).
 * Fixes:
 * - Fixed "frac" rendering as text by using correct escape sequence `\\frac`.
 * - Constrained coefficients to be odd integers to guarantee the constant term is a fraction (x/2), matching the original problem style.
 * - Review fix: the explanation "converted" 12.25 to halves as 24.5/2 (a decimal inside a fraction),
 *   used a numbered list with bold labels and left numbers outside math. It now works in fourths
 *   with exact fractions in plain sentences. The x and y coefficients now also take random signs
 *   so the equation is not always all plus signs.
 */
export const generator_1304 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Odd coefficients make (b/2)^2 + (c/2)^2 end in .5, so D = r^2 - that is always n/2 with n odd.
    const bAbs = getRandomInt(1, 5) * 2 + 1;
    const cAbs = getRandomInt(1, 5) * 2 + 1;
    const bCoeff = Math.random() < 0.5 ? bAbs : -bAbs;
    const cCoeff = Math.random() < 0.5 ? cAbs : -cAbs;

    const rVal = getRandomInt(8, 15);
    const rSquared = rVal * rVal;

    // Everything in fourths keeps the arithmetic exact.
    const bSq = bAbs * bAbs; // (b/2)^2 = bSq/4
    const cSq = cAbs * cAbs; // (c/2)^2 = cSq/4
    const numerator = (4 * rSquared - bSq - cSq) / 2; // D = numerator/2, an odd integer over 2
    const DDisplay = `\\frac{${numerator}}{2}`;

    const term = (coef: number, v: string) => `${coef < 0 ? '-' : '+'}${Math.abs(coef)}${v}`;
    const half = (coef: number) => `\\frac{${Math.abs(coef)}}{2}`;
    const shifted = (coef: number, v: string) => `\\left(${v}${coef < 0 ? '-' : '+'}${half(coef)}\\right)^{2}`;

    return {
      questionText: `The graph of $x^{2}${term(bCoeff, 'x')}+y^{2}${term(cCoeff, 'y')}=${DDisplay}$ in the $xy$-plane is a circle. What is the length of the circle's radius?`,
      figureCode: null,
      options: [],
      correctAnswer: rVal.toString(),
      explanation: `The correct answer is ${rVal}. Rewrite the equation in the form $(x-h)^{2}+(y-k)^{2}=r^{2}$ by completing the square in $x$ and in $y$. Half of the coefficient of $x$ is $${bCoeff < 0 ? '-' : ''}${half(bCoeff)}$, and its square is $\\frac{${bSq}}{4}$. Half of the coefficient of $y$ is $${cCoeff < 0 ? '-' : ''}${half(cCoeff)}$, and its square is $\\frac{${cSq}}{4}$. Adding both squares to each side gives $${shifted(bCoeff, 'x')}+${shifted(cCoeff, 'y')}=\\frac{${numerator}}{2}+\\frac{${bSq}}{4}+\\frac{${cSq}}{4}$. Writing $\\frac{${numerator}}{2}$ as $\\frac{${2 * numerator}}{4}$, the right side is $\\frac{${2 * numerator}+${bSq}+${cSq}}{4}=\\frac{${4 * rSquared}}{4}=${rSquared}$. So $r^{2}=${rSquared}$, and the radius is $r=\\sqrt{${rSquared}}=${rVal}$.`
    };
  }
};
