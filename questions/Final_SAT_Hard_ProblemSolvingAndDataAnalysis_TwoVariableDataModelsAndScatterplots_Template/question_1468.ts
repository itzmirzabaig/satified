import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1468
 * 
 * ANALYSIS:
 * - Context: Calculating rate of change.
 * - Data: Two points (x1, y1) and (x2, y2).
 * - Task: Calculate (y2 - y1) / (x2 - x1).
 * - Result is likely a decimal.
 */
export const generator_1468 = {
  metadata: {
    id: "1468",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the figure was two lone dots on bare axes with no ticks and no
    // graph, the stem said "The graph above", and the explanation was a
    // markdown numbered list ("1. **Identify Points:**") that did not start
    // with the answer. Now the figure is a smooth distance curve through
    // (0, 0) and both labeled points, with ticks, drawn to true proportions.

    // 1. Math Setup: rate is an integer or ends in .5.
    let x1 = 0, deltaX = 0, x2 = 0, rate = 0, y1 = 0, y2 = 0;
    let qa = 0, qb = 0; // curve d(t) = qa t^2 + qb t through (0,0), P1, P2
    let xMax = 0;
    for (;;) {
      x1 = getRandomInt(1, 3);
      deltaX = getRandomInt(2, 5);
      x2 = x1 + deltaX;
      const rateBase = getRandomInt(2, 6);
      rate = Math.random() < 0.5 ? rateBase + 0.5 : rateBase;
      y1 = getRandomInt(5, 15);
      y2 = y1 + rate * deltaX;
      xMax = x2 + 2;
      qa = (y2 / x2 - y1 / x1) / (x2 - x1);
      qb = y1 / x1 - qa * x1;
      // Distance must keep increasing on the whole time window.
      if (qb > 0 && 2 * qa * xMax + qb > 0) break;
    }
    const d = (t: number) => qa * t * t + qb * t;

    // 2. SVG Generation
    const width = 320;
    const height = 260;
    const padding = { left: 50, right: 40, top: 20, bottom: 50 };
    const yStep = d(xMax) > 50 ? 10 : 5;
    const yMax = Math.ceil((d(xMax) + 2) / yStep) * yStep;

    const mapX = (x: number) => padding.left + (x / xMax) * (width - padding.left - padding.right);
    const mapY = (y: number) => height - padding.bottom - (y / yMax) * (height - padding.top - padding.bottom);

    const curvePts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const t = (xMax * i) / 100;
      curvePts.push(`${mapX(t).toFixed(2)},${mapY(d(t)).toFixed(2)}`);
    }
    const curveSvg = `<polyline points="${curvePts.join(' ')}" fill="none" stroke="#3b82f6" stroke-width="2" />`;

    let ticks = '';
    for (let x = 0; x <= xMax; x++) {
      ticks += `<line x1="${mapX(x)}" y1="${height - padding.bottom}" x2="${mapX(x)}" y2="${height - padding.bottom + 4}" stroke="currentColor" />`;
      ticks += `<text x="${mapX(x)}" y="${height - padding.bottom + 16}" text-anchor="middle" font-size="11" fill="currentColor">${x}</text>`;
    }
    for (let y = 0; y <= yMax; y += yStep) {
      ticks += `<line x1="${padding.left - 4}" y1="${mapY(y)}" x2="${padding.left}" y2="${mapY(y)}" stroke="currentColor" />`;
      ticks += `<text x="${padding.left - 7}" y="${mapY(y) + 4}" text-anchor="end" font-size="11" fill="currentColor">${y}</text>`;
    }

    const pointsSvg = `
      <circle cx="${mapX(x1)}" cy="${mapY(y1)}" r="4" fill="#3b82f6" />
      <circle cx="${mapX(x2)}" cy="${mapY(y2)}" r="4" fill="#3b82f6" />
      <text x="${mapX(x1) + 7}" y="${mapY(y1) + 4}" font-size="12" fill="currentColor">(${x1}, ${y1})</text>
      <text x="${mapX(x2) + 7}" y="${mapY(y2) + 4}" font-size="12" fill="currentColor">(${x2}, ${y2})</text>
    `;

    const svgCode = `
      <div style="width: 100%; max-width: 380px; margin: 0 auto; font-family: sans-serif;">
        <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto; overflow: visible;">
          <line x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          <line x1="${padding.left}" y1="${padding.top}" x2="${padding.left}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          ${ticks}
          ${curveSvg}
          ${pointsSvg}
          <text x="${(padding.left + width - padding.right) / 2}" y="${height - 10}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Time (s)</text>
          <text x="15" y="${height / 2}" text-anchor="middle" transform="rotate(-90, 15, ${height / 2})" font-size="14" font-weight="bold" fill="currentColor">Distance (m)</text>
        </svg>
      </div>
    `;

    return {
      questionText: `The graph shows the distance, in meters, an object has traveled $t$ seconds after it starts moving. What is the average rate of change, in meters per second, of the distance between $t=${x1}$ and $t=${x2}$?`,
      figureCode: svgCode,
      options: [], // Fill in the blank
      correctAnswer: rate.toString(),
      explanation: `The correct answer is ${rate}. The graph passes through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$. The average rate of change between $t=${x1}$ and $t=${x2}$ is the change in distance divided by the change in time: $\\frac{${y2} - ${y1}}{${x2} - ${x1}} = \\frac{${y2 - y1}}{${deltaX}} = ${rate}$ meters per second.`
    };
  }
};
