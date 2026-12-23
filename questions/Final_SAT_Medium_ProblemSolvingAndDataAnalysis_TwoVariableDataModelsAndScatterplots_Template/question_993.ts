import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 993
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x-values: 0-4, y-values: 7-12.2, slope: approximately -1.1, intercept: 12.2]
 * - Difficulty factors: [Reading scatterplot data, calculating predicted values from line of best fit, finding differences]
 * - Distractor patterns: [1 (correct difference), 2 (larger difference), 5 (much larger), 12 (raw y-value)]
 * - Constraints: [Must have scatterplot with line of best fit, need point at x=1 with y≈12]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Generate scatter points and line with negative slope]
 *
 * Review fix: before, the y-axis started at 2 so no x-axis was drawn and the x labels floated
 * below the grid, the y labels were crowded, the points were a fixed blue, other points sat
 * right next to the one at x = 1, the line always fell, one wrong choice was just the answer
 * plus 3 ("overestimates the gap"), and the reasons named no values. Now the axes start at 0,
 * everything is in currentColor, the line rises or falls and crosses x = 1 on a grid line, the
 * points next to x = 1 hug the line, and the wrong choices are the point's y-coordinate, the
 * predicted value, and the gap at x = 3 (the wrong data point).
 */

export const generator_993 = {
  metadata: {
    id: "993",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const XMAX = 6, YMAX = 20;
    let slope = -1, predicted = 10, intercept = 11, d = 1, actualY = 11, e = 2, y3 = 0, line3 = 0;
    // Redraw until the line stays on the grid, every value is on the grid and the choices differ.
    for (let tries = 0; tries < 2000; tries++) {
      slope = getRandomElement([-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2]);
      predicted = getRandomInt(3, 17); // line value at x = 1, a whole number
      intercept = predicted - slope;
      d = getRandomInt(1, 3) * (Math.random() < 0.5 ? -1 : 1); // point at x = 1 is d above the line
      actualY = predicted + d;
      line3 = predicted + 2 * slope; // line value at x = 3, a whole number
      e = getRandomInt(1, 4) * (Math.random() < 0.5 ? -1 : 1); // decoy point at x = 3
      y3 = line3 + e;
      const yAt0 = intercept, yAt6 = intercept + slope * XMAX;
      if (yAt0 < 0.5 || yAt0 > YMAX - 0.5 || yAt6 < 0.5 || yAt6 > YMAX - 0.5) continue;
      if (actualY < 1 || actualY > YMAX - 1 || y3 < 1 || y3 > YMAX - 1) continue;
      const vals = [Math.abs(d), actualY, predicted, Math.abs(e)];
      if (new Set(vals).size !== 4) continue;
      break;
    }
    const yAt = (x: number) => intercept + slope * x;

    // STEP 2: data points. The ones at x = 1 and x = 3 sit whole units off the line; the points
    // half a unit on either side of them hug the line so the point at x = 1 is easy to find.
    const points: { x: number; y: number }[] = [{ x: 1, y: actualY }, { x: 3, y: y3 }];
    for (let k = 0; k <= 11; k++) {
      const x = k / 2;
      if (x === 1 || x === 3 || Math.random() < 0.3) continue;
      const near = Math.abs(x - 1) === 0.5 || Math.abs(x - 3) === 0.5;
      const spread = near ? 0.5 : 1.2;
      const y = Math.round((yAt(x) + (Math.random() * 2 - 1) * spread) * 10) / 10;
      if (y < 0.4 || y > YMAX - 0.4) continue;
      points.push({ x, y });
    }

    // STEP 3: SVG drawn to true proportions, in currentColor
    const W = 440, H = 420, L = 40, R = 16, T = 16, B = 40;
    const sx = (x: number) => L + (x / XMAX) * (W - L - R);
    const sy = (y: number) => H - B - (y / YMAX) * (H - T - B);
    let grid = '';
    for (let v = 0; v <= XMAX * 2; v++) {
      const x = v / 2;
      grid += `<line x1="${sx(x)}" y1="${sy(0)}" x2="${sx(x)}" y2="${sy(YMAX)}" stroke="currentColor" stroke-width="0.6" opacity="${v % 2 === 0 ? 0.3 : 0.12}"/>`;
      if (v % 2 === 0) grid += `<text x="${sx(x)}" y="${sy(0) + 16}" text-anchor="middle" font-size="11" fill="currentColor">${x}</text>`;
    }
    for (let v = 0; v <= YMAX; v++) {
      grid += `<line x1="${sx(0)}" y1="${sy(v)}" x2="${sx(XMAX)}" y2="${sy(v)}" stroke="currentColor" stroke-width="0.6" opacity="${v % 2 === 0 ? 0.3 : 0.12}"/>`;
      if (v % 2 === 0 && v > 0) grid += `<text x="${sx(0) - 7}" y="${sy(v) + 4}" text-anchor="end" font-size="11" fill="currentColor">${v}</text>`;
    }
    const lineSVG = `<line x1="${sx(0)}" y1="${sy(yAt(0))}" x2="${sx(XMAX)}" y2="${sy(yAt(XMAX))}" stroke="currentColor" stroke-width="2"/>`;
    const dots = points.map(p => `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="3.8" fill="currentColor"/>`).join('');

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;" role="img" aria-label="Scatterplot of y against x with a line of best fit">
${grid}
<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(XMAX)}" y2="${sy(0)}" stroke="currentColor" stroke-width="1.5"/>
<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(YMAX)}" stroke="currentColor" stroke-width="1.5"/>
<text x="${sx(XMAX)}" y="${sy(0) + 32}" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">x</text>
<text x="${sx(0) - 28}" y="${sy(YMAX) + 4}" font-size="13" font-style="italic" fill="currentColor">y</text>
${dots}
${lineSVG}
</svg>
</div>`;

    // STEP 4: choices
    const gap = Math.abs(d);
    const gap3 = Math.abs(e);
    const optionsData = [
      { text: `${gap}`, isCorrect: true, reason: '' },
      { text: `${actualY}`, isCorrect: false, reason: `${actualY} is the $y$-coordinate of the data point with $x = 1$, not its difference from the predicted value` },
      { text: `${predicted}`, isCorrect: false, reason: `${predicted} is the $y$-value predicted by the line of best fit at $x = 1$, not the difference` },
      { text: `${gap3}`, isCorrect: false, reason: `${gap3} is the difference between the data point and the line of best fit at $x = 3$, not at $x = 1$` }
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const big = Math.max(actualY, predicted), small = Math.min(actualY, predicted);
    const explanation = `Choice ${correctOption.letter} is correct. The data point with $x = 1$ has a $y$-coordinate of ${actualY}. At $x = 1$, the line of best fit crosses the grid line $y = ${predicted}$, so the predicted $y$-value is ${predicted}. The data point is ${d > 0 ? 'above' : 'below'} the line, and the difference is $${big} - ${small} = ${gap}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: "The scatterplot shows the relationship between two variables, $x$ and $y$. A line of best fit for the data is also shown. Which of the following is closest to the difference between the $y$-coordinate of the data point with $x = 1$ and the $y$-value predicted by the line of best fit at $x = 1$?",
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
