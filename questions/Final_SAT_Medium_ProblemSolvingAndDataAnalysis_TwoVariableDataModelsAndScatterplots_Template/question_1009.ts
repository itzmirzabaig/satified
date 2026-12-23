import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1009
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x-values: 1-7, y-values: 4-26, interval: 5 to 7]
 * - Difficulty factors: [Reading scatterplot, calculating average rate of change]
 * - Distractor patterns: [Fill-in-the-blank]
 * - Constraints: [Must have readable points at x=5 and x=7]
 * - Question type: [Figure→Fill-in-the-blank]
 * - Figure generation: [Scatterplot]
 *
 * REBUILT:
 * - Root cause (two figure bugs): the scatter points were computed but never
 *   drawn into the SVG (only axes and a single segment were injected), and that
 *   segment's upper endpoint (7, y7) ran OFF the top of the chart whenever
 *   y7 exceeded yMax=25. The student could neither see the points nor read the
 *   value at x=7.
 * - Fix: answer-first construction with an integer rate, EVEN readable y-values
 *   at x=5 and x=7 that always land on the (every-2) horizontal gridlines, and a
 *   generous yMax=30 so every point is on-screen with headroom. Figure rebuilt
 *   as a plain SVG scatterplot (house style, per question_1001): all 7 points
 *   are drawn as circles and the values at x=5 and x=7 are readable off the grid.
 */

export const generator_1009 = {
  metadata: {
    id: "1009",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // REVIEW FIX (site question 1472): before, the interval was always x = 5 to
    // x = 7, and the explanation did not start with "The correct answer is".
    // Now the interval (start 1 to 5, length 2 or 3) and the rate change each
    // draw. Endpoint temperatures stay even so they sit on the gridlines (every 2),
    // and the other points follow a rising trend that stays inside the chart.
    let a = 5, b = 7, rate = 4, yA = 14, yB = 22;
    let points: { x: number; y: number }[] = [];
    for (let attempt = 0; attempt < 500; attempt++) {
      a = getRandomInt(1, 5);
      const len = getRandomInt(2, 3);
      b = a + len;
      if (b > 7) continue;
      // Rate times length must be even so both endpoints are even.
      rate = len === 2 ? getRandomInt(3, 6) : [2, 4][getRandomInt(0, 1)];
      yA = getRandomInt(Math.max(2, a), 6) * 2;
      yB = yA + rate * len;
      if (yB > 28 - 3 * (7 - b)) continue;
      const pts: { x: number; y: number }[] = [];
      // Before the interval: lower by 1 or 2 degrees per minute going back.
      let y = yA;
      for (let x = a - 1; x >= 1; x--) { y -= getRandomInt(1, 2); pts.unshift({ x, y }); }
      pts.push({ x: a, y: yA });
      // Inside the interval: near the straight path, never past the endpoints.
      for (let x = a + 1; x < b; x++) {
        const mid = yA + rate * (x - a) + getRandomInt(-1, 1);
        pts.push({ x, y: Math.min(yB - 1, Math.max(yA + 1, mid)) });
      }
      pts.push({ x: b, y: yB });
      // After the interval: higher by 1 to 3 degrees per minute.
      y = yB;
      for (let x = b + 1; x <= 7; x++) { y += getRandomInt(1, 3); pts.push({ x, y }); }
      if (pts.some(p => p.y < 1 || p.y > 29)) continue;
      points = pts;
      break;
    }

    // STEP 2: Figure — plain SVG scatterplot (house style).
    const width = 400;
    const height = 300;
    const margin = { top: 20, right: 20, bottom: 40, left: 44 };
    const graphW = width - margin.left - margin.right;
    const graphH = height - margin.top - margin.bottom;

    const xMin = 0, xMax = 8;
    const yMin = 0, yMax = 30;
    const mapX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * graphW;
    const mapY = (y: number) => margin.top + graphH - ((y - yMin) / (yMax - yMin)) * graphH;

    // Vertical grid lines + x labels (every 1 minute).
    let gridX = '';
    for (let v = 1; v <= 8; v += 1) {
      const x = mapX(v);
      gridX += `<line x1="${x.toFixed(1)}" y1="${mapY(yMax).toFixed(1)}" x2="${x.toFixed(1)}" y2="${mapY(yMin).toFixed(1)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      gridX += `<text x="${x.toFixed(1)}" y="${(height - margin.bottom + 15)}" text-anchor="middle" font-size="9" fill="currentColor">${v}</text>`;
    }

    // Horizontal grid lines + y labels (every 2 °C so even values sit on a line).
    let gridY = '';
    for (let v = 2; v <= yMax; v += 2) {
      const y = mapY(v);
      gridY += `<line x1="${mapX(xMin).toFixed(1)}" y1="${y.toFixed(1)}" x2="${mapX(xMax).toFixed(1)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      gridY += `<text x="${(margin.left - 8)}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="currentColor">${v}</text>`;
    }

    // Data points.
    const circles = points.map((p) =>
      `<circle cx="${mapX(p.x).toFixed(1)}" cy="${mapY(p.y).toFixed(1)}" r="4" fill="#3b82f6" stroke="white" stroke-width="1.5"/>`
    ).join('');

    const figureCode = `<div style="width:100%;max-width:450px;margin:0 auto;">
      <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">
        <rect width="${width}" height="${height}" fill="transparent"/>
        ${gridX}
        ${gridY}
        <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${height - margin.bottom}" stroke="currentColor" stroke-width="1.5"/>
        <line x1="${margin.left}" y1="${height - margin.bottom}" x2="${width - margin.right}" y2="${height - margin.bottom}" stroke="currentColor" stroke-width="1.5"/>
        ${circles}
        <text x="${(margin.left + (width - margin.right)) / 2}" y="${height - 6}" text-anchor="middle" font-size="10" fill="currentColor">Time (minutes)</text>
        <text transform="rotate(-90, 12, ${height / 2})" x="12" y="${height / 2}" text-anchor="middle" font-size="10" fill="currentColor">Temperature (°C)</text>
      </svg>
    </div>`;

    return {
      questionText: `The scatterplot shows the recorded temperature $y$, in °C, of the air in a chamber $x$ minutes after the start of a study. What was the average rate of change, in °C per minute, of the recorded temperature from $x=${a}$ to $x=${b}$?`,
      figureCode: figureCode,
      options: [],
      correctAnswer: rate.toString(),
      explanation: `The correct answer is ${rate}. In the scatterplot, the data point at $x=${a}$ has a temperature of $y=${yA}$, and the data point at $x=${b}$ has a temperature of $y=${yB}$. The average rate of change is the change in temperature divided by the change in time: $\\frac{${yB} - ${yA}}{${b} - ${a}} = \\frac{${yB - yA}}{${b - a}} = ${rate}$. So the temperature increased at an average rate of ${rate} °C per minute.`
    };
  }
};
