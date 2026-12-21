import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 768
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 4, y-intercept: -4, test point: (6, -2)]
 * - Difficulty factors: [Graph interpretation, point-in-region testing]
 * - Distractor patterns: [Points not in shaded region or on wrong side of boundary]
 * - Constraints: [Must satisfy y <= mx + b for the shaded region]
 * - Question type: [Figure -> Multiple Choice Text]
 * - Figure generation: [Half-plane inequality graph, rebuilt as plain SVG]
 */

export const generator_768 = {
  metadata: {
    id: "768",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1239): no wrong choice had a reason (the explanation only said "each other ordered
  // pair fails"), the wrong choices were random points on the unshaded side, the explanation
  // called the boundary line "the boundary y <= 4x - 2" and wrapped positive numbers in
  // parentheses, the graph used a fixed blue color, had no axis labels and stretched to fit
  // the points (y ticks up to 9 units apart, so a point 2 units from the line could not be told
  // apart by eye), and the slope was always positive and the y-intercept always negative. Now
  // the graph is drawn to scale in currentColor on a unit grid from -10 to 10, every choice is
  // clearly away from the line, slope and intercept signs and the shaded side vary, and each
  // wrong choice is a real slip (reversed coordinates, reversed shading, misread slope sign)
  // whose reason names its value.
  generate: (): QuestionData => {
    // "mx + k" as TeX with no 1x, +0 or + - signs.
    const lin = (m: number, k: number): string => {
      const mx = m === 1 ? 'x' : m === -1 ? '-x' : `${m}x`;
      if (k === 0) return mx;
      return k < 0 ? `${mx} - ${-k}` : `${mx} + ${k}`;
    };
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const term = (k: number) => (k < 0 ? ` - ${-k}` : ` + ${k}`);
    const pt = (x: number, y: number) => `$(${x}, ${y})$`;

    for (let attempt = 0; attempt < 200; attempt++) {
      // 1. Boundary line y = m x + b and the shaded side.
      // Negative slopes are picked more often because fewer of them admit all four choices.
      const m = getRandomElement([1, -1, -1]) * getRandomInt(1, 3);
      const b = getRandomElement([1, -1]) * getRandomInt(1, 5);
      if (Math.abs(b + m) > 8) continue;
      const useLe = getRandomElement([true, false]);       // true: y <= line (below is shaded)
      const sign = useLe ? '\\le' : '\\ge';
      const lineAt = (x: number) => m * x + b;
      // m times x for a substitution step, with no 1(x).
      const mTimes = (x: number) => (m === 1 ? `${x}` : m === -1 ? `-${par(x)}` : `${m}(${x})`);
      const inShade = (x: number, y: number) => (useLe ? y <= lineAt(x) : y >= lineAt(x));
      // Distance from a point to the line, in grid units; every choice stays at least 0.9 away.
      const far = (x: number, y: number, mm: number = m) => Math.abs(y - (mm * x + b)) / Math.sqrt(1 + mm * mm) >= 0.9;
      const inWin = (x: number, y: number) => Math.abs(x) <= 8 && Math.abs(y) <= 8;
      const unshadedOk = (x: number, y: number) => inWin(x, y) && !inShade(x, y) && far(x, y);
      // Side words for an unshaded point.
      const wrongSide = useLe ? 'above' : 'below';
      const cmpWrong = useLe ? '\\gt' : '\\lt';

      // 2. Correct point (cx, cy): in the shaded region, clearly away from the line, and such that
      // 3a. reversed coordinates (cy, cx) and 3b. the mirror image across the line at the same x,
      // (cx, 2L - cy), are both clearly on the unshaded side. All such points are listed and one
      // is picked, so a draw never depends on luck.
      const corrects: number[][] = [];
      for (let x = -6; x <= 6; x++) {
        for (let y = -8; y <= 8; y++) {
          // x = 0 is skipped so a substitution step never reads "0 - 2".
          if (x === 0 || x === y || !inShade(x, y) || !far(x, y)) continue;
          if (!unshadedOk(y, x) || !unshadedOk(x, 2 * lineAt(x) - y)) continue;
          corrects.push([x, y]);
        }
      }
      if (corrects.length === 0) continue;
      const [cx, cy] = getRandomElement(corrects);
      const swap = { x: cy, y: cx };
      const ref = { x: cx, y: 2 * lineAt(cx) - cy };

      // 3c. Misread slope sign: a solution of y (sign) -m x + b that is clearly unshaded here.
      const slopes: number[][] = [];
      for (let x = -7; x <= 7; x++) {
        for (let y = -8; y <= 8; y++) {
          if (x === 0) continue;
          const mirrorOk = useLe ? y <= -m * x + b : y >= -m * x + b;
          if (!mirrorOk || !far(x, y, -m) || !unshadedOk(x, y)) continue;
          if ((x === swap.x && y === swap.y) || (x === ref.x && y === ref.y)) continue;
          slopes.push([x, y]);
        }
      }
      if (slopes.length === 0) continue;
      const [sx, sy] = getRandomElement(slopes);
      const slp = { x: sx, y: sy };

      const pts = [{ x: cx, y: cy }, swap, ref, slp];
      if (new Set(pts.map(p => `${p.x},${p.y}`)).size < 4) continue;

      const notShaded = (x: number, y: number) =>
        `at $x = ${x}$ the line has $y = ${mTimes(x)}${term(b)} = ${lineAt(x)}$, and $${y} ${cmpWrong} ${lineAt(x)}$, so the point lies ${wrongSide} the line, outside the shaded region`;

      const optionsData = [
        { text: pt(cx, cy), isCorrect: true, reason: '' },
        { text: pt(swap.x, swap.y), isCorrect: false,
          reason: `${pt(swap.x, swap.y)} comes from plotting the pair with its coordinates reversed, at $x = ${cx}$ and $y = ${cy}$, which is in the shaded region; for ${pt(swap.x, swap.y)} itself, ${notShaded(swap.x, swap.y)}` },
        { text: pt(ref.x, ref.y), isCorrect: false,
          reason: `${pt(ref.x, ref.y)} would be a solution only if the region ${wrongSide} the line were shaded; ${notShaded(ref.x, ref.y)}` },
        { text: pt(slp.x, slp.y), isCorrect: false,
          reason: `${pt(slp.x, slp.y)} is a solution to $y ${sign} ${lin(-m, b)}$, which comes from reading the slope of the line as $${-m}$ instead of $${m}$; ${notShaded(slp.x, slp.y)}` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // 4. Figure: unit grid from -10 to 10 on both axes, same scale, currentColor only.
      const lo = -10, hi = 10, u = 18, pad = 26;
      const S = (hi - lo) * u + 2 * pad;
      const X = (x: number) => pad + (x - lo) * u;
      const Y = (y: number) => pad + (hi - y) * u;

      let grid = '';
      for (let t = lo; t <= hi; t++) {
        grid += `<line x1="${X(t)}" y1="${Y(lo)}" x2="${X(t)}" y2="${Y(hi)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
        grid += `<line x1="${X(lo)}" y1="${Y(t)}" x2="${X(hi)}" y2="${Y(t)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      }
      let labels = '';
      // A tick label is left out where the boundary line would run through it.
      const clear = (ux: number, uy: number) => Math.abs(uy - lineAt(ux)) / Math.sqrt(1 + m * m) >= 0.6;
      for (let t = lo + 2; t < hi; t += 2) {
        if (t === 0) continue;
        if (clear(t, -0.6)) labels += `<text x="${X(t)}" y="${Y(0) + 14}" text-anchor="middle" font-size="10" fill="currentColor">${t}</text>`;
        if (clear(-0.6, t)) labels += `<text x="${X(0) - 5}" y="${Y(t) + 3.5}" text-anchor="end" font-size="10" fill="currentColor">${t}</text>`;
      }
      if (clear(-0.5, -0.6)) labels += `<text x="${X(0) - 5}" y="${Y(0) + 14}" text-anchor="end" font-size="10" fill="currentColor">0</text>`;
      labels += `<text x="${X(hi) + 6}" y="${Y(0) + 4}" font-size="13" font-style="italic" fill="currentColor">x</text>`;
      labels += `<text x="${X(0)}" y="${Y(hi) - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`;

      // Shaded half plane: the grid square clipped by the inequality.
      const box = [[lo, lo], [hi, lo], [hi, hi], [lo, hi]];
      const g = (p: number[]) => (useLe ? lineAt(p[0]) - p[1] : p[1] - lineAt(p[0]));   // >= 0 inside
      const poly: number[][] = [];
      for (let i = 0; i < 4; i++) {
        const P = box[i], Q = box[(i + 1) % 4];
        const gp = g(P), gq = g(Q);
        if (gp >= 0) poly.push(P);
        if ((gp >= 0) !== (gq >= 0)) {
          const t = gp / (gp - gq);
          poly.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]);
        }
      }
      const shade = `<polygon points="${poly.map(p => `${X(p[0])},${Y(p[1])}`).join(' ')}" fill="currentColor" fill-opacity="0.15"/>`;

      // Boundary line clipped to the grid square.
      const xa = (lo - b) / m, xb = (hi - b) / m;
      const l1 = Math.max(lo, Math.min(xa, xb));
      const l2 = Math.min(hi, Math.max(xa, xb));
      const line = `<line x1="${X(l1)}" y1="${Y(lineAt(l1))}" x2="${X(l2)}" y2="${Y(lineAt(l2))}" stroke="currentColor" stroke-width="2.5"/>`;

      const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">` +
        `<svg viewBox="0 0 ${S} ${S}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">` +
        grid + shade +
        `<line x1="${X(lo)}" y1="${Y(0)}" x2="${X(hi)}" y2="${Y(0)}" stroke="currentColor" stroke-width="1.5"/>` +
        `<line x1="${X(0)}" y1="${Y(lo)}" x2="${X(0)}" y2="${Y(hi)}" stroke="currentColor" stroke-width="1.5"/>` +
        line + labels +
        `</svg></div>`;

      // 5. Explanation.
      const L = lineAt(cx);
      const explanation =
        `Choice ${correctOption.letter} is correct. The boundary line passes through $(0, ${b})$ and $(1, ${b + m})$, so as $x$ increases by $1$, $y$ changes by $${b + m} - ${par(b)} = ${m}$. Its slope is $${m}$, its $y$-intercept is $${b}$, and its equation is $y = ${lin(m, b)}$. ` +
        `The line is solid and the region ${useLe ? 'below' : 'above'} it is shaded, so the shaded region represents $y ${sign} ${lin(m, b)}$. ` +
        `For ${pt(cx, cy)}, at $x = ${cx}$ the line has $y = ${mTimes(cx)}${term(b)} = ${L}$, and $${cy} ${sign} ${L}$, so ${pt(cx, cy)} is in the shaded region and is a solution. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      return {
        questionText: `The shaded region in the graph shows the solutions to an inequality in the $xy$-plane. Which ordered pair $(x, y)$ is a solution to this inequality?`,
        figureCode,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation
      };
    }
    throw new Error('generator_768: no valid draw');
  }
};
