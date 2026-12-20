import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 696
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Finding a linear equation in standard form from a table]
 * - Distractor patterns: [Slope with the wrong sign, coefficients switched, constant not multiplied]
 * - Question type: [Multiple choice]
 * - Figure generation: [HTML table, plain numbers]
 */

export const generator_696 = {
  metadata: {
    id: "696",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  // Fixed: one wrong choice was just the x coefficient plus 6, no choice had a reason, the
  // equation was always multiplied by 3, the slope was always negative, the x values never
  // changed, and the explanation ran several equations together on one line. Now every wrong
  // choice is a real mistake and its reason gives a point of the table that it fails.
  generate: (): QuestionData => {
    // STEP 1: y = slope * x + intercept, then every term is multiplied by k.
    const slope = getRandomElement([1, -1]) * getRandomInt(2, 5);
    const intercept = getRandomElement([1, 1, -1]) * getRandomInt(11, 60);
    const k = getRandomInt(2, 4);
    const xVals = getRandomElement([[-6, -2, 2, 6], [-4, -1, 2, 5], [-3, -1, 1, 3], [1, 3, 5, 7], [2, 4, 6, 8], [-5, -2, 1, 4]]);
    const yVals = xVals.map(x => slope * x + intercept);
    // A y value of 0 showed "8 - 0" in the slope step and a 0 in the table; redraw instead.
    if (yVals.includes(0)) return generator_696.generate();

    // STEP 2: Table as plain HTML with currentColor borders.
    const th = 'style="border:1px solid currentColor;padding:8px 15px;text-align:center;font-style:italic;"';
    const td = 'style="border:1px solid currentColor;padding:8px 15px;text-align:center;"';
    const neg = (n: number) => String(n).replace('-', '\u2212'); // minus sign in plain HTML
    const rows = xVals.map((x, i) =>
      `<tr><td ${td}>${neg(x)}</td><td ${td}>${neg(yVals[i])}</td></tr>`
    ).join('');
    const tableHTML =
      `<div style="width:100%;max-width:240px;margin:0 auto;">` +
      `<table style="width:100%;border-collapse:collapse;font-family:sans-serif;">` +
      `<thead><tr style="background-color:rgba(127,127,127,0.12);"><th ${th}>x</th><th ${th}>y</th></tr></thead>` +
      `<tbody>${rows}</tbody>` +
      `</table>` +
      `</div>`;

    // STEP 3: Choices. Each one is a x + b y = c.
    const eq = (a: number, b: number, c: number) => `${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}y = ${c}`;
    const A = -slope * k;
    const C = intercept * k;
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    // Show that a choice fails for the first point of the table.
    const [x0, y0] = [xVals[0], yVals[0]];
    const fails = (a: number, b: number, c: number) =>
      `substituting $x = ${x0}$ and $y = ${y0}$ from the table gives $${a}(${x0}) ${b < 0 ? '-' : '+'} ${Math.abs(b)}(${y0}) = ${a * x0 + b * y0}$, not $${c}$`;

    const optionsData = [
      { text: `$${eq(A, k, C)}$`, isCorrect: true, reason: '' },
      { text: `$${eq(-A, k, C)}$`, isCorrect: false, reason: `its slope is $${-slope}$ instead of $${slope}$, and ${fails(-A, k, C)}` },
      { text: `$${eq(k, A, C)}$`, isCorrect: false, reason: `it switches the coefficients of $x$ and $y$, and ${fails(k, A, C)}` },
      { text: `$${eq(A, k, intercept)}$`, isCorrect: false, reason: `the right side was not multiplied by ${k}, and ${fails(A, k, intercept)}` }
    ];
    // A switched equation could still hold at the first point, so its reason would be false.
    if (k * x0 + A * y0 === C || -A * x0 + k * y0 === C) return generator_696.generate();

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const [x1, y1] = [xVals[1], yVals[1]];
    const constant = `${intercept < 0 ? '-' : '+'} ${Math.abs(intercept)}`;
    const product = slope * x1;

    return {
      questionText: `The table shows four values of $x$ and their corresponding values of $y$. There is a linear relationship between $x$ and $y$. Which of the following equations represents this relationship?`,
      figureCode: tableHTML,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. A linear relationship can be written as $y = mx + b$, where $m$ is the slope and $b$ is a constant. Using the points $(${x0}, ${y0})$ and $(${x1}, ${y1})$ from the table, the slope is $m = \\frac{${y1} - ${par(y0)}}{${x1} - ${par(x0)}} = \\frac{${y1 - y0}}{${x1 - x0}} = ${slope}$. Substituting $x = ${x1}$ and $y = ${y1}$ into $y = ${slope}x + b$ gives $${y1} = ${product} + b$, so $b = ${intercept}$. The equation is $y = ${slope}x ${constant}$. ${slope < 0 ? `Adding $${-slope}x$ to` : `Subtracting $${slope}x$ from`} both sides gives $${-slope}x + y = ${intercept}$, and multiplying both sides by ${k} gives $${eq(A, k, C)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
