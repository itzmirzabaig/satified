import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 585
 *
 * FIXES:
 * - Implemented proper SVG graph showing a diver's parabolic trajectory.
 * - Logic: Parabola starts at positive height, goes up slightly to vertex, then down to x-intercept.
 * - Vertex (h, k) and x-intercept (xInt, 0).
 *
 * FIXED (review):
 * - The curve was drawn with a floating point step loop that stopped short of
 *   the x-intercept, so the graph ended in the air above the axis. The path is
 *   now built from an integer count of points ending exactly at (xInt, 0).
 * - The x-intercept (1.4 to 2.5) and the vertex time (0.2 to 0.5) usually fell
 *   between the 0.5 tick marks, so the answer could not be read from the
 *   graph. Now the vertex is at 0.5 seconds, the x-intercept is a labeled
 *   tick (1.5, 2, 2.5 or 3) and the maximum height is a labeled tick (8, 10, 12).
 * - The explanation was markdown (numbered bold headings) with no reasons for
 *   the wrong choices; "x-intercept" was written without math. Now it is plain
 *   sentences, each wrong choice has a reason naming its value, and the
 *   figure uses currentColor in the standard 460 px wrapper.
 */

export const generator_585 = {
  metadata: {
    id: "585",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // 1. Math Setup: vertex (h, k), x-intercept (xInt, 0), all on labeled ticks
    const h = 0.5;
    const k = getRandomElement([8, 10, 12]);
    const xInt = getRandomElement([1.5, 2, 2.5, 3]);

    // y = a(x - h)^2 + k with y(xInt) = 0
    const a = -k / Math.pow(xInt - h, 2);
    const f = (x: number) => a * (x - h) * (x - h) + k;

    // 2. SVG Configuration
    const width = 400;
    const height = 300;
    const padding = { left: 50, right: 30, top: 20, bottom: 50 };

    // Graph bounds: one more second past the x-intercept, two meters above the vertex
    const xGraphMax = xInt + 1;
    const yGraphMax = k + 2;

    const mapX = (x: number) => padding.left + (x / xGraphMax) * (width - padding.left - padding.right);
    const mapY = (y: number) => height - padding.bottom - (y / yGraphMax) * (height - padding.top - padding.bottom);

    // Parabola path from x = 0 to exactly x = xInt
    const N = 60;
    const pts: string[] = [];
    for (let i = 0; i <= N; i++) {
      const x = (xInt * i) / N;
      const y = i === N ? 0 : Math.max(0, f(x));
      pts.push(`${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
    }
    const pathD = `M ${pts.join(' L ')}`;

    // Axes and ticks (every 0.5 second, every 2 meters)
    const xTicks: string[] = [];
    for (let i = 0; i * 0.5 <= xGraphMax + 1e-9; i++) {
      const x = i * 0.5;
      xTicks.push(`<text x="${mapX(x)}" y="${height - padding.bottom + 20}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text><line x1="${mapX(x)}" y1="${height - padding.bottom}" x2="${mapX(x)}" y2="${height - padding.bottom + 5}" stroke="currentColor" />`);
    }

    const yTicks: string[] = [];
    for (let y = 0; y <= yGraphMax; y += 2) {
      yTicks.push(`<text x="${padding.left - 10}" y="${mapY(y) + 4}" text-anchor="end" font-size="12" fill="currentColor">${y}</text><line x1="${padding.left}" y1="${mapY(y)}" x2="${padding.left - 5}" y2="${mapY(y)}" stroke="currentColor" />`);
    }

    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;font-family: sans-serif;"><svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto;"><line x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" /><line x1="${padding.left}" y1="${padding.top}" x2="${padding.left}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" /><g>${xTicks.join('')}</g><g>${yTicks.join('')}</g><path d="${pathD}" fill="none" stroke="currentColor" stroke-width="2.5" /><circle cx="${mapX(h)}" cy="${mapY(k)}" r="4" fill="currentColor" /><circle cx="${mapX(xInt)}" cy="${mapY(0)}" r="4" fill="currentColor" /><text x="${(padding.left + width - padding.right) / 2}" y="${height - 10}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Time (seconds)</text><text x="15" y="${(padding.top + height - padding.bottom) / 2}" text-anchor="middle" transform="rotate(-90, 15, ${(padding.top + height - padding.bottom) / 2})" font-size="14" font-weight="bold" fill="currentColor">Height (meters)</text></svg></div>`;

    // 3. Options, each wrong choice a real misreading of the graph
    const optionsData = [
      { text: `The diver hits the water at ${xInt} seconds.`, isCorrect: true, reason: '' },
      { text: `The diver reaches a maximum height above the water at ${xInt} seconds.`, isCorrect: false, reason: `${xInt} seconds is when the height is 0, the lowest point of the graph, while the maximum height is reached at the vertex, at ${h} seconds` },
      { text: `The diver hits the water at ${h} seconds.`, isCorrect: false, reason: `${h} seconds is the $x$-coordinate of the vertex, when the diver is at the maximum height of ${k} meters, not at the water` },
      { text: `The diver reaches a maximum height of ${xInt} meters.`, isCorrect: false, reason: `${xInt} is a time in seconds on the horizontal axis, not a height, and the maximum height shown on the graph is ${k} meters` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The $x$-intercept of the graph is the point where the graph meets the horizontal axis, so its $y$-coordinate, the height of the diver above the water, is 0. A height of 0 meters means the diver is at the surface of the water. The graph meets the horizontal axis at the point $(${xInt}, 0)$, so the diver hits the water ${xInt} seconds after diving from the platform. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `A competitive diver dives from a platform. The graph shown gives the height above the water, in meters, of the diver $x$ seconds after diving from the platform. What is the best interpretation of the $x$-intercept of the graph?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
