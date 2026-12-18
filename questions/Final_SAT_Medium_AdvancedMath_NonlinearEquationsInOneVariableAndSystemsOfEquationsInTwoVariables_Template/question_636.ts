import { getRandomInt, shuffle, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 636
 *
 * Given the graphs of a system in the xy-plane, identify the system.
 * Correct system: y = s x^2 + c (s = 1 or -1, vertex (0, c))
 *                 y = m x + c   (y-intercept c, slope 1, -1, 2 or -2)
 * The two curves intersect at (0, c) and at x = m / s.
 *
 * FIXES:
 * - Rebuilt the broken Mafs/JSX figure (it contained HTML comments and
 *   out-of-scope refs) as a plain SVG line graph per house style. Drawn
 *   curves use the live constant c so the figure matches the answer.
 * - Wrapped each option's equations in $...$ so MathJax renders them.
 * - Fixed unbalanced $ in the explanation (stray "is c$" / "intercept c and").
 */
export const generator_636 = {
  metadata: {
    id: "636",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // 1. Math setup
    // Parabola y = s x^2 + c (vertex (0, c)) and line y = m x + c.
    // They meet at x = 0 and at x = m / s, both whole numbers.
    // Before, the parabola always opened up and the line always had slope -1,
    // so the answer never changed shape between draws.
    const s = getRandomElement([1, -1]);
    const m = getRandomElement([1, -1, 2, -2]);
    const c = getRandomInt(2, 5);

    const quad = (sign: number, k: number) => `y = ${sign < 0 ? '-' : ''}x^2 ${k < 0 ? '-' : '+'} ${Math.abs(k)}`;
    const slopeTerm = (k: number) => (k === 1 ? 'x' : k === -1 ? '-x' : `${k}x`);
    const lineEq = (k: number) => `y = ${slopeTerm(k)} + ${c}`;

    // 2. SVG figure. One unit is the same length on both axes, there is a grid
    // line at every unit, and both curves run to the edge of the grid.
    // Before, labels were every 2 units with no line at the odd values, the
    // axes had no titles, and a "(0, c)" label was printed on top of the parabola.
    const u = 24;                         // pixels per unit
    const xMin = -6, xMax = 6;
    const yMin = s > 0 ? -2 : -5;
    const yMax = yMin + 12;
    const left = 34, top = 22;
    const width = left + (xMax - xMin) * u + 24;
    const height = top + (yMax - yMin) * u + 26;
    const sx = (x: number) => left + (x - xMin) * u;
    const sy = (y: number) => top + (yMax - y) * u;
    const num = (n: number) => (n < 0 ? `\u2212${-n}` : `${n}`);
    const seg = (x1: number, y1: number, x2: number, y2: number, style: string) =>
      `<line x1="${sx(x1)}" y1="${sy(y1)}" x2="${sx(x2)}" y2="${sy(y2)}" stroke="currentColor" ${style} />`;

    const parts: string[] = [];
    for (let gx = xMin; gx <= xMax; gx++) {
      parts.push(seg(gx, yMin, gx, yMax, 'stroke-opacity="0.18" stroke-width="1"'));
      if (gx % 2 === 0) parts.push(`<text x="${sx(gx)}" y="${sy(yMin) + 16}" text-anchor="middle" font-size="11" fill="currentColor">${num(gx)}</text>`);
    }
    for (let gy = yMin; gy <= yMax; gy++) {
      parts.push(seg(xMin, gy, xMax, gy, 'stroke-opacity="0.18" stroke-width="1"'));
      if (gy % 2 === 0) parts.push(`<text x="${sx(xMin) - 7}" y="${sy(gy) + 4}" text-anchor="end" font-size="11" fill="currentColor">${num(gy)}</text>`);
    }
    parts.push(seg(xMin, 0, xMax, 0, 'stroke-width="1.8"'));
    parts.push(seg(0, yMin, 0, yMax, 'stroke-width="1.8"'));
    parts.push(`<text x="${sx(xMax) + 8}" y="${sy(0) + 4}" font-size="13" font-style="italic" fill="currentColor">x</text>`);
    parts.push(`<text x="${sx(0)}" y="${top - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`);

    // Parabola, from edge to edge of the grid
    const half = Math.sqrt(s > 0 ? yMax - c : c - yMin);
    const paraPts: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const x = -half + (i / 80) * 2 * half;
      paraPts.push(`${sx(x).toFixed(1)},${sy(s * x * x + c).toFixed(1)}`);
    }
    parts.push(`<polyline points="${paraPts.join(' ')}" fill="none" stroke="#3b82f6" stroke-width="2.5" />`);

    // Line, cut where it leaves the grid
    const atTop = (yMax - c) / m, atBottom = (yMin - c) / m;
    const x1 = Math.max(xMin, Math.min(atTop, atBottom));
    const x2 = Math.min(xMax, Math.max(atTop, atBottom));
    parts.push(`<line x1="${sx(x1).toFixed(1)}" y1="${sy(m * x1 + c).toFixed(1)}" x2="${sx(x2).toFixed(1)}" y2="${sy(m * x2 + c).toFixed(1)}" stroke="#ef4444" stroke-width="2.5" />`);

    // The two points of intersection
    const xi = m / s;
    parts.push(`<circle cx="${sx(0)}" cy="${sy(c)}" r="3.5" fill="currentColor" />`);
    parts.push(`<circle cx="${sx(xi)}" cy="${sy(m * xi + c)}" r="3.5" fill="currentColor" />`);

    const figureCode = `
      <div style="width:100%;max-width:${width}px;margin:0 auto;">
      <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" role="img" aria-label="Graphs of a parabola and a line in the xy-plane">
        ${parts.join('')}
      </svg>
      </div>
    `;

    // 3. Options (each equation wrapped in $...$ for MathJax)
    const opens = s > 0 ? 'upward' : 'downward';
    const opensOther = s > 0 ? 'downward' : 'upward';
    const dir = m > 0 ? 'rises' : 'falls';
    const dirOther = m > 0 ? 'falls' : 'rises';
    const pair = (q: string, l: string) => `$${q}$ and $${l}$`;

    const optionsData = [
      { text: pair(quad(s, c), lineEq(m)), isCorrect: true, reason: '' },
      { text: pair(quad(-s, c), lineEq(m)), isCorrect: false, reason: `the graph of $${quad(-s, c)}$ opens ${opensOther}, but the parabola shown opens ${opens}` },
      { text: pair(quad(s, c), lineEq(-m)), isCorrect: false, reason: `the graph of $${lineEq(-m)}$ has a slope of $${-m}$, so it ${dirOther} from left to right, but the line shown ${dir}` },
      { text: pair(quad(s, -c), lineEq(m)), isCorrect: false, reason: `the graph of $${quad(s, -c)}$ has its vertex at $(0, -${c})$, but the vertex of the parabola shown is at $(0, ${c})$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The graphs of a system of equations are shown in the $xy$-plane. Which system of equations is represented by the graphs?`,
      figureCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The parabola opens ${opens}, so the coefficient of $x^2$ is ${s > 0 ? 'positive' : 'negative'}. Its vertex is at $(0, ${c})$, and 1 unit to the right it passes through $(1, ${c + s})$, so its equation is $${quad(s, c)}$. The line passes through $(0, ${c})$ and $(1, ${c + m})$, so its $y$-intercept is $(0, ${c})$ and its slope is $${m}$. Its equation is $${lineEq(m)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
