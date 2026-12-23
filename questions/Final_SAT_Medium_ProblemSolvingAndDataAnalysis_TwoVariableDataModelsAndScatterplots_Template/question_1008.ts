import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1008
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x-values: 0.5-9.3, y-values: 0.9-10, line: y=x]
 * - Difficulty factors: [Counting points above line of best fit]
 * - Distractor patterns: [3, 4, 6 (correct), 7]
 * - Constraints: [Line y=x, count points where actual y > predicted y]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Scatterplot with y=x line]
 *
 * REVIEW FIX (site question 1471):
 * - Before: the stem never said a scatterplot or a line of best fit was shown
 *   ("the 10 data points" came from nowhere), the plot was the same ten points
 *   every draw so the answer was always 6, one "above" point sat only 0.2 units
 *   over the line (hard to judge by eye), and the wrong choices were answer
 *   minus 3, minus 2, plus 1 with one shared reason ("they miscount").
 * - Now: the line of best fit is drawn from a small set of lines, the number of
 *   data points (9 to 12), the number above the line (3 to 9) and on it (1 or 2)
 *   change each draw, every point
 *   off the line is at least 0.8 units above or below it, and each wrong choice
 *   is a real slip: counting the points on the line too, counting the points
 *   below the line, or counting the points below or on the line.
 */

type Pt = { x: number; y: number; kind: 'above' | 'on' | 'below' };

export const generator_1008 = {
  metadata: {
    id: "1008",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Number of data points also varies (9 to 12) so the answer is not stuck
    // on the few values that 10 points allow.
    const N = getRandomInt(9, 12);
    const yMin = 0, yMax = 13;
    const lines = [
      { m: 1, b: 0 },
      { m: 0.8, b: 1 },
      { m: 0.6, b: 2 },
      { m: 0.5, b: 3 },
      { m: 0.7, b: 1.5 }
    ];

    let line = lines[0];
    let pts: Pt[] = [];
    let k = 0; // points above the line (the answer)
    let m = 0; // points on the line
    for (let attempt = 0; attempt < 500; attempt++) {
      line = lines[getRandomInt(0, lines.length - 1)];
      k = getRandomInt(3, N - 3);
      m = getRandomInt(1, 2);
      // The four choices k, k + m, N - k - m, N - k must differ.
      const vals = [k, k + m, N - k - m, N - k];
      if (new Set(vals).size !== 4) continue;

      const kinds: Pt['kind'][] = shuffle([
        ...Array(k).fill('above'),
        ...Array(m).fill('on'),
        ...Array(N - k - m).fill('below')
      ]) as Pt['kind'][];

      let ok = true;
      pts = [];
      for (let i = 0; i < N; i++) {
        const x = i + getRandomInt(2, 8) / 10; // one point in each unit column
        const pred = line.m * x + line.b;
        let y = pred;
        if (kinds[i] !== 'on') {
          const sign = kinds[i] === 'above' ? 1 : -1;
          let placed = false;
          for (let t = 0; t < 20 && !placed; t++) {
            const d = getRandomInt(8, 24) / 10;
            const cand = Math.round((pred + sign * d) * 10) / 10;
            if (cand >= 0.3 && cand <= yMax - 0.3 && Math.abs(cand - pred) >= 0.8) {
              y = cand;
              placed = true;
            }
          }
          if (!placed) { ok = false; break; }
        }
        pts.push({ x, y, kind: kinds[i] });
      }
      if (!ok) continue;
      // Live recount from the plotted coordinates.
      const above = pts.filter(p => p.y > line.m * p.x + line.b + 1e-9).length;
      const on = pts.filter(p => Math.abs(p.y - (line.m * p.x + line.b)) < 1e-9).length;
      if (above !== k || on !== m) continue;
      break;
    }
    const below = N - k - m;

    // Figure: hand made SVG scatterplot with the line of best fit.
    const width = 400;
    const height = 300;
    const margin = { top: 20, right: 20, bottom: 40, left: 44 };
    const graphW = width - margin.left - margin.right;
    const graphH = height - margin.top - margin.bottom;
    const xMin = 0, xMax = N;
    const mapX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * graphW;
    const mapY = (y: number) => margin.top + graphH - ((y - yMin) / (yMax - yMin)) * graphH;

    let gridX = '';
    for (let v = 1; v <= N; v += 1) {
      const x = mapX(v);
      gridX += `<line x1="${x.toFixed(1)}" y1="${mapY(yMax).toFixed(1)}" x2="${x.toFixed(1)}" y2="${mapY(yMin).toFixed(1)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      gridX += `<text x="${x.toFixed(1)}" y="${(height - margin.bottom + 15)}" text-anchor="middle" font-size="9" fill="currentColor">${v}</text>`;
    }
    let gridY = '';
    for (let v = 1; v <= yMax; v += 1) {
      const y = mapY(v);
      gridY += `<line x1="${mapX(xMin).toFixed(1)}" y1="${y.toFixed(1)}" x2="${mapX(xMax).toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      gridY += `<text x="${(margin.left - 8)}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="currentColor">${v}</text>`;
    }

    const lineY1 = mapY(line.m * xMin + line.b);
    const lineY2 = mapY(line.m * xMax + line.b);
    const circles = pts.map((p) =>
      `<circle cx="${mapX(p.x).toFixed(1)}" cy="${mapY(p.y).toFixed(1)}" r="4" fill="#3b82f6" stroke="white" stroke-width="1.5"/>`
    ).join('');

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
      <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">
        <rect width="${width}" height="${height}" fill="transparent"/>
        ${gridX}
        ${gridY}
        <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${height - margin.bottom}" stroke="currentColor" stroke-width="1.5"/>
        <line x1="${margin.left}" y1="${height - margin.bottom}" x2="${width - margin.right}" y2="${height - margin.bottom}" stroke="currentColor" stroke-width="1.5"/>
        <text x="${margin.left - 8}" y="${height - margin.bottom + 15}" text-anchor="end" font-size="9" fill="currentColor">0</text>
        <line x1="${mapX(xMin).toFixed(1)}" y1="${lineY1.toFixed(1)}" x2="${mapX(xMax).toFixed(1)}" y2="${lineY2.toFixed(1)}" stroke="#ef4444" stroke-width="2"/>
        ${circles}
        <text x="${(margin.left + (width - margin.right)) / 2}" y="${height - 6}" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">x</text>
        <text x="14" y="${(height - margin.bottom + margin.top) / 2}" text-anchor="middle" font-size="11" font-style="italic" fill="currentColor">y</text>
      </svg>
    </div>`;

    const pl = (n: number) => (n === 1 ? 'point' : 'points');
    const optionsData = [
      { text: `${k}`, isCorrect: true, reason: '' },
      { text: `${k + m}`, isCorrect: false, reason: `${k + m} also counts the ${m} ${pl(m)} on the line, but for a point on the line the actual $y$-value equals the predicted value, so it is not greater` },
      { text: `${below}`, isCorrect: false, reason: `${below} is the number of points below the line, where the actual $y$-value is less than the predicted value` },
      { text: `${N - k}`, isCorrect: false, reason: `${N - k} counts the points below the line together with the ${m} on the line, which are the points whose actual $y$-value is not greater than the predicted value` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. For each data point, the $y$-value predicted by the line of best fit is the $y$-coordinate of the line at that point's $x$-value. The actual $y$-value is greater than the predicted value exactly when the data point lies above the line. In the scatterplot, ${k} points lie above the line, ${m} ${m === 1 ? 'point lies' : 'points lie'} on the line, and ${below} points lie below the line. So the actual $y$-value is greater than the predicted value for ${k} of the ${N} data points. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The scatterplot shows ${N} data points and a line of best fit for the data. For how many of the ${N} data points is the actual $y$-value greater than the $y$-value predicted by the line of best fit?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: `${k}`,
      explanation
    };
  }
};
