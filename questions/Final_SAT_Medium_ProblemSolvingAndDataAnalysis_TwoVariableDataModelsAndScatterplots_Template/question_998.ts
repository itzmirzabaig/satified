import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 998
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x: 1-8, y: 2-14.5, slope: ~1.82]
 * - Difficulty factors: [Estimating slope from scatterplot]
 * - Distractor patterns: [0.2 (intercept), 0.7 (too flat), 1.8 (correct), 2.6 (too steep)]
 * - Constraints: [Slope around 1.8]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Scatterplot with positive trend]
 */

export const generator_998 = {
  metadata: {
    id: "998",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the line ran off the top of the grid for slope 2.0, every data point sat on or
    // above the line (noise was mostly positive, so it was not a line of best fit), the
    // intercept choice often printed as 0.0, and the wrong choices were the slope times 0.4 and
    // times 1.4 with reasons like "too flat", which are not student slips.
    // Now: the line passes through the grid points (0, b) and (5, b + rise), the dots scatter
    // evenly on both sides of it, the grid grows to fit the line, and each wrong choice is a
    // real misreading (run over rise, the y-intercept, or the y-value at x = 5 divided by 5).
    const XMAX = 10;
    let rise = 8, b = 2, slope = 1.6, recip = '', lazy = 0;
    for (let tries = 0; tries < 2000; tries++) {
      rise = getRandomInt(6, 9);          // change in y from x = 0 to x = 5
      b = getRandomInt(1, 4);             // y-intercept
      slope = rise / 5;                   // 1.2, 1.4, 1.6 or 1.8
      recip = (5 / rise).toFixed(1);      // run over rise, inverted ratio
      lazy = (b + rise) / 5;              // y at x = 5 divided by 5, intercept not subtracted
      const vals = [slope.toFixed(1), b.toFixed(1), recip, lazy.toFixed(1)];
      if (new Set(vals).size !== 4) continue;
      break;
    }
    const y5 = b + rise;
    const YMAX = Math.ceil((b + slope * XMAX + 1) / 2) * 2;

    // Data points: offsets come in +/- pairs so the dots sit evenly on both sides of the line.
    const xs = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 8).sort((p, q) => p - q);
    const mags = [0, 0, 0, 0].map(() => [0.5, 1, 1.5, 2][getRandomInt(0, 3)]);
    const offsets = shuffle([...mags, ...mags.map(m => -m)]);
    const points = xs.map((x, i) => ({ x, y: b + slope * x + offsets[i] }));

    // SVG drawn to true proportions
    const W = 440, H = 400, L = 44, R = 16, T = 16, Bm = 40;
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
    const lineSVG = `<line x1="${sx(0)}" y1="${sy(b)}" x2="${sx(XMAX)}" y2="${sy(b + slope * XMAX)}" stroke="currentColor" stroke-width="2"/>`;
    const dots = points.map(p => `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="3.6" fill="currentColor"/>`).join('');

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;" role="img" aria-label="Scatterplot of y against x with a line of best fit">
${grid}
<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(XMAX)}" y2="${sy(0)}" stroke="currentColor" stroke-width="1.5"/>
<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(YMAX)}" stroke="currentColor" stroke-width="1.5"/>
<text x="${sx(XMAX)}" y="${sy(0) + 32}" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">x</text>
<text x="${sx(0) - 30}" y="${sy(YMAX) + 4}" font-size="13" font-style="italic" fill="currentColor">y</text>
${dots}
${lineSVG}
</svg>
</div>`;

    const optionsData = [
      { text: slope.toFixed(1), isCorrect: true, reason: '' },
      { text: recip, isCorrect: false, reason: `${recip} is about $\\frac{5}{${rise}}$, the change in $x$ divided by the change in $y$, which inverts the slope` },
      { text: b.toFixed(1), isCorrect: false, reason: `${b.toFixed(1)} is the $y$-intercept of the line of best fit, where it crosses the $y$-axis, not its slope` },
      { text: lazy.toFixed(1), isCorrect: false, reason: `${lazy.toFixed(1)} is $\\frac{${y5}}{5}$, the $y$-value of the line at $x = 5$ divided by 5 without first subtracting the starting $y$-value of ${b}` }
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The line of best fit crosses the $y$-axis at $(0, ${b})$ and passes through the grid point $(5, ${y5})$. From $x = 0$ to $x = 5$, the change in $x$ is 5, so the slope is the change in $y$ divided by 5: $\\frac{${y5} - ${b}}{5} = \\frac{${rise}}{5} = ${slope.toFixed(1)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: "The scatterplot shows the relationship between two variables, $x$ and $y$, and a line of best fit for the data. Which of the following is closest to the slope of the line of best fit?",
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
