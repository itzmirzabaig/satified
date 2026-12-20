import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 687
 * 
 * FIXES:
 * - Removed the graph (figureCode) as requested.
 * - Created a properly styled HTML table with borders for the question text.
 * - Logic: Given points (-6, n+2A), (-3, n+A), (0, n). Calculate slope.
 *   Slope = (n - (n+A)) / (0 - (-3)) = -A / 3.
 *
 * FIXED (table displayed as raw HTML source in the question):
 * - The table HTML was embedded inside questionText, but the question-text
 *   pipeline renders text and LaTeX only — it does not interpret HTML — so
 *   the <table> markup showed literally as "style=..." source text. The
 *   table now lives in figureCode, the pipeline's HTML channel (the same
 *   place as every working table question: Q487, Q411, Q1206). Cells use
 *   plain HTML (italic headers) instead of $...$ so the table does not
 *   depend on LaTeX rendering inside figureCode.
 *
 * FIXED (options had no $...$ delimiters): the four fraction options would
 * have displayed raw \frac source. Wrapped in $...$ (same fix as
 * Q1470/Q1455/Q1472/Q586/Q1473).
 */
export const generator_687 = {
  metadata: {
    id: "687",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  // Fixed: the stem said "the table below", the explanation broke into lines with no reason for
  // any wrong choice, one wrong choice, (2n - c)/3, was not a real slip, slopes such as -42/3 were
  // shown unreduced, and the x values (-6, -3, 0) and the negative sign of the slope never changed.
  // Now the stem says "The table shows", the x values, the step between them and the sign of the
  // slope vary, every fraction is reduced, the fourth choice is a real slip (change in y between
  // neighboring rows over the change in x across the whole table), and each wrong choice has a
  // reason that names its value.
  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    // Reduced fraction p/q as TeX with the sign in front; whole numbers stay whole.
    const fracTex = (p: number, q: number) => {
      const g = gcd(Math.abs(p), Math.abs(q));
      let a = p / g, b = q / g;
      if (b < 0) { a = -a; b = -b; }
      if (b === 1) return `${a}`;
      return `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${b}}`;
    };

    // 1. Math Setup: x goes x0, x0 + h, x0 + 2h and y goes n + 2c, n + c, n,
    //    so the slope is -c/h. gcd(|c|, h) = 1 keeps -c/h a reduced, non-whole fraction.
    let h = 3, c = 40;
    do {
      h = getRandomInt(2, 5);
      c = getRandomInt(20, 99) * (getRandomInt(0, 1) === 1 ? 1 : -1);
    } while (gcd(Math.abs(c), h) !== 1);
    // The last x value, x0 + 2h, may or may not be 0. The middle x value is never 0, so the
    // explanation never shows a "- 0" step.
    const x0 = getRandomElement([-4, -3, -2, 0, 1]) * h;
    const xs = [x0, x0 + h, x0 + 2 * h];
    const yCell = (k: number) => (k === 0 ? `<i>n</i>` : `<i>n</i> ${k < 0 ? '-' : '+'} ${Math.abs(k)}`);
    const yTex = (k: number) => (k === 0 ? `n` : `n ${k < 0 ? '-' : '+'} ${Math.abs(k)}`);
    const paren = (v: number) => (v < 0 ? `(${v})` : `${v}`);

    // 2. Table: figureCode is the HTML channel. Plain HTML styling (no
    //    LaTeX dependencies): italic headers via font-style, data cells text.
    const th = 'style="border:1px solid currentColor;padding:8px 15px;text-align:center;font-style:italic;"';
    const td = 'style="border:1px solid currentColor;padding:8px 15px;text-align:center;"';
    const tableHTML =
      `<div style="width:100%;max-width:240px;margin:0 auto;">` +
      `<table style="width:100%;border-collapse:collapse;font-family:sans-serif;">` +
      `<thead>` +
      `<tr style="background-color:rgba(0,0,0,0.05);">` +
      `<th ${th}>x</th>` +
      `<th ${th}>y</th>` +
      `</tr>` +
      `</thead>` +
      `<tbody>` +
      `<tr><td ${td}>${xs[0]}</td><td ${td}>${yCell(2 * c)}</td></tr>` +
      `<tr><td ${td}>${xs[1]}</td><td ${td}>${yCell(c)}</td></tr>` +
      `<tr><td ${td}>${xs[2]}</td><td ${td}>${yCell(0)}</td></tr>` +
      `</tbody>` +
      `</table>` +
      `</div>`;

    // 3. Options: wrapped in $...$ so they render as math. With |c| >= 20 > h,
    //    the four values -c/h, -h/c, c/h and -c/(2h) are always different.
    const correct = fracTex(-c, h);
    const recip = fracTex(-h, c);      // change in x over change in y
    const opposite = fracTex(c, h);    // subtracted y and x values in opposite orders
    const wideDx = fracTex(-c, 2 * h); // change in y for one step over change in x for two steps
    const absC = Math.abs(c);

    const optionsData = [
      { text: `$${correct}$`, isCorrect: true, reason: '' },
      { text: `$${recip}$`, isCorrect: false, reason: `$${recip}$ is the change in $x$ divided by the change in $y$, which is the reciprocal of the slope` },
      { text: `$${opposite}$`, isCorrect: false, reason: `$${opposite}$ has the wrong sign, which comes from subtracting the $y$-values and the $x$-values in opposite orders` },
      { text: `$${wideDx}$`, isCorrect: false, reason: `$${wideDx}$ divides the change in $y$ between two neighboring rows, $${absC}$, by the change in $x$ from the first row to the last row, $${2 * h}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // -c/h is already reduced, so the slope step only moves a leading minus sign out front.
    const rawStep = `\\frac{${-c}}{${h}}`;
    const slopeStep = c > 0 ? `${rawStep} = ${correct}` : rawStep;

    return {
      questionText: `The table shows three values of $x$ and their corresponding values of $y$, where $n$ is a constant, for a linear relationship between $x$ and $y$. What is the slope of the line that represents this relationship in the $xy$-plane?`,
      figureCode: tableHTML,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The slope $m$ of a line through the points $(x_1, y_1)$ and $(x_2, y_2)$ is $m = \\frac{y_2 - y_1}{x_2 - x_1}$. Using the points $(${xs[1]}, ${yTex(c)})$ and $(${xs[2]}, n)$ from the table gives $m = \\frac{n - (${yTex(c)})}{${xs[2]} - ${paren(xs[1])}} = ${slopeStep}$. The constant $n$ cancels, so the slope does not depend on its value. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
