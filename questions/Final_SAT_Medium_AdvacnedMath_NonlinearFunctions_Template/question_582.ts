import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 582
 *
 * ORIGINAL ANALYSIS:
 * - Type: Exponential function table evaluation
 * - Number ranges: base coefficient a in [2,5], shift b in [1,5]; x = 1,2,3
 *   giving y values in [11,43]
 * - Difficulty: Medium - choosing the exponential equation that fits a table
 * - Distractor patterns: line through the first two rows, coefficient and
 *   constant swapped, doubling from the first row
 * - Figure generation: HTML table showing (x, y) for x = 1, 2, 3
 */

export const generator_582 = {
  metadata: {
    id: "582",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: the stem gave the equation and asked for y when x = 3, but the
    // table already showed the row x = 3, so the answer could be read off the
    // table; the reasons named no values. Now (as in the original SAT item) the
    // student must find which equation relates y to x. Each wrong equation is
    // a real slip that matches some rows but fails one: the line through the
    // first two rows, the coefficient and constant swapped (a never equals b),
    // and assuming y doubles from the first row.
    // Coefficient and shift for y = a(2^x) + b
    const a = getRandomInt(2, 5);
    // b starts at 2 so the swapped choice never shows a coefficient of 1
    let b = getRandomInt(2, 6);
    while (b === a) b = getRandomInt(2, 6);

    // Table values for x = 1, 2, 3
    const y1 = a * Math.pow(2, 1) + b;
    const y2 = a * Math.pow(2, 2) + b;
    const y3 = a * Math.pow(2, 3) + b;

    // Build the table the stem refers to (encodes the actual values).
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;"><thead><tr><th style="border: 1px solid currentColor; padding: 8px;">$x$</th><th style="border: 1px solid currentColor; padding: 8px;">$y$</th></tr></thead><tbody><tr><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">1</td><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${y1}</td></tr><tr><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">2</td><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${y2}</td></tr><tr><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">3</td><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${y3}</td></tr></tbody></table>`;

    const questionText = `The table shows three values of $x$ and their corresponding values of $y$. Which of the following equations relates $y$ to $x$?`;

    const correctAnswer = `$y=${a}(2)^{x}+${b}$`;

    // Each wrong equation fits some rows of the table but not all of them.
    const lin = (x: number) => 2 * a * x + b;          // line through rows x = 1 and x = 2
    const swp = (x: number) => b * Math.pow(2, x) + a;  // coefficient and constant swapped
    const dbl = (x: number) => y1 * Math.pow(2, x - 1); // y doubles from the first row

    const optionsData = [
      { text: `$y=${2 * a}x+${b}$`, isCorrect: false, reason: `$y=${2 * a}x+${b}$ is the line through the first two rows, $(1, ${y1})$ and $(2, ${y2})$, but when $x=3$ it gives $${2 * a}(3)+${b}=${lin(3)}$, not ${y3}` },
      { text: `$y=${b}(2)^{x}+${a}$`, isCorrect: false, reason: `$y=${b}(2)^{x}+${a}$ swaps the coefficient and the constant, and when $x=1$ it gives $${b}(2)+${a}=${swp(1)}$, not ${y1}` },
      { text: `$y=${y1}(2)^{x-1}$`, isCorrect: false, reason: `$y=${y1}(2)^{x-1}$ assumes that $y$ doubles each time $x$ increases by 1, but when $x=2$ it gives $${y1}(2)=${dbl(2)}$, not ${y2}` },
      { text: correctAnswer, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. An equation relates $y$ to $x$ only if every row of the table makes it true. Substituting each value of $x$ into $y=${a}(2)^{x}+${b}$ gives $${a}(2)+${b}=${y1}$ when $x=1$, $${a}(2)^{2}+${b}=${y2}$ when $x=2$, and $${a}(2)^{3}+${b}=${y3}$ when $x=3$. These are the values of $y$ in the table. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};
