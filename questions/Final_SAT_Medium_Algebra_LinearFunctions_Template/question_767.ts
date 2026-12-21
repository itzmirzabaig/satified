import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 767
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(x) = mx - 28, x values: 10,15,20,25, f(x): 82,137,192,247]
 * - Difficulty factors: [Finding slope from table with given intercept]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Intercept -28 given, find m]
 * - Question type: [Table in Question→Fill in Blank]
 * - Figure generation: [HTML Table]
 */

export const generator_767 = {
  metadata: {
    id: "767",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed (Q1238): the explanation did not start with "The correct answer is N." and left the
  // number added to both sides outside math; the table headers and values were not typeset,
  // and values of 1,000 or more (up to 1,105) had no comma; every draw used f, a negative
  // constant term and asked for m. Now the function name and the sign of the constant vary,
  // it asks for either the slope m or the constant b, the table is typeset with {,} for
  // values of 1,000 or more, and the explanation starts with the answer.
  generate: (): QuestionData => {
    // Number for math mode, with {,} for 1,000 or more.
    const fm = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const fn = getRandomElement(['f', 'g', 'h']);
    // Slope: 8 to 15. Constant term: 20 to 30, either sign.
    const m = getRandomInt(8, 15);
    const b = getRandomElement([1, -1]) * getRandomInt(20, 30);
    // Starting x value: 40, 45, 50, 55, or 60, in steps of 5.
    const xStart = getRandomInt(8, 12) * 5;
    const xs = [0, 1, 2, 3].map(i => xStart + 5 * i);
    const ys = xs.map(x => m * x + b);

    const bSign = b < 0 ? '-' : '+';
    const bAbs = Math.abs(b);

    const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;"><thead><tr><th style="${cell}">$x$</th><th style="${cell}">$${fn}(x)$</th></tr></thead><tbody>` +
      xs.map((x, i) => `<tr><td style="${cell}">$${x}$</td><td style="${cell}">$${fm(ys[i])}$</td></tr>`).join('') +
      `</tbody></table>`;

    // Use one row of the table for the substitution.
    const k = getRandomInt(0, 3);
    const x0 = xs[k];
    const y0 = ys[k];
    const mx0 = m * x0;
    const intro = `The table shows four values of $x$ and their corresponding values of $${fn}(x)$. There is a linear relationship between $x$ and $${fn}(x)$ that is defined by the equation`;

    if (getRandomElement([true, false])) {
      // Ask for the slope m.
      const moveB = b < 0 ? `Adding $${bAbs}$ to both sides` : `Subtracting $${bAbs}$ from both sides`;
      return {
        questionText: `${intro} $${fn}(x) = mx ${bSign} ${bAbs}$, where $m$ is a constant. What is the value of $m$? ${tableCode}`,
        figureCode: null,
        options: [],
        correctAnswer: m.toString(),
        explanation: `The correct answer is ${m}. Substitute a row of the table into $${fn}(x) = mx ${bSign} ${bAbs}$. Using $x = ${x0}$ and $${fn}(x) = ${fm(y0)}$ gives $${fm(y0)} = m(${x0}) ${bSign} ${bAbs}$. ${moveB} gives $${fm(mx0)} = ${x0}m$. Dividing both sides by $${x0}$ gives $m = \\frac{${fm(mx0)}}{${x0}} = ${m}$.`
      };
    }

    // Ask for the constant b.
    return {
      questionText: `${intro} $${fn}(x) = ${m}x + b$, where $b$ is a constant. What is the value of $b$? ${tableCode}`,
      figureCode: null,
      options: [],
      correctAnswer: b.toString(),
      explanation: `The correct answer is ${b}. Substitute a row of the table into $${fn}(x) = ${m}x + b$. Using $x = ${x0}$ and $${fn}(x) = ${fm(y0)}$ gives $${fm(y0)} = ${m}(${x0}) + b$, or $${fm(y0)} = ${fm(mx0)} + b$. Subtracting $${fm(mx0)}$ from both sides gives $b = ${fm(y0)} - ${fm(mx0)} = ${b}$.`
    };
  }
};
