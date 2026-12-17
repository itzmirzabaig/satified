import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1447
 *
 * A scatterplot with a line of best fit y = b + mx. A new data set multiplies every
 * y-coordinate by k; which equation could be a line of best fit for the new data?
 * If y' = k·y, the new line is y' = k(b + mx) = kb + (km)x: both slope and intercept scale.
 *
 * FIX (review of site question 983):
 * - Slope and multiplier were any tenths, so the products were rounded but shown as
 *   exact (2.3 × 2.6 = 5.98 shown as "= 6.0"), and values showed a trailing ".0".
 * - The explanation was a markdown numbered list with **bold** headings.
 * - Wrong choices had no reasons.
 * - The figure used fixed blue colors and had no gridlines to read the line from.
 * Now the slope is a multiple of 0.5 and k is 1.5, 2, 2.5, 3 or 4, so every product is
 * exact (at most 2 decimals) and printed without trailing zeros; the explanation is
 * plain sentences with every wrong choice explained; the figure uses currentColor with
 * gridlines.
 */

export const generator_1447 = {
  metadata: {
    id: "1447",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // 1. Original line y = b + mx and multiplier k (all exact).
    let b = 0, m = 0, k = 0, newB = 0, newM = 0;
    do {
      b = getRandomInt(6, 15);
      m = getRandomElement([0.5, 1.5, 2, 2.5, 3]);
      k = getRandomElement([1.5, 2, 2.5, 3, 4]);
      newB = b * k;            // multiple of 0.5
      newM = m * k;            // multiple of 0.25
    } while (newM === 1);      // never print "1x"

    // Prints a number with no trailing zeros (7.50 -> 7.5, 26.0 -> 26).
    const num = (v: number) => String(Number(v.toFixed(2)));
    const term = (c: number) => (c === 1 ? 'x' : `${num(c)}x`);
    const eq = (i: number, s: number) => `$y = ${num(i)} + ${term(s)}$`;

    // Scatter points around the original line for x = 2, 4, ..., 18.
    const points: { x: number; y: number }[] = [];
    for (let x = 2; x <= 18; x += 2) {
      points.push({ x, y: m * x + b + getRandomInt(-3, 3) });
    }

    // 2. SVG with gridlines, true proportions, currentColor.
    const width = 460;
    const height = 320;
    const pad = { left: 52, right: 20, top: 16, bottom: 48 };
    const xMax = 20;
    const yMax = Math.ceil((m * xMax + b + 4) / 10) * 10;

    const mapX = (x: number) => pad.left + (x / xMax) * (width - pad.left - pad.right);
    const mapY = (y: number) => height - pad.bottom - (y / yMax) * (height - pad.top - pad.bottom);
    const r = (v: number) => Math.round(v * 10) / 10;

    const grid: string[] = [];
    for (let x = 0; x <= xMax; x += 2) {
      grid.push(`<line x1="${r(mapX(x))}" y1="${r(mapY(0))}" x2="${r(mapX(x))}" y2="${r(mapY(yMax))}" stroke="currentColor" stroke-opacity="0.15" />`);
      grid.push(`<text x="${r(mapX(x))}" y="${r(mapY(0) + 18)}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`);
    }
    for (let y = 0; y <= yMax; y += 5) {
      grid.push(`<line x1="${r(mapX(0))}" y1="${r(mapY(y))}" x2="${r(mapX(xMax))}" y2="${r(mapY(y))}" stroke="currentColor" stroke-opacity="0.15" />`);
      if (y % 10 === 0) {
        grid.push(`<text x="${r(mapX(0) - 8)}" y="${r(mapY(y) + 4)}" text-anchor="end" font-size="12" fill="currentColor">${y}</text>`);
      }
    }

    const pointsSvg = points.map(p =>
      `<circle cx="${r(mapX(p.x))}" cy="${r(mapY(p.y))}" r="3.5" fill="currentColor" />`
    ).join('');
    const lineSvg = `<line x1="${r(mapX(0))}" y1="${r(mapY(b))}" x2="${r(mapX(xMax))}" y2="${r(mapY(b + m * xMax))}" stroke="currentColor" stroke-width="2" />`;

    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
<svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;" font-family="sans-serif">
${grid.join('\n')}
<line x1="${r(mapX(0))}" y1="${r(mapY(0))}" x2="${r(mapX(xMax))}" y2="${r(mapY(0))}" stroke="currentColor" stroke-width="1.5" />
<line x1="${r(mapX(0))}" y1="${r(mapY(0))}" x2="${r(mapX(0))}" y2="${r(mapY(yMax))}" stroke="currentColor" stroke-width="1.5" />
${lineSvg}
${pointsSvg}
<text x="${r((mapX(0) + mapX(xMax)) / 2)}" y="${height - 6}" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">x</text>
<text x="16" y="${r((mapY(0) + mapY(yMax)) / 2)}" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">y</text>
</svg>
</div>`;

    // 3. Options: the correct line and three real slips.
    const optionsData = [
      { text: eq(newB, newM), isCorrect: true, reason: '' },
      {
        text: eq(newB, m),
        isCorrect: false,
        reason: `${eq(newB, m)} multiplies only the intercept by $${num(k)}$ and keeps the original slope $${num(m)}$, but every $y$-value on the line is multiplied by $${num(k)}$, so the slope also becomes $${num(k)} \\times ${num(m)} = ${num(newM)}$`
      },
      {
        text: eq(b, newM),
        isCorrect: false,
        reason: `${eq(b, newM)} multiplies only the slope by $${num(k)}$ and keeps the original intercept $${b}$, but the point where the line meets the $y$-axis also has its $y$-coordinate multiplied, giving $${num(k)} \\times ${b} = ${num(newB)}$`
      },
      {
        text: eq(b, m),
        isCorrect: false,
        reason: `${eq(b, m)} is the line of best fit for the original data; it does not apply the multiplication of every $y$-coordinate by $${num(k)}$`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The line of best fit for the original data passes through about $(0, ${b})$ and $(20, ${num(b + 20 * m)})$, so its $y$-intercept is about $${b}$ and its slope is about $\\frac{${num(b + 20 * m)} - ${b}}{20} = ${num(m)}$. An equation of this line is $y = ${b} + ${term(m)}$. Multiplying the $y$-coordinate of every data point by $${num(k)}$ multiplies every $y$-value on the line by $${num(k)}$, so a line of best fit for the new data is $y = ${num(k)}(${b} + ${term(m)})$. Since $${num(k)} \\times ${b} = ${num(newB)}$ and $${num(k)} \\times ${num(m)} = ${num(newM)}$, this is ${eq(newB, newM)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The scatterplot shows the relationship between two variables, $x$ and $y$. A line of best fit is shown. A new data set is created by multiplying the $y$-coordinate of each data point from the original data set by $${num(k)}$. Which of the following could be an equation of a line of best fit for the new data set?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
