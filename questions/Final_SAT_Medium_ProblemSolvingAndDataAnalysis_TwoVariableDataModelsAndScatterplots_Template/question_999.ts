import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 999
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x: 0-10, y: 1-10, slope: ~-0.9, intercept: ~9.4]
 * - Difficulty factors: [Identifying linear model from negative trend scatterplot]
 * - Distractor patterns: [A (swapped), B (swapped with negative), C (wrong sign on slope), D (correct)]
 * - Constraints: [Negative slope, positive intercept around 9]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Scatterplot with negative trend]
 */

export const generator_999 = {
  metadata: {
    id: "999",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the line of best fit could end below the x-axis (intercept 8 with slope -1.1
    // reaches -3 at x = 10), dots could land above the top of the grid (13 on an axis that
    // stopped at 12) or below 0, a slope of -1 printed as "1.0x", the explanation never worked
    // out the slope, and one reason only said the numbers were "in the wrong positions".
    // Now: the line runs from (0, b) to the grid point (10, b - k) and stays on the grid, the
    // dots scatter evenly on both sides of it inside the grid, a slope of -1 prints as "x",
    // and the explanation computes the slope from those two points.
    const XMAX = 10, YMAX = 14;
    const k = getRandomInt(5, 10);                 // the line falls k units from x = 0 to x = 10 (slope -0.5 to -1)
    const b = getRandomInt(Math.max(8, k + 2), 12); // y-intercept; b - k >= 2 keeps the line and every dot above the x-axis
    const end = b - k;
    const sStr = String(k / 10);                    // 0.7 ... 1.1, and 1 rather than 1.0
    const sx_ = k === 10 ? 'x' : `${sStr}x`;        // never print 1x or 1.0x

    // Data points at x = 1 ... 10, offsets in +/- pairs so the dots sit on both sides of the line.
    const mags = [0, 0, 0, 0, 0].map(() => [0.5, 1, 1.5][getRandomInt(0, 2)]);
    const offsets = shuffle([...mags, ...mags.map(m => -m)]);
    const points = offsets.map((o, i) => ({ x: i + 1, y: b - (k / 10) * (i + 1) + o }));

    // SVG drawn to true proportions
    const W = 440, H = 380, L = 44, R = 16, T = 16, Bm = 40;
    const sx = (x: number) => L + (x / XMAX) * (W - L - R);
    const sy = (y: number) => H - Bm - (y / YMAX) * (H - T - Bm);
    let grid = '';
    for (let v = 0; v <= XMAX; v++) {
      grid += `<line x1="${sx(v)}" y1="${sy(0)}" x2="${sx(v)}" y2="${sy(YMAX)}" stroke="currentColor" stroke-width="0.6" opacity="0.3"/>`;
      grid += `<text x="${sx(v)}" y="${sy(0) + 16}" text-anchor="middle" font-size="11" fill="currentColor">${v}</text>`;
    }
    for (let v = 0; v <= YMAX; v++) {
      const op = v % 2 === 0 ? 0.3 : 0.12;
      grid += `<line x1="${sx(0)}" y1="${sy(v)}" x2="${sx(XMAX)}" y2="${sy(v)}" stroke="currentColor" stroke-width="0.6" opacity="${op}"/>`;
      if (v % 2 === 0) {
        grid += `<text x="${sx(0) - 7}" y="${sy(v) + 4}" text-anchor="end" font-size="11" fill="currentColor">${v}</text>`;
      }
    }
    const lineSVG = `<line x1="${sx(0)}" y1="${sy(b)}" x2="${sx(XMAX)}" y2="${sy(end)}" stroke="currentColor" stroke-width="2"/>`;
    const dots = points.map(p => `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="3.6" fill="currentColor"/>`).join('');

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;" role="img" aria-label="Scatterplot of y against x with a decreasing line of best fit">
${grid}
<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(XMAX)}" y2="${sy(0)}" stroke="currentColor" stroke-width="1.5"/>
<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(YMAX)}" stroke="currentColor" stroke-width="1.5"/>
<text x="${sx(XMAX)}" y="${sy(0) + 32}" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">x</text>
<text x="${sx(0) - 30}" y="${sy(YMAX) + 4}" font-size="13" font-style="italic" fill="currentColor">y</text>
${dots}
${lineSVG}
</svg>
</div>`;

    const correctEquation = `y = ${b} - ${sx_}`;
    const wrongSignEquation = `y = ${b} + ${sx_}`;
    const swappedEquation = `y = ${sStr} + ${b}x`;
    const swappedNegEquation = `y = ${sStr} - ${b}x`;

    const optionsData = [
      { text: correctEquation, isCorrect: true, reason: '' },
      { text: wrongSignEquation, isCorrect: false, reason: `$${wrongSignEquation}$ has the correct $y$-intercept but a positive slope of ${sStr}, so its line rises as $x$ increases while the data fall` },
      { text: swappedEquation, isCorrect: false, reason: `$${swappedEquation}$ swaps the slope and the $y$-intercept: its line would start near $y = ${sStr}$ and rise ${b} units for each unit increase in $x$, while the data start near $y = ${b}$ and fall` },
      { text: swappedNegEquation, isCorrect: false, reason: `$${swappedNegEquation}$ uses ${b} as the slope and ${sStr} as the $y$-intercept, so its line would start near $y = ${sStr}$ and drop ${b} units for each unit increase in $x$, far below the data` }
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The data fall as $x$ increases, so a linear model for them has a negative slope. The line of best fit crosses the $y$-axis at $(0, ${b})$, so the $y$-intercept is ${b}, and it passes through the grid point $(10, ${end})$. Its slope is the change in $y$ divided by the change in $x$, which is 10: $\\frac{${end} - ${b}}{10} = \\frac{-${k}}{10} = -${sStr}$. So the model is $${correctEquation}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: "The scatterplot shows the relationship between two variables, $x$ and $y$, and a line of best fit for the data. Which of the following equations is the most appropriate linear model for the data shown?",
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
