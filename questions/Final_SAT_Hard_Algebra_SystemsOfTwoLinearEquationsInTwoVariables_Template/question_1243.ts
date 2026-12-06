import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1243
 * Skill: Systems Of Two Linear Equations In Two Variables
 * Difficulty: Hard
 *
 * Description: Identify the system of equations (standard form) from a graph of
 * two intersecting lines.
 * Fixes (rebuild):
 * - correctAnswer now equals the correct option's exact text (was a bare letter).
 * - Distractors guaranteed pairwise-distinct via bounded whole-draw retry.
 * - Intersection-first construction: integer slopes/intercepts, clean integer
 *   standard form (A > 0), intersection at a visible integer lattice point.
 * - Figure rebuilt to house style (axes, grid, two lines, marked intersection)
 *   with values that always match the equations.
 * - Explanation computes from live variables, uses the shuffled letter, and
 *   explains every distractor.
 */
export const generator_1243 = {
  metadata: {
    id: "1243",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the graph had no axis numbers, so it could not be read; choices
    // printed 1x; when the slopes were 1 and -1 the "reversed slopes" choice was
    // the correct system with its equations in the other order (two right
    // answers); one wrong choice shifted the intercepts by random amounts; an
    // intercept could fall outside the graph; and the choices were display math.
    // Now: numbered axes, systems compared as unordered pairs, each wrong choice
    // from a real slip, every intercept visible, choices in inline math.

    // Convert y = m*x + b (integer m != 0) to standard form A*x + B*y = C
    // with A > 0. This form is unique for each line.
    const toStandard = (m: number, b: number) => {
      let A = m, B = -1, C = -b;
      if (A < 0) { A = -A; B = -B; C = -C; }
      return { A, B, C };
    };
    const fmtEq = (s: { A: number; B: number; C: number }) =>
      `${s.A === 1 ? '' : s.A}x ${s.B >= 0 ? '+' : '-'} y = ${s.C}`;
    const sysKey = (e1: string, e2: string) => [e1, e2].sort().join('|');
    const cases = (e1: string, e2: string) =>
      `$\\begin{cases} ${e1} \\\\ ${e2} \\end{cases}$`;

    const slopeChoices = [-3, -2, -1, 1, 2, 3];
    const R = 8; // graph window is [-R, R] on both axes

    let m1 = 0, m2 = 0, b1 = 0, b2 = 0, px = 0, py = 0;
    let eqs: { correct: [string, string]; slope: [string, string]; swap: [string, string]; sign: [string, string] } | null = null;
    for (let tries = 0; tries < 500 && !eqs; tries++) {
      px = getRandomElement([-3, -2, -1, 1, 2, 3]); // px != 0 keeps b1 != b2
      py = getRandomInt(-3, 3);
      m1 = getRandomElement(slopeChoices);
      m2 = getRandomElement(slopeChoices);
      if (m2 === m1) continue;
      b1 = py - m1 * px;
      b2 = py - m2 * px;
      // Both y-intercepts must be on the grid and readable.
      if (Math.abs(b1) > R - 2 || Math.abs(b2) > R - 2) continue;
      // A zero intercept would leave that line unchanged by the sign slip below.
      if (b1 === 0 || b2 === 0) continue;

      const correct: [string, string] = [fmtEq(toStandard(m1, b1)), fmtEq(toStandard(m2, b2))];
      // Slip 1: opposite slopes (lines read as slanting the other way).
      const slope: [string, string] = [fmtEq(toStandard(-m1, b1)), fmtEq(toStandard(-m2, b2))];
      // Slip 2: each slope paired with the other line's y-intercept.
      const swap: [string, string] = [fmtEq(toStandard(m1, b2)), fmtEq(toStandard(m2, b1))];
      // Slip 3: y = mx + b rewritten as mx - y = b (sign of the constant not changed).
      const flip = (m: number, b: number) => { const s = toStandard(m, b); return fmtEq({ ...s, C: -s.C }); };
      const sign: [string, string] = [flip(m1, b1), flip(m2, b2)];

      const keys = [correct, slope, swap, sign].map(([a, b]) => sysKey(a, b));
      if (new Set(keys).size !== 4) continue;
      eqs = { correct, slope, swap, sign };
    }
    if (!eqs) {
      // Fallback that passes every check: lines y = 2x + 1 and y = -x + 4 meet at (1, 3).
      m1 = 2; b1 = 1; m2 = -1; b2 = 4; px = 1; py = 3;
      eqs = {
        correct: ['2x - y = -1', 'x + y = 4'],
        slope: ['2x + y = 1', 'x - y = -4'],
        swap: ['2x - y = -4', 'x + y = 1'],
        sign: ['2x - y = 1', 'x + y = -4']
      };
    }

    // ----------------------------------------------------------------------
    // Figure: unit grid, numbered axes, the two lines, the intersection point.
    // ----------------------------------------------------------------------
    const size = 340, pad = 26;
    const mapX = (x: number) => pad + ((x + R) / (2 * R)) * (size - 2 * pad);
    const mapY = (y: number) => size - pad - ((y + R) / (2 * R)) * (size - 2 * pad);
    const f = (n: number) => Number(n.toFixed(2));

    // Clip y = m*x + b to the square window.
    const seg = (m: number, b: number) => {
      const xs = [-R, R, (R - b) / m, (-R - b) / m].filter(x => x >= -R && x <= R);
      const pts = xs.map(x => ({ x, y: m * x + b })).filter(p => p.y >= -R - 1e-9 && p.y <= R + 1e-9);
      pts.sort((a, c) => a.x - c.x);
      const p1 = pts[0], p2 = pts[pts.length - 1];
      return { x1: f(mapX(p1.x)), y1: f(mapY(p1.y)), x2: f(mapX(p2.x)), y2: f(mapY(p2.y)) };
    };
    const s1 = seg(m1, b1);
    const s2 = seg(m2, b2);

    const grid: string[] = [];
    const labels: string[] = [];
    for (let v = -R; v <= R; v++) {
      if (v === 0) continue;
      grid.push(`<line x1="${f(mapX(v))}" y1="${pad}" x2="${f(mapX(v))}" y2="${size - pad}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`);
      grid.push(`<line x1="${pad}" y1="${f(mapY(v))}" x2="${size - pad}" y2="${f(mapY(v))}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`);
      if (v % 2 === 0 && Math.abs(v) < R) {
        labels.push(`<text x="${f(mapX(v))}" y="${f(mapY(0) + 14)}" font-size="10" text-anchor="middle" fill="currentColor">${v}</text>`);
        labels.push(`<text x="${f(mapX(0) - 5)}" y="${f(mapY(v) + 3.5)}" font-size="10" text-anchor="end" fill="currentColor">${v}</text>`);
      }
    }

    const svgContent = `<div style="width:100%;max-width:460px;margin:0 auto;">
      <svg viewBox="0 0 ${size} ${size}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;">
        ${grid.join('')}
        <line x1="${f(mapX(0))}" y1="${pad}" x2="${f(mapX(0))}" y2="${size - pad}" stroke="currentColor" stroke-width="1.5"/>
        <line x1="${pad}" y1="${f(mapY(0))}" x2="${size - pad}" y2="${f(mapY(0))}" stroke="currentColor" stroke-width="1.5"/>
        <text x="${size - pad + 6}" y="${f(mapY(0) + 4)}" font-size="12" font-style="italic" fill="currentColor">x</text>
        <text x="${f(mapX(0) + 6)}" y="${pad - 8}" font-size="12" font-style="italic" fill="currentColor">y</text>
        <text x="${f(mapX(0) - 5)}" y="${f(mapY(0) + 14)}" font-size="10" text-anchor="end" fill="currentColor">0</text>
        ${labels.join('')}
        <line x1="${s1.x1}" y1="${s1.y1}" x2="${s1.x2}" y2="${s1.y2}" stroke="currentColor" stroke-width="2.5"/>
        <line x1="${s2.x1}" y1="${s2.y1}" x2="${s2.x2}" y2="${s2.y2}" stroke="currentColor" stroke-width="2.5" stroke-dasharray="7,5"/>
        <circle cx="${f(mapX(px))}" cy="${f(mapY(py))}" r="4" fill="currentColor"/>
      </svg>
    </div>`;

    // ----------------------------------------------------------------------
    // Options + shuffle.
    // ----------------------------------------------------------------------
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const optionsData = [
      { text: cases(...eqs.correct), isCorrect: true, reason: '' },
      { text: cases(...eqs.slope), isCorrect: false, reason: `it uses slopes of $${-m1}$ and $${-m2}$, the opposites of the slopes of the lines, so its lines slant the wrong way` },
      { text: cases(...eqs.swap), isCorrect: false, reason: `it pairs the slope of each line with the other line's $y$-intercept, giving the line with slope $${m1}$ a $y$-intercept of $${b2}$ instead of $${b1}$` },
      { text: cases(...eqs.sign), isCorrect: false, reason: `it has the wrong sign on the constants, which happens when $y = mx + b$ is rewritten as $mx - y = b$ instead of $mx - y = -b$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const rhs = (m: number, b: number) =>
      `${m === 1 ? '' : m === -1 ? '-' : m}x${b === 0 ? '' : b > 0 ? ` + ${b}` : ` - ${-b}`}`;
    const describe = (name: string, m: number, b: number, eq: string) =>
      `The ${name} line crosses the $y$-axis at $(0, ${b})$ and passes through $(${px}, ${py})$, so its slope is $\\frac{${py} - ${par(b)}}{${px}} = ${m}$ and its equation is $y = ${rhs(m, b)}$, which can be rewritten as $${eq}$.`;

    return {
      questionText: `Which system of linear equations is represented by the two lines shown in the graph?`,
      figureCode: svgContent,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation:
        `Choice ${correctOption.letter} is correct. ` +
        `${describe('solid', m1, b1, eqs.correct[0])} ` +
        `${describe('dashed', m2, b2, eqs.correct[1])} ` +
        `These two equations form the system in choice ${correctOption.letter}. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')
    };
  }
};
