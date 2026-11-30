import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1206
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Functions
 * - Format: Table.
 * - Logic: Find x-intercept from linear data.
 * - The figure is the table only (the graph was removed per an earlier review).
 */

export const generator_1206 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the stem said "the table above", the explanation used bold numbered
    // headings with no reasons for the wrong choices, the x-intercept was always
    // negative, and the table could show the y-intercept outright.
    let m = 0, xInt = 0, x1 = 0, x2 = 0;
    do {
      m = getRandomElement([2, 3, 4, 5, -2, -3, -4, -5]);
      xInt = getRandomElement([-8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8]);
      x1 = xInt - getRandomInt(2, 5);
      x2 = xInt + getRandomInt(2, 5);
      // |m| != |xInt| keeps the slope choice different from the two intercept choices.
    } while (Math.abs(m) === Math.abs(xInt) || x1 === 0 || x2 === 0);

    const b = -m * xInt;
    const y1 = m * (x1 - xInt);
    const y2 = m * (x2 - xInt);

    const signed = (n: number) => (n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`);
    // Only negative numbers need parentheses when they are subtracted.
    const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    const optionsData = [
      { text: `$(${xInt}, 0)$`, isCorrect: true, reason: '' },
      { text: `$(0, ${b})$`, isCorrect: false, reason: `$(0, ${b})$ is the $y$-intercept of the graph, where $x=0$` },
      { text: `$(${m}, 0)$`, isCorrect: false, reason: `$(${m}, 0)$ uses the slope of the line, $${m}$, as the $x$-coordinate` },
      { text: `$(${-xInt}, 0)$`, isCorrect: false, reason: `$(${-xInt}, 0)$ comes from a sign error when solving $0 = ${m}x ${signed(b)}$, leaving $${b}$ on the other side instead of $${-b}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // Borders only, transparent background, centered
    const tableHTML = `
      <table style="border-collapse: collapse; margin: 0 auto 20px auto; text-align: center; font-size: 0.9em;">
        <thead>
          <tr>
            <th style="border: 1px solid currentColor; padding: 6px 20px;">$x$</th>
            <th style="border: 1px solid currentColor; padding: 6px 20px;">$f(x)$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="border: 1px solid currentColor; padding: 6px 20px;">$${x1}$</td>
            <td style="border: 1px solid currentColor; padding: 6px 20px;">$${y1}$</td>
          </tr>
          <tr>
            <td style="border: 1px solid currentColor; padding: 6px 20px;">$${x2}$</td>
            <td style="border: 1px solid currentColor; padding: 6px 20px;">$${y2}$</td>
          </tr>
        </tbody>
      </table>
    `;

    return {
      questionText: `The table shows some values of $x$ and their corresponding values $f(x)$ for the linear function $f$. What is the $x$-intercept of the graph of $y=f(x)$ in the $xy$-plane?`,
      figureCode: tableHTML,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The table gives the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$, so the slope of the line is $\\frac{${y2} - ${paren(y1)}}{${x2} - ${paren(x1)}} = \\frac{${y2 - y1}}{${x2 - x1}} = ${m}$. Therefore, $f(x) = ${m}x + b$ for some constant $b$. Substituting the point $(${x2}, ${y2})$ gives $${y2} = ${m}(${x2}) + b$, or $${y2} = ${m * x2} + b$, so $b = ${b}$ and $f(x) = ${m}x ${signed(b)}$. The $x$-intercept is the point where $f(x) = 0$. Setting $0 = ${m}x ${signed(b)}$ gives $${m}x = ${-b}$, so $x = ${xInt}$. The $x$-intercept is $(${xInt}, 0)$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
