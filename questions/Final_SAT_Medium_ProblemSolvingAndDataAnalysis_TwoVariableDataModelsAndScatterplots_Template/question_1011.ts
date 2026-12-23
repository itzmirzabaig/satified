import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1011
 *
 * ANALYSIS:
 * - Skill: Scatterplot and Line of Best Fit (Prediction)
 *
 * Review fix: before, the line always had slope -1 and was drawn off the bottom of the grid
 * (clipped past the x-axis), the points near the answer were squashed to y = 0, the answer was
 * always between 1 and 3, the choices were the answer plus or minus 0.7, 1.3 or 1.6 (values
 * nobody could tell apart on the graph, one even negative), there were no wrong choice reasons,
 * and the explanation just restated the answer. Now the slope, intercept and x-value vary, the
 * x-axis runs 0 to 10 so the line spans the grid, the line is clipped to the grid, the
 * prediction lands on a grid line, and each wrong choice is a real misreading (the data point
 * at that x, the y-intercept, the line one grid line to the right).
 */

export const generator_1011 = {
  metadata: {
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const XMAX = 10, YMAX = 20; // x from 0 to 10, y from 0 to 20
    // The line rises (or falls) `rise` units for every `run` units to the right.
    let rise = 1, run = 1, slope = 1, intercept = 0, targetX = 0, predicted = 0, pointY = 0, nextY = 0;
    // Redraw until the line spans most of the grid, every value is on the grid and all four
    // choices differ.
    for (let tries = 0; tries < 2000; tries++) {
      const pick = [[1, 1], [3, 2], [2, 1]][getRandomInt(0, 2)];
      rise = pick[0] * (Math.random() < 0.5 ? -1 : 1);
      run = pick[1];
      slope = rise / run;
      intercept = getRandomInt(1, 19);
      targetX = getRandomInt(2, 8);
      if (targetX % run !== 0) continue;
      predicted = intercept + slope * targetX;
      nextY = intercept + slope * (targetX + 1);
      const off = getRandomInt(2, 3) * (Math.random() < 0.5 ? -1 : 1);
      pointY = predicted + off;
      const end = intercept + slope * 8;
      if (end < 0.5 || end > YMAX - 0.5) continue; // line stays on the grid from x = 0 to 8
      const vals = [predicted, pointY, intercept, nextY];
      if (!vals.every(v => v >= 1 && v <= YMAX - 1 && Number.isInteger(v))) continue;
      if (new Set(vals).size !== 4) continue;
      break;
    }

    // STEP 2: scatter points close to the line, plus the one point at x = targetX that sits
    // visibly off the line (a student who reads that point instead of the line picks its y).
    const points: { x: number; y: number }[] = [{ x: targetX, y: pointY }];
    for (let k = 1; k <= 19; k++) {
      const x = k / 2;
      if (x === targetX || Math.random() < 0.3) continue;
      const lineY = intercept + slope * x;
      const y = Math.round((lineY + (Math.random() * 2.4 - 1.2)) * 10) / 10;
      if (y < 0.4 || y > YMAX - 0.4) continue;
      if (Math.abs(x - targetX) <= 0.5 && Math.abs(y - lineY) > 0.8) continue; // keep the reading clear
      points.push({ x, y });
    }

    // STEP 3: SVG drawn to true proportions
    const W = 440, H = 400, L = 44, R = 16, T = 16, B = 40;
    const sx = (x: number) => L + (x / XMAX) * (W - L - R);
    const sy = (y: number) => H - B - (y / YMAX) * (H - T - B);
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
    // Clip the line of best fit to the grid: keep the part with 0 <= y <= 20.
    const yAt = (x: number) => intercept + slope * x;
    const xAt = (y: number) => (y - intercept) / slope;
    let xb = XMAX;
    if (yAt(xb) > YMAX) xb = xAt(YMAX);
    if (yAt(xb) < 0) xb = xAt(0);
    const lineSVG = `<line x1="${sx(0)}" y1="${sy(yAt(0))}" x2="${sx(xb)}" y2="${sy(yAt(xb))}" stroke="currentColor" stroke-width="2"/>`;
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

    // STEP 4: choices, each wrong one a real misreading
    const optionsData = [
      { text: `${predicted}`, isCorrect: true, reason: '' },
      { text: `${pointY}`, isCorrect: false, reason: `${pointY} is the $y$-value of the data point at $x = ${targetX}$, not the value predicted by the line of best fit` },
      { text: `${intercept}`, isCorrect: false, reason: `${intercept} is the $y$-intercept of the line of best fit, the predicted value at $x = 0$ rather than at $x = ${targetX}$` },
      { text: `${nextY}`, isCorrect: false, reason: `${nextY} is the value of the line of best fit at $x = ${targetX + 1}$, one grid line too far to the right` }
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const dir = rise > 0 ? 'rises' : 'falls';
    const riseAbs = Math.abs(rise);
    const per = run === 1 ? 'for each unit to the right' : `for every ${run} units to the right`;
    const steps = targetX / run;
    const change = riseAbs * steps;
    const stepText = steps === 1 ? 'there is 1 such step' : `there are ${steps} such steps`;
    const explanation = `Choice ${correctOption.letter} is correct. Start at $x = ${targetX}$ on the $x$-axis, move straight up or down to the line of best fit, and read across to the $y$-axis: the line is at $y = ${predicted}$ there. As a check, the line crosses the $y$-axis at $(0, ${intercept})$ and ${dir} ${riseAbs} ${riseAbs === 1 ? 'unit' : 'units'} ${per}. From $x = 0$ to $x = ${targetX}$ ${stepText}, so the line ${dir} $${steps} \\times ${riseAbs} = ${change}$ units, to $y = ${intercept} ${rise > 0 ? '+' : '-'} ${change} = ${predicted}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The scatterplot shows the relationship between two variables, $x$ and $y$. A line of best fit for the data is also shown. At $x = ${targetX}$, which of the following is closest to the $y$-value predicted by the line of best fit?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
