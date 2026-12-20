import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 730
 *
 * The graph of y = f(x) - s (or y = f(x) + s) is a line through two labeled
 * points. Read the line y = mx + b from the graph, then undo the shift:
 *   f(x) = mx + b + s   (or f(x) = mx + b - s).
 */
export const generator_730 = {
  metadata: {
    id: "730",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: the explanation was markdown (bold numbered steps, "Y-intercept"), no wrong choice
  // had a reason, one wrong choice had a made up slope (m - 11, no real slip), choices printed
  // "+ -4" and "-1x", the figure used fixed colors and could leave the x-axis outside the
  // drawing (when both points were below it), and every draw used y = f(x) - 11 with a
  // negative slope, a negative intercept and the point at x = -1. Now the shift is a random
  // amount added or subtracted, slope and intercept signs vary, the second point varies, the
  // figure is drawn to scale in currentColor with both axes always inside it, each wrong
  // choice is a real slip with a reason naming its equation, and the explanation is plain
  // sentences in the site format.
  generate: (): QuestionData => {
    // "mx + k" as TeX with no 1x, +0 or + - signs.
    const lin = (m: number, k: number): string => {
      const mx = m === 1 ? 'x' : m === -1 ? '-x' : `${m}x`;
      if (k === 0) return mx;
      return k < 0 ? `${mx} - ${-k}` : `${mx} + ${k}`;
    };
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    for (let attempt = 0; attempt < 500; attempt++) {
      // 1. Math setup. The graph is y = mx + b through (0, b) and (x1, y1).
      const m = getRandomElement([1, -1]) * getRandomInt(1, 3);
      const b = getRandomElement([1, -1]) * getRandomInt(1, 5);
      const x1 = getRandomElement([-2, -1, 1, 2]);
      const y1 = m * x1 + b;
      // y1 = 0 would put the labeled point on the x-axis and show "- 0" in the slope step.
      if (Math.abs(y1) > 6 || y1 === 0) continue;

      // The graph is y = f(x) - s (minus = true) or y = f(x) + s.
      const s = getRandomInt(3, 12);
      const minus = getRandomElement([true, false]);
      const fK = minus ? b + s : b - s;        // correct intercept of f
      const wrongK = minus ? b - s : b + s;    // shift undone in the wrong direction
      if (fK === 0 || wrongK === 0) continue;

      // 2. Options. Distinct by construction: s != 0 so b, b + s and b - s differ,
      // and -m != m because m != 0.
      const eq = (mm: number, kk: number) => `$f(x) = ${lin(mm, kk)}$`;
      const shiftTex = minus ? `f(x) - ${s}` : `f(x) + ${s}`;
      const optionsData = [
        { text: eq(m, fK), isCorrect: true, reason: '' },
        { text: eq(m, b), isCorrect: false,
          reason: `${eq(m, b)} is the equation of the graph itself, but the graph is $y = ${shiftTex}$, not $y = f(x)$` },
        { text: eq(m, wrongK), isCorrect: false,
          reason: `${eq(m, wrongK)} ${minus ? 'subtracts' : 'adds'} $${s}$ ${minus ? 'from' : 'to'} the graph's equation, but solving $${shiftTex} = ${lin(m, b)}$ for $f(x)$ requires ${minus ? 'adding' : 'subtracting'} $${s}$` },
        { text: eq(-m, fK), isCorrect: false,
          reason: `its slope, $${-m}$, comes from subtracting the $y$-coordinates and the $x$-coordinates in opposite orders` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // 3. Figure, drawn to scale (same unit on both axes), axes always inside the frame.
      const u = 22;                             // pixels per unit
      const xMin = -6, xMax = 6;
      const yMin = Math.min(0, b, y1) - 2;
      const yMax = Math.max(0, b, y1) + 2;
      const pad = 24;
      const W = (xMax - xMin) * u + 2 * pad;
      const H = (yMax - yMin) * u + 2 * pad;
      const X = (x: number) => pad + (x - xMin) * u;
      const Y = (y: number) => pad + (yMax - y) * u;

      const ticks: string[] = [];
      for (let t = xMin + 1; t < xMax; t++) {
        if (t !== 0) ticks.push(`<line x1="${X(t)}" y1="${Y(0) - 3}" x2="${X(t)}" y2="${Y(0) + 3}" stroke="currentColor" stroke-width="1" />`);
      }
      for (let t = yMin + 1; t < yMax; t++) {
        if (t !== 0) ticks.push(`<line x1="${X(0) - 3}" y1="${Y(t)}" x2="${X(0) + 3}" y2="${Y(t)}" stroke="currentColor" stroke-width="1" />`);
      }

      // Labels sit on the side away from the line: upper left when the line rises,
      // upper right when it falls.
      const label = (x: number, y: number) => {
        const dx = m > 0 ? -7 : 7;
        const anchor = m > 0 ? 'end' : 'start';
        return `<circle cx="${X(x)}" cy="${Y(y)}" r="3.5" fill="currentColor" />
    <text x="${X(x) + dx}" y="${Y(y) - 7}" text-anchor="${anchor}" font-size="13" fill="currentColor">(${x}, ${y})</text>`;
      };

      const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
  <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;font-family:sans-serif;" role="img" aria-label="A line in the xy-plane through the points (0, ${b}) and (${x1}, ${y1})">
    <defs><clipPath id="clip730"><rect x="${X(xMin)}" y="${Y(yMax)}" width="${(xMax - xMin) * u}" height="${(yMax - yMin) * u}" /></clipPath></defs>
    <line x1="${X(xMin)}" y1="${Y(0)}" x2="${X(xMax)}" y2="${Y(0)}" stroke="currentColor" stroke-width="1.5" />
    <line x1="${X(0)}" y1="${Y(yMin)}" x2="${X(0)}" y2="${Y(yMax)}" stroke="currentColor" stroke-width="1.5" />
    ${ticks.join('\n    ')}
    <text x="${X(xMax) + 6}" y="${Y(0) + 4}" font-size="14" font-style="italic" fill="currentColor">x</text>
    <text x="${X(0) + 6}" y="${Y(yMax) + 4}" font-size="14" font-style="italic" fill="currentColor">y</text>
    <text x="${X(0) - 5}" y="${Y(0) + 14}" text-anchor="end" font-size="12" fill="currentColor">O</text>
    <line x1="${X(xMin)}" y1="${Y(m * xMin + b)}" x2="${X(xMax)}" y2="${Y(m * xMax + b)}" stroke="currentColor" stroke-width="2.5" clip-path="url(#clip730)" />
    ${label(0, b)}
    ${label(x1, y1)}
  </svg>
</div>`;

      const solveStep = minus
        ? `Adding $${s}$ to both sides gives $f(x) = ${lin(m, b)} + ${s}$, which simplifies to $f(x) = ${lin(m, fK)}$.`
        : `Subtracting $${s}$ from both sides gives $f(x) = ${lin(m, b)} - ${s}$, which simplifies to $f(x) = ${lin(m, fK)}$.`;

      return {
        questionText: `The graph of $y = ${shiftTex}$ is shown in the $xy$-plane. Which equation defines the linear function $f$?`,
        figureCode: svgCode,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The graph passes through the points $(0, ${b})$ and $(${x1}, ${y1})$, so its slope is $\\frac{${b} - ${par(y1)}}{0 - ${par(x1)}} = \\frac{${b - y1}}{${-x1}} = ${m}$. The point $(0, ${b})$ is on the $y$-axis, so it is the $y$-intercept, and the graph is the line $y = ${lin(m, b)}$. Since the graph is $y = ${shiftTex}$, it follows that $${shiftTex} = ${lin(m, b)}$. ${solveStep} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_730: no valid draw');
  }
};
