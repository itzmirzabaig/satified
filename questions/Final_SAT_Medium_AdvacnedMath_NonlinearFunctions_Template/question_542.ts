import { getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 542
 *
 * Before: the explanation was a markdown numbered list with bold headings and
 * no reason for any wrong choice; two wrong choices ran to x = ceil(root),
 * past the time the object hits the ground; one wrong choice (0 to h + 2) was
 * not a real slip; the curve was a fixed blue with no gridlines, so the vertex
 * time could not be read off the graph. Now the model is y = -5(x - h)^2 + k
 * with k = 5d^2, so the object lands at the whole number x = h + d; the graph
 * uses currentColor with gridlines; the wrong choices are the decreasing part
 * (h to landing), the whole flight (0 to landing) and the time span until the
 * object is back at its launch height (0 to 2h), each with a reason.
 */

export const generator_542 = {
  metadata: {
    id: "542",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // (h, d) with d > h so the launch height 5(d^2 - h^2) is positive and the
    // landing time h + d is after 2h (keeps all four intervals distinct).
    const [h, d] = getRandomElement([[2, 3], [2, 4], [3, 4], [3, 5], [4, 5]]);
    const a = -5;
    const k = 5 * d * d;
    const y0 = k - 5 * h * h;
    const xEnd = h + d;
    const yAt = (x: number) => a * (x - h) * (x - h) + k;

    // SVG
    const width = 400;
    const height = 300;
    const pad = { left: 55, right: 20, top: 15, bottom: 50 };
    const xMax = xEnd + 1;
    const yStep = k > 80 ? 20 : 10;
    const yMax = Math.ceil((k + 5) / yStep) * yStep;
    const mapX = (x: number) => pad.left + (x / xMax) * (width - pad.left - pad.right);
    const mapY = (y: number) => height - pad.bottom - (y / yMax) * (height - pad.top - pad.bottom);

    const pts: string[] = [];
    const N = 120;
    for (let i = 0; i <= N; i++) {
      const x = (xEnd * i) / N;
      pts.push(`${mapX(x).toFixed(2)},${mapY(Math.max(0, yAt(x))).toFixed(2)}`);
    }

    const grid: string[] = [];
    for (let x = 0; x <= xMax; x++) {
      grid.push(`<line x1="${mapX(x)}" y1="${mapY(0)}" x2="${mapX(x)}" y2="${mapY(yMax)}" stroke="currentColor" stroke-opacity="0.2" />`);
      grid.push(`<text x="${mapX(x)}" y="${mapY(0) + 18}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`);
    }
    for (let y = 0; y <= yMax; y += yStep) {
      grid.push(`<line x1="${mapX(0)}" y1="${mapY(y)}" x2="${mapX(xMax)}" y2="${mapY(y)}" stroke="currentColor" stroke-opacity="0.2" />`);
      grid.push(`<text x="${mapX(0) - 8}" y="${mapY(y) + 4}" text-anchor="end" font-size="12" fill="currentColor">${y}</text>`);
    }

    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
<svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
${grid.join('\n')}
<line x1="${mapX(0)}" y1="${mapY(0)}" x2="${mapX(xMax)}" y2="${mapY(0)}" stroke="currentColor" stroke-width="1.5" />
<line x1="${mapX(0)}" y1="${mapY(0)}" x2="${mapX(0)}" y2="${mapY(yMax)}" stroke="currentColor" stroke-width="1.5" />
<polyline points="${pts.join(' ')}" fill="none" stroke="currentColor" stroke-width="2.5" />
<text x="${(mapX(0) + mapX(xMax)) / 2}" y="${height - 8}" text-anchor="middle" font-size="13" fill="currentColor">Time (seconds)</text>
<text x="14" y="${(mapY(0) + mapY(yMax)) / 2}" text-anchor="middle" transform="rotate(-90, 14, ${(mapY(0) + mapY(yMax)) / 2})" font-size="13" fill="currentColor">Height (meters)</text>
</svg>
</div>`;

    const optionsData = [
      { text: `From $x=0$ to $x=${h}$`, isCorrect: true, reason: '' },
      { text: `From $x=${h}$ to $x=${xEnd}$`, isCorrect: false, reason: `from $x=${h}$ to $x=${xEnd}$ the height decreases from ${k} meters to 0 meters; this is the interval where the height is decreasing, not increasing` },
      { text: `From $x=0$ to $x=${xEnd}$`, isCorrect: false, reason: `from $x=0$ to $x=${xEnd}$ is the whole flight, and the height decreases for the part of it after $x=${h}$` },
      { text: `From $x=0$ to $x=${2 * h}$`, isCorrect: false, reason: `at $x=${2 * h}$ the object is back at its launch height of ${y0} meters, so the height decreases from $x=${h}$ to $x=${2 * h}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The graph starts at a height of ${y0} meters when $x=0$, rises to its highest point, ${k} meters, at $x=${h}$, and then falls until the object hits the ground at $x=${xEnd}$. The height is increasing only while the graph rises, which is from $x=0$ to $x=${h}$, so the height was increasing for that entire interval. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `An object was launched upward from a platform. The graph shows the height above the ground, $y$, in meters, of the object $x$ seconds after it was launched. For which of the following intervals of time was the height of the object increasing for the entire interval?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
