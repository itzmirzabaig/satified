import { getRandomElement, getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1320
 * Skill: Circles (Arc Length Fraction)
 * Difficulty: Hard
 *
 * Description: Calculate what fraction of the circumference an arc represents.
 * Fixes (earlier):
 * - Corrected LaTeX escape sequences; typed answer is a plain a/b fraction.
 *
 * Fixes (review of site question 844):
 * - Before: the explanation used <br/>, <b> headings, a numbered list and display
 *   math, ended with a "Simplify the fraction 3/8: 3/8" step that did nothing,
 *   and showed the answer only inside math. The arc length was not reduced
 *   (2pi/4, 3pi/3 could appear) and the radius was always 1.
 * - Now: random radius, arc length always shown in lowest terms, and a plain
 *   step by step explanation that starts "The correct answer is a/b."
 */
export const generator_1320 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

    // Fraction of the circumference, a/b in lowest terms, 0 < a/b < 1.
    let a = 1, b = 2;
    do {
      b = getRandomElement([3, 4, 5, 6, 8, 9, 10, 12]);
      a = getRandomInt(1, b - 1);
    } while (gcd(a, b) !== 1);

    const r = getRandomInt(1, 9);
    const C = 2 * r;                       // circumference is C*pi

    // Arc length = (a/b) * C * pi, in lowest terms n*pi/d.
    const g = gcd(a * C, b);
    const n = (a * C) / g;
    const d = b / g;
    const piTerm = (coef: number) => (coef === 1 ? '\\pi' : `${coef}\\pi`);
    const arcLatex = d === 1 ? piTerm(n) : `\\frac{${piTerm(n)}}{${d}}`;
    const circLatex = piTerm(C);

    // n / (d*C) reduces to a/b.
    const rawDen = d * C;
    const answer = `${a}/${b}`;
    const answerLatex = `\\frac{${a}}{${b}}`;
    const reduceStep = (n === a && rawDen === b) ? '' : ` = ${answerLatex}`;
    const ratioSteps = d === 1
      ? `\\frac{${arcLatex}}{${circLatex}} = \\frac{${n}}{${C}}${reduceStep}`
      : `\\frac{${arcLatex}}{${circLatex}} = \\frac{${piTerm(n)}}{${d} \\cdot ${circLatex}} = \\frac{${n}}{${rawDen}}${reduceStep}`;

    return {
      questionText: `Points $A$ and $B$ lie on a circle with radius $${r}$, and arc $AB$ has length $${arcLatex}$. What fraction of the circumference of the circle is the length of arc $AB$?`,
      figureCode: null,
      options: [],
      correctAnswer: answer,
      explanation: `The correct answer is ${answer}. The circumference of a circle with radius $r$ is $2\\pi r$, so this circle has circumference $2\\pi(${r}) = ${circLatex}$. The fraction of the circumference that arc $AB$ makes up is the length of the arc divided by the circumference, and the factor $\\pi$ in the numerator and the denominator cancels: $${ratioSteps}$. So the length of arc $AB$ is $${answerLatex}$ of the circumference.`
    };
  }
};
