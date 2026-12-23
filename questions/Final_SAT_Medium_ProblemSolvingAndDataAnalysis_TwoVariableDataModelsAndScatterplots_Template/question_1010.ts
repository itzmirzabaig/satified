import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1010
 *
 * ANALYSIS:
 * - Skill: Scatterplot and Line of Best Fit (Reading value from line)
 * - Issue Fixed: "No visible scatterplot". The previous code calculated points but failed to insert the SVG circle elements into the string.
 * - Fix: Added rendering logic for points and the line of best fit.
 *
 * REVIEW FIX (site question 1473):
 * - Before: always x = 25.5 on the line y = 35 - x, the wrong choices were the
 *   answer minus 1.5, minus 0.7 and plus 1.2 (no real slip, and 8.8 vs 9.5 is too
 *   close to tell apart on a grid of 1 unit), the explanation gave no reasons for
 *   the wrong choices and no way to find the value, the axes had no x or y names,
 *   and the data points were placed with Math.random noise.
 * - Now: the x window, the line (slope -1, -0.5, 0.5 or 1) and the x-value asked
 *   about change each draw; the predicted value is exact (a whole number or a
 *   half). Wrong choices are real slips: the actual y-values of the two data
 *   points next to the asked x-value, and the line's value one labeled interval
 *   (2 units) to the left or right. All choices are at least 1 apart, and the
 *   explanation reads the slope off two grid points of the line.
 */

const fmt = (v: number) => `${Math.round(v * 100) / 100}`;

export const generator_1010 = {
  metadata: {
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const yMin = 0, yMax = 16;
    const span = 14;

    let X0 = 20, m = -1, y0 = 15, T = 25.5, P = 9.5;
    let D1 = { x: 25, y: 11 }, D2 = { x: 26, y: 8 };
    let A = 7.5, aX = 27.5, side = 1;
    let pts: { x: number; y: number }[] = [];

    // Without this the answer was the middle value of the four choices about 93%
    // of the time (a giveaway), so the answer's rank among the choices is picked
    // first, evenly, and draws are repeated until it matches.
    const wantRank = getRandomInt(0, 3);
    for (let attempt = 0; attempt < 5000; attempt++) {
      X0 = [0, 10, 20, 30, 40][getRandomInt(0, 4)];
      m = [-1, -0.5, 0.5, 1][getRandomInt(0, 3)];
      if (m === -1) y0 = getRandomInt(14, 16);
      else if (m === 1) y0 = getRandomInt(0, 2);
      else if (m === -0.5) y0 = getRandomInt(10, 15);
      else y0 = getRandomInt(1, 6);
      const line = (x: number) => y0 + m * (x - X0);

      const steep = Math.abs(m) === 1;
      const t = getRandomInt(3, 10);
      T = X0 + t + (steep ? 0.5 : 0);
      P = line(T);
      const gap = steep ? 0.5 : 1; // neighbors of T
      const resid = () => (getRandomInt(0, 1) ? 1 : -1) * [1, 1.5, 2, 2.5, 3][getRandomInt(0, 4)];
      D1 = { x: T - gap, y: line(T - gap) + resid() };
      D2 = { x: T + gap, y: line(T + gap) + resid() };
      side = getRandomInt(0, 1) ? 1 : -1;
      aX = T + 2 * side;
      A = line(aX);

      const vals = [P, D1.y, D2.y, A];
      if (vals.some(v => v < 0.5 || v > yMax - 0.5)) continue;
      let spaced = true;
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (Math.abs(vals[i] - vals[j]) < 1) spaced = false;
      if (!spaced) continue;
      if (vals.filter(v => v < P).length !== wantRank && attempt < 4000) continue;

      // Other data points at whole-number x-values away from T, close to the line.
      const others: { x: number; y: number }[] = [];
      let ok = true;
      for (let x = X0 + 1; x <= X0 + span - 1; x++) {
        if (Math.abs(x - T) <= 1.5) continue;
        if (getRandomInt(1, 5) === 1) continue; // skip a few for a natural look
        const y = Math.round((line(x) + getRandomInt(-15, 15) / 10) * 10) / 10;
        if (y < 0.3 || y > yMax - 0.3) { ok = false; break; }
        others.push({ x, y });
      }
      if (!ok || others.length < 6) continue;
      pts = [...others, D1, D2].sort((p, q) => p.x - q.x);
      break;
    }

    const line = (x: number) => y0 + m * (x - X0);

    // Two grid points on the line for the explanation (whole-number coordinates).
    const xa = X0 + 2, xb = X0 + 12;
    const ya = line(xa), yb = line(xb);

    // ----- Figure -----
    const width = 420, height = 320;
    const margin = { top: 16, right: 20, bottom: 44, left: 46 };
    const gW = width - margin.left - margin.right;
    const gH = height - margin.top - margin.bottom;
    const xMin = X0, xMax = X0 + span;
    const mapX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * gW;
    const mapY = (y: number) => margin.top + gH - ((y - yMin) / (yMax - yMin)) * gH;

    let grid = '';
    for (let x = xMin; x <= xMax; x++) {
      const major = (x - xMin) % 2 === 0;
      grid += `<line x1="${mapX(x).toFixed(1)}" y1="${mapY(yMax).toFixed(1)}" x2="${mapX(x).toFixed(1)}" y2="${mapY(yMin).toFixed(1)}" stroke="currentColor" stroke-opacity="${major ? 0.25 : 0.1}" stroke-width="1"/>`;
      if (major) grid += `<text x="${mapX(x).toFixed(1)}" y="${(mapY(yMin) + 15).toFixed(1)}" text-anchor="middle" font-size="10" fill="currentColor">${x}</text>`;
    }
    for (let y = yMin; y <= yMax; y++) {
      const major = y % 2 === 0;
      grid += `<line x1="${mapX(xMin).toFixed(1)}" y1="${mapY(y).toFixed(1)}" x2="${mapX(xMax).toFixed(1)}" y2="${mapY(y).toFixed(1)}" stroke="currentColor" stroke-opacity="${major ? 0.25 : 0.1}" stroke-width="1"/>`;
      if (major) grid += `<text x="${(margin.left - 7).toFixed(1)}" y="${(mapY(y) + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="currentColor">${y}</text>`;
    }

    // Clip the line of best fit to the plotting box.
    let lx1 = xMin, lx2 = xMax;
    const xAtY = (y: number) => X0 + (y - y0) / m;
    const ends = [line(xMin), line(xMax)];
    if (ends[0] < yMin || ends[0] > yMax) lx1 = xAtY(ends[0] < yMin ? yMin : yMax);
    if (ends[1] < yMin || ends[1] > yMax) lx2 = xAtY(ends[1] < yMin ? yMin : yMax);
    const lineSVG = `<line x1="${mapX(lx1).toFixed(1)}" y1="${mapY(line(lx1)).toFixed(1)}" x2="${mapX(lx2).toFixed(1)}" y2="${mapY(line(lx2)).toFixed(1)}" stroke="currentColor" stroke-width="2"/>`;

    const dots = pts.map(p => `<circle cx="${mapX(p.x).toFixed(1)}" cy="${mapY(p.y).toFixed(1)}" r="3.5" fill="currentColor"/>`).join('');

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
  <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">
    ${grid}
    <line x1="${mapX(xMin).toFixed(1)}" y1="${mapY(yMin).toFixed(1)}" x2="${mapX(xMax).toFixed(1)}" y2="${mapY(yMin).toFixed(1)}" stroke="currentColor" stroke-width="1.5"/>
    <line x1="${mapX(xMin).toFixed(1)}" y1="${mapY(yMax).toFixed(1)}" x2="${mapX(xMin).toFixed(1)}" y2="${mapY(yMin).toFixed(1)}" stroke="currentColor" stroke-width="1.5"/>
    ${dots}
    ${lineSVG}
    <text x="${((mapX(xMin) + mapX(xMax)) / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">x</text>
    <text x="14" y="${((mapY(yMin) + mapY(yMax)) / 2).toFixed(1)}" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">y</text>
  </svg>
</div>`;

    // ----- Choices -----
    const optionsData = [
      { text: fmt(P), isCorrect: true, reason: '' },
      { text: fmt(D1.y), isCorrect: false, reason: `${fmt(D1.y)} is the actual $y$-value of the data point at $x = ${fmt(D1.x)}$, not the value predicted by the line of best fit` },
      { text: fmt(D2.y), isCorrect: false, reason: `${fmt(D2.y)} is the actual $y$-value of the data point at $x = ${fmt(D2.x)}$, not the value predicted by the line of best fit` },
      { text: fmt(A), isCorrect: false, reason: `${fmt(A)} is the value the line of best fit predicts at $x = ${fmt(aX)}$, which comes from reading the line one labeled interval (2 units) to the ${side > 0 ? 'right' : 'left'} of $x = ${fmt(T)}$` }
    ];
    const shuffled = shuffle(optionsData).map((o, i) => ({ ...o, letter: String.fromCharCode(65 + i) }));
    const correct = shuffled.find(o => o.isCorrect)!;
    const wrong = shuffled.filter(o => !o.isCorrect);

    const absM = Math.abs(m);
    const d = T - xa;
    const step = absM === 1 ? `${fmt(d)}` : `${fmt(absM)}(${fmt(d)})`;
    const calc = `${fmt(ya)} ${m < 0 ? '-' : '+'} ${step} = ${fmt(P)}`;
    const rise = yb - ya;

    const explanation = `Choice ${correct.letter} is correct. The $y$-value predicted by the line of best fit at $x = ${fmt(T)}$ is the $y$-coordinate of the point on the line where $x = ${fmt(T)}$. The line passes through the grid points $(${xa}, ${fmt(ya)})$ and $(${xb}, ${fmt(yb)})$, so its slope is $\\frac{${fmt(yb)} - ${fmt(ya)}}{${xb} - ${xa}} = \\frac{${fmt(rise)}}{10} = ${fmt(m)}$. Moving from $x = ${xa}$ to $x = ${fmt(T)}$ is a change of ${fmt(d)} in $x$, so the line's $y$-value ${m < 0 ? 'decreases' : 'increases'} by ${fmt(absM * d)}: $${calc}$. So the predicted $y$-value at $x = ${fmt(T)}$ is ${fmt(P)}. ${wrong.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The scatterplot shows the relationship between two variables, $x$ and $y$. A line of best fit for the data is also shown. At $x = ${fmt(T)}$, which of the following is closest to the $y$-value predicted by the line of best fit?`,
      figureCode,
      options: shuffled.map(o => ({ text: o.text })),
      correctAnswer: correct.text,
      explanation
    };
  }
};
