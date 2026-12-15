import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1446
 *
 * Ice cream sales d (dollars) against high temperature t (degrees Celsius), with a
 * line of best fit; choose the equation of the line.
 *
 * FIX (review of site question 982):
 * - The stem said "The scatterplot above".
 * - The explanation was a markdown numbered list with **bold** headings.
 * - Wrong choices had no reasons and were partly random (a random slope from 5 to 15,
 *   the intercept plus a random 200 to 300).
 * - The x-axis started at t = 8, so the intercept the explanation "read" at t = 0 was
 *   not on the graph.
 * Now the axes start at 0 with light gridlines so the intercept and two points on the
 * line can be read, every wrong choice is a real slip (slope and intercept swapped,
 * negative slope, run over rise), and the explanation is plain sentences.
 */

export const generator_1446 = {
  metadata: {
    id: "1446",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // 1. Line of best fit d = slope·t + intercept (intercept always larger than the
    //    slope, so swapping them gives a different equation).
    const slope = getRandomInt(25, 45);
    const intercept = getRandomInt(6, 20) * 10;   // 60 .. 200

    // Scatter points on 9 days with t = 10, 12, ..., 26 and small noise.
    const points: { x: number; y: number }[] = [];
    for (let t = 10; t <= 26; t += 2) {
      points.push({ x: t, y: slope * t + intercept + getRandomInt(-50, 50) });
    }

    // 2. SVG (axes from 0, true proportions, currentColor).
    const width = 460;
    const height = 320;
    const pad = { left: 62, right: 20, top: 16, bottom: 52 };
    const xMax = 30;
    const yMax = Math.ceil((slope * xMax + intercept + 60) / 200) * 200;

    const mapX = (x: number) => pad.left + (x / xMax) * (width - pad.left - pad.right);
    const mapY = (y: number) => height - pad.bottom - (y / yMax) * (height - pad.top - pad.bottom);
    const r = (v: number) => Math.round(v * 10) / 10;

    const grid: string[] = [];
    for (let x = 0; x <= xMax; x += 5) {
      grid.push(`<line x1="${r(mapX(x))}" y1="${r(mapY(0))}" x2="${r(mapX(x))}" y2="${r(mapY(yMax))}" stroke="currentColor" stroke-opacity="0.15" />`);
      grid.push(`<text x="${r(mapX(x))}" y="${r(mapY(0) + 18)}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`);
    }
    for (let y = 0; y <= yMax; y += 200) {
      grid.push(`<line x1="${r(mapX(0))}" y1="${r(mapY(y))}" x2="${r(mapX(xMax))}" y2="${r(mapY(y))}" stroke="currentColor" stroke-opacity="0.15" />`);
      grid.push(`<text x="${r(mapX(0) - 8)}" y="${r(mapY(y) + 4)}" text-anchor="end" font-size="12" fill="currentColor">${y.toLocaleString('en-US')}</text>`);
    }

    const pointsSvg = points.map(p =>
      `<circle cx="${r(mapX(p.x))}" cy="${r(mapY(p.y))}" r="3.5" fill="currentColor" />`
    ).join('');

    const lineSvg = `<line x1="${r(mapX(0))}" y1="${r(mapY(intercept))}" x2="${r(mapX(xMax))}" y2="${r(mapY(slope * xMax + intercept))}" stroke="currentColor" stroke-width="2" />`;

    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
<svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;" font-family="sans-serif">
${grid.join('\n')}
<line x1="${r(mapX(0))}" y1="${r(mapY(0))}" x2="${r(mapX(xMax))}" y2="${r(mapY(0))}" stroke="currentColor" stroke-width="1.5" />
<line x1="${r(mapX(0))}" y1="${r(mapY(0))}" x2="${r(mapX(0))}" y2="${r(mapY(yMax))}" stroke="currentColor" stroke-width="1.5" />
${lineSvg}
${pointsSvg}
<text x="${r((mapX(0) + mapX(xMax)) / 2)}" y="${height - 8}" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">High temperature (°C)</text>
<text x="16" y="${r((mapY(0) + mapY(yMax)) / 2)}" text-anchor="middle" transform="rotate(-90, 16, ${r((mapY(0) + mapY(yMax)) / 2)})" font-size="13" font-weight="bold" fill="currentColor">Sales (dollars)</text>
</svg>
</div>`;

    // 3. Options: the correct line and three real slips.
    const invSlope = (1 / slope).toFixed(2);  // 0.02 .. 0.04
    const d10 = slope * 10 + intercept;
    const d30 = slope * 30 + intercept;
    const fm = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}'); // comma inside math

    const optionsData = [
      { text: `$d = ${slope}t + ${intercept}$`, isCorrect: true, reason: '' },
      {
        text: `$d = ${intercept}t + ${slope}$`,
        isCorrect: false,
        reason: `$d = ${intercept}t + ${slope}$ swaps the slope and the intercept: the line meets the vertical axis near $d = ${intercept}$, not $${slope}$, and sales rise by about $${slope}$ dollars per degree, not $${intercept}$`
      },
      {
        text: `$d = -${slope}t + ${intercept}$`,
        isCorrect: false,
        reason: `$d = -${slope}t + ${intercept}$ has a negative slope, but the line rises from left to right, so the slope must be positive`
      },
      {
        text: `$d = ${invSlope}t + ${intercept}$`,
        isCorrect: false,
        reason: `$d = ${invSlope}t + ${intercept}$ uses a slope of about $1 \\div ${slope}$, which is the change in temperature divided by the change in sales (run over rise) instead of the change in sales divided by the change in temperature`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The line of best fit meets the vertical axis, where $t = 0$, at about $d = ${intercept}$, so the equation has the form $d = mt + ${intercept}$. The line also passes through about $(10, ${d10})$ and $(30, ${fm(d30)})$, so its slope is about $\\frac{${fm(d30)} - ${d10}}{30 - 10} = \\frac{${d30 - d10}}{20} = ${slope}$. An equation of the line is therefore $d = ${slope}t + ${intercept}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The scatterplot shows a company's ice cream sales $d$, in dollars, and the high temperature $t$, in degrees Celsius (°C), on ${points.length} different days. A line of best fit for the data is also shown. Which of the following could be an equation of the line of best fit?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
