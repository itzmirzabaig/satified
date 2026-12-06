import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1255
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Visual identification of parallel lines from graph]
 * - Distractor patterns: [One solution (intersecting), two solutions (impossible), infinite (same line)]
 * - Constraints: [Lines must be parallel and distinct]
 *
 * REVIEW FIX:
 * - The stem asked about "the given system of equations" but no equations were given;
 *   it now says the graph shows the system.
 * - The slope was printed unreduced (\frac{6}{3}, \frac{4}{8}) and the explanation never
 *   showed how to read the slope or intercepts from the graph. The slope is now a reduced
 *   fraction p/q, the lines pass through lattice points, and the explanation reads the
 *   rise and run off the graph.
 * - Steep slopes (up to 8/3) gave a y-window of about 40 units with a label at every
 *   integer, so the labels piled on top of each other. Slopes are now gentle, the tick
 *   labels step by 2 when the window is tall, and the axes are labeled x and y.
 * - Wrong choice reasons now name the count and the slip.
 */

const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

export const generator_1255 = {
  metadata: {
    id: "1255",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Reduced slope p/q (sign random), so each line passes through lattice points every q units.
    let p = 1, q = 2;
    do {
      q = getRandomInt(2, 4);
      p = getRandomInt(1, 3);
    } while (gcd(p, q) !== 1);
    const sign = Math.random() < 0.5 ? 1 : -1;
    const m = sign * p / q;

    // Distinct integer y-intercepts, at least 2 apart so the gap is easy to see.
    const b1 = getRandomInt(-4, 2);
    const b2 = b1 + getRandomInt(2, 4);

    // ── Figure: two parallel lines (hand-made SVG) ─────────────────────────────
    const W = 460, H = 340, P = 36;
    const xMin = -6, xMax = 6;
    const yValues = [m * xMin + b1, m * xMax + b1, m * xMin + b2, m * xMax + b2];
    const yLo = Math.floor(Math.min(0, ...yValues)) - 1;
    const yHi = Math.ceil(Math.max(0, ...yValues)) + 1;
    const yStep = (yHi - yLo) > 16 ? 2 : 1;

    const mapX = (x: number) => P + (x - xMin) / (xMax - xMin) * (W - 2 * P);
    const mapY = (y: number) => H - P - (y - yLo) / (yHi - yLo) * (H - 2 * P);
    const f = (n: number) => n.toFixed(1);

    let grid = '';
    for (let x = xMin; x <= xMax; x++) {
      if (x === 0) continue;
      grid += `<line x1="${f(mapX(x))}" y1="${P}" x2="${f(mapX(x))}" y2="${H - P}" stroke="currentColor" stroke-width="0.4" opacity="0.25"/>`;
      if (x > xMin && x < xMax) {
        grid += `<text x="${f(mapX(x))}" y="${f(mapY(0) + 14)}" text-anchor="middle" font-size="11" fill="currentColor">${x}</text>`;
      }
    }
    for (let y = yLo; y <= yHi; y++) {
      if (y === 0) continue;
      grid += `<line x1="${P}" y1="${f(mapY(y))}" x2="${W - P}" y2="${f(mapY(y))}" stroke="currentColor" stroke-width="0.4" opacity="0.25"/>`;
      if (y % yStep === 0 && y > yLo && y < yHi) {
        grid += `<text x="${f(mapX(0) - 6)}" y="${f(mapY(y) + 4)}" text-anchor="end" font-size="11" fill="currentColor">${y}</text>`;
      }
    }
    const axes =
      `<line x1="${P}" y1="${f(mapY(0))}" x2="${W - P}" y2="${f(mapY(0))}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${f(mapX(0))}" y1="${P}" x2="${f(mapX(0))}" y2="${H - P}" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${W - P + 8}" y="${f(mapY(0) + 4)}" font-size="13" font-style="italic" fill="currentColor">x</text>` +
      `<text x="${f(mapX(0))}" y="${P - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`;
    const seg = (b: number) =>
      `<line x1="${f(mapX(xMin))}" y1="${f(mapY(m * xMin + b))}" x2="${f(mapX(xMax))}" y2="${f(mapY(m * xMax + b))}" stroke="currentColor" stroke-width="2.5"/>`;

    const figureCode =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      grid + axes + seg(b1) + seg(b2) +
      `</svg></div>`;

    // ── Options ───────────────────────────────────────────────────────────────
    const optionsData = [
      { text: "Exactly one", isCorrect: false, reason: "a system has exactly one solution only when its two lines cross at a single point, and these lines never cross" },
      { text: "Exactly two", isCorrect: false, reason: "two distinct lines can meet at most once, so a system of two linear equations can never have exactly two solutions" },
      { text: "Infinitely many", isCorrect: false, reason: "a system has infinitely many solutions only when both equations describe the same line, but these lines have different $y$-intercepts" },
      { text: "Zero", isCorrect: true, reason: "" }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const slopeTex = `${sign < 0 ? '-' : ''}${q === 1 ? p : `\\frac{${p}}{${q}}`}`;
    const fmtNeg = (n: number) => (n < 0 ? `-${-n}` : `${n}`);
    const dir = sign > 0 ? 'up' : 'down';
    const explanation = `Choice ${correctOption.letter} is correct. Each solution of a system is a point that lies on both lines, so the number of solutions is the number of points where the lines intersect. One line crosses the $y$-axis at $(0, ${fmtNeg(b1)})$ and also passes through $(${q}, ${fmtNeg(b1 + sign * p)})$, so its slope is $${slopeTex}$. The other line crosses the $y$-axis at $(0, ${fmtNeg(b2)})$ and also passes through $(${q}, ${fmtNeg(b2 + sign * p)})$, so its slope is also $${slopeTex}$. On each line, moving ${q} units to the right means moving ${p} ${p === 1 ? 'unit' : 'units'} ${dir}. The lines have the same slope and different $y$-intercepts, so they are parallel and distinct. Parallel distinct lines never intersect, so the system has zero solutions. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: "The graph shows a system of two linear equations in the $xy$-plane. How many solutions does the system have?",
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
