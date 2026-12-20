import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1481
 *
 * ANALYSIS:
 * - Context: Linear function given as a table of (x, f(x)) values.
 * - Given: rows at x = 0, x1 and 2t for f(x) = m*x + b, where t is 3, 4 or 5 and x1 is t - 1
 *   or t + 1.
 * - Task: Find f(t), a value not listed in the table.
 * - Logic: read b from the x = 0 row, m from the two other rows, then evaluate.
 *
 * Distractors (each a real slip, recomputed from live m, b):
 *   - m*t       : left out the intercept b.
 *   - f(2t) / 2 : halved the listed value at x = 2t, as if f were proportional (b is even so
 *                 this is a whole number).
 *   - f(x1)     : read the nearby table row instead of evaluating at t.
 * A bounded redraw keeps all four values distinct and keeps f(x1) nonzero.
 */

export const generator_1481 = {
  metadata: {
    id: "1481",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: it always asked for f(3) from rows at x = 0, 2, 6 with a positive slope; one wrong
    // choice, f(4), was no real slip; reasons named no values; and the explanation printed
    // "2 - 0" and "11 - (5)". Now the target x (3, 4 or 5), the nearest listed row and the
    // signs of the slope and intercept vary, each wrong choice is a real slip whose reason starts
    // with its value, and the slope comes from the two nonzero rows.
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    let m = 0, b = 0, t = 0, x1 = 0, x2 = 0;
    let y0 = 0, y1 = 0, y2 = 0, answer = 0, dForgot = 0, dHalf = 0;
    let tries = 0;
    do {
      t = getRandomInt(3, 5);                                  // the x asked about
      x1 = Math.random() < 0.5 ? t - 1 : t + 1;               // listed row next to t
      x2 = 2 * t;                                              // listed row at twice t
      m = [-4, -3, -2, 2, 3, 4, 5][getRandomInt(0, 6)];        // slope
      b = [-8, -6, -4, -2, 2, 4, 6, 8][getRandomInt(0, 7)];    // even, nonzero intercept
      y0 = b;
      y1 = m * x1 + b;
      y2 = m * x2 + b;
      answer = m * t + b;          // correct: f(t)
      dForgot = m * t;             // left out the intercept
      dHalf = y2 / 2;              // halved f(2t), as if f were proportional
    } while (
      tries++ < 100 &&
      (y1 === 0 || new Set([answer, dForgot, dHalf, y1]).size !== 4)
    );

    const xVals = [0, x1, x2];
    const yVals = [y0, y1, y2];

    const tableHTML = `
      <table style="border-collapse: collapse; margin: 20px auto; min-width: 200px; font-family: sans-serif; border: 1px solid currentColor;">
        <thead>
          <tr style="background-color: rgba(0,0,0,0.05);">
            <th style="border: 1px solid currentColor; padding: 8px;">$x$</th>
            <th style="border: 1px solid currentColor; padding: 8px;">$f(x)$</th>
          </tr>
        </thead>
        <tbody>
          ${xVals.map((x, i) => `
            <tr>
              <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">$${x}$</td>
              <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">$${yVals[i]}$</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    const bSign = b < 0 ? '-' : '+';
    const bAbs = Math.abs(b);

    const optionsData = [
      { value: answer, isCorrect: true, reason: '' },
      { value: dForgot, isCorrect: false,
        reason: `$${dForgot}$ is $${m}(${t})$, the value of $${m}x$ alone at $x = ${t}$; it leaves out the $y$-intercept, $${b}$` },
      { value: dHalf, isCorrect: false,
        reason: `$${dHalf}$ is half of $f(${x2}) = ${y2}$, which assumes $f(${t})$ is half of $f(${x2})$ because $${t}$ is half of $${x2}$; that holds only when $f(0) = 0$, but $f(0) = ${b}$` },
      { value: y1, isCorrect: false,
        reason: `$${y1}$ is $f(${x1})$, the value in the table at $x = ${x1}$, not at $x = ${t}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: `$${opt.value}$`,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The table shows some values of $x$ and their corresponding values of $f(x)$ for the linear function $f$.

${tableHTML}

What is the value of $f(${t})$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. A linear function can be written as $f(x) = mx + b$, where $m$ is the slope and $b = f(0)$. The table gives $f(0) = ${y0}$, so $b = ${y0}$. Using the rows at $x = ${x1}$ and $x = ${x2}$, the slope is $m = \\frac{${y2} - ${par(y1)}}{${x2} - ${x1}} = \\frac{${y2 - y1}}{${x2 - x1}} = ${m}$. So $f(x) = ${m}x ${bSign} ${bAbs}$, and $f(${t}) = ${m}(${t}) ${bSign} ${bAbs} = ${m * t} ${bSign} ${bAbs} = ${answer}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
