import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 808
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [integer slopes and intercepts; integer solution point]
 * - Difficulty factors: [Reading the solution of a linear system from its graph]
 * - Distractor patterns: [swapped coordinates, sign flips, off-by-one point]
 * - Constraints: [Both lines pass through an integer intersection; unique solution]
 * - Question type: [Multiple Choice with Figure]
 * - Figure generation: [Plain SVG: two lines meeting at the marked solution point]
 *
 * REBUILT (IMPORT_FAIL): the original imported a non-existent '../../types'
 * module and its figure IIFEs were corrupted (syntax error, out-of-scope refs,
 * lines that never computed y from x). It also posed an unsolvable "which of
 * these four graphs" prompt with a single rendered figure and hardcoded answer.
 * This rebuild keeps the intent (systems of two linear equations, graph,
 * intercept/point reasoning) as a well-posed "read the solution from the graph"
 * question. Answer-first construction guarantees clean integers and a provably
 * correct unique solution for every draw; the SVG is a house-style template
 * literal whose drawn lines match the displayed equations.
 */

export const generator_808 = {
  metadata: {
    id: "808",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1279): the wrong choices were random nearby points (off by one, reflected, shifted by
    // a random amount) with no reasons; the choices were not typeset; the lines were blue and red,
    // could run past the grid over the labels, and the graph was stretched (one unit across was
    // wider than one unit up); the dark solution dot vanished in dark mode; and the explanation
    // gave no algebra and no reason per choice. Now the wrong choices are real slips (reversed
    // coordinates, a y-intercept read as the solution, a sign error when solving, an x-intercept),
    // each with a reason naming its values; the graph is a true unit grid in currentColor with both
    // lines clipped to it; and the explanation solves the system step by step.
    const lo = -10, hi = 10;
    let px = 0, py = 0, m1 = 0, m2 = 0, b1 = 0, b2 = 0;
    do {
      px = getRandomInt(-4, 4);
      py = getRandomInt(-5, 5);
      const slopes = [-3, -2, -1, 1, 2, 3];
      m1 = getRandomElement(slopes);
      m2 = getRandomElement(slopes);
      b1 = py - m1 * px;
      b2 = py - m2 * px;
      // px is not 0 so the y-intercepts are not the solution; the y-intercepts stay on the grid.
    } while (px === 0 || m1 === m2 || Math.abs(b1) > 9 || Math.abs(b2) > 9);

    // "y = mx + b" with no 1x, no + -, no + 0.
    const rhs = (m: number, b: number) => {
      const mp = m === 1 ? 'x' : m === -1 ? '-x' : `${m}x`;
      return b > 0 ? `${mp} + ${b}` : b < 0 ? `${mp} - ${-b}` : mp;
    };
    const eq1 = `y = ${rhs(m1, b1)}`;
    const eq2 = `y = ${rhs(m2, b2)}`;
    const pt = (a: number, b: number) => `(${a}, ${b})`;
    // m times x, written as a substitution such as 2(-3) + 5.
    const sub = (m: number, b: number, x: number) => {
      const xs = `(${x})`;
      const mp = m === 1 ? xs : m === -1 ? `-${xs}` : `${m}${xs}`;
      return b > 0 ? `${mp} + ${b}` : b < 0 ? `${mp} - ${-b}` : mp;
    };
    const dm = m1 - m2, db = b2 - b1;
    const coef = dm === 1 ? 'x' : dm === -1 ? '-x' : `${dm}x`;

    // Candidate wrong choices, each a real slip with its own reason.
    type Cand = { x: number; y: number; reason: string };
    const cands: Cand[] = [];
    if (px !== py) cands.push({ x: py, y: px,
      reason: `$${pt(py, px)}$ lists the coordinates of the intersection point in reverse order` });
    cands.push({ x: 0, y: b1,
      reason: `$${pt(0, b1)}$ is where the line $${eq1}$ crosses the $y$-axis, not where the two lines intersect` });
    cands.push({ x: 0, y: b2,
      reason: `$${pt(0, b2)}$ is where the line $${eq2}$ crosses the $y$-axis, not where the two lines intersect` });
    const sx = -px, sy = m1 * sx + b1;
    cands.push({ x: sx, y: sy,
      reason: `$${pt(sx, sy)}$ comes from a sign error when solving: writing $${coef} = ${-db}$ instead of $${coef} = ${db}$ gives $x = ${sx}$, and then $${eq1}$ gives $y = ${sy}$` });
    for (const [m, b, e] of [[m1, b1, eq1], [m2, b2, eq2]] as [number, number, string][]) {
      if (b !== 0 && b % m === 0) {
        const xi = -b / m;
        cands.push({ x: xi, y: 0,
          reason: `$${pt(xi, 0)}$ is where the line $${e}$ crosses the $x$-axis, not where the two lines intersect` });
      }
    }
    const seen = new Set<string>([pt(px, py)]);
    const wrong: Cand[] = [];
    for (const c of shuffle(cands)) {
      const key = pt(c.x, c.y);
      if (wrong.length < 3 && !seen.has(key)) { seen.add(key); wrong.push(c); }
    }
    // Both y-intercepts and the sign slip are always distinct from each other and from the
    // solution (px is not 0 and m1 is not m2), so three wrong choices always exist.

    const optionsData = [
      { text: `$${pt(px, py)}$`, isCorrect: true, reason: '' },
      ...wrong.map(c => ({ text: `$${pt(c.x, c.y)}$`, isCorrect: false, reason: c.reason })),
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // Figure: unit grid from -10 to 10 on both axes at the same scale, currentColor only.
    const u = 18, pad = 26;
    const S = (hi - lo) * u + 2 * pad;
    const X = (x: number) => pad + (x - lo) * u;
    const Y = (y: number) => pad + (hi - y) * u;
    let grid = '';
    for (let t = lo; t <= hi; t++) {
      grid += `<line x1="${X(t)}" y1="${Y(lo)}" x2="${X(t)}" y2="${Y(hi)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      grid += `<line x1="${X(lo)}" y1="${Y(t)}" x2="${X(hi)}" y2="${Y(t)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
    }
    // A tick label is left out where either line would run through it.
    const clear = (ux: number, uy: number) =>
      [[m1, b1], [m2, b2]].every(([m, b]) => Math.abs(uy - (m * ux + b)) / Math.sqrt(1 + m * m) >= 0.6);
    let labels = '';
    for (let t = lo + 2; t < hi; t += 2) {
      if (t === 0) continue;
      if (clear(t, -0.6)) labels += `<text x="${X(t)}" y="${Y(0) + 14}" text-anchor="middle" font-size="10" fill="currentColor">${t}</text>`;
      if (clear(-0.6, t)) labels += `<text x="${X(0) - 5}" y="${Y(t) + 3.5}" text-anchor="end" font-size="10" fill="currentColor">${t}</text>`;
    }
    if (clear(-0.5, -0.6)) labels += `<text x="${X(0) - 5}" y="${Y(0) + 14}" text-anchor="end" font-size="10" fill="currentColor">0</text>`;
    labels += `<text x="${X(hi) + 6}" y="${Y(0) + 4}" font-size="13" font-style="italic" fill="currentColor">x</text>`;
    labels += `<text x="${X(0)}" y="${Y(hi) - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`;
    // Each line clipped to the grid square.
    const seg = (m: number, b: number) => {
      const xa = (lo - b) / m, xb = (hi - b) / m;
      const l1 = Math.max(lo, Math.min(xa, xb));
      const l2 = Math.min(hi, Math.max(xa, xb));
      return `<line x1="${X(l1).toFixed(1)}" y1="${Y(m * l1 + b).toFixed(1)}" x2="${X(l2).toFixed(1)}" y2="${Y(m * l2 + b).toFixed(1)}" stroke="currentColor" stroke-width="2.5"/>`;
    };
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${S} ${S}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">` +
      grid +
      `<line x1="${X(lo)}" y1="${Y(0)}" x2="${X(hi)}" y2="${Y(0)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${X(0)}" y1="${Y(lo)}" x2="${X(0)}" y2="${Y(hi)}" stroke="currentColor" stroke-width="1.5"/>` +
      seg(m1, b1) + seg(m2, b2) + labels +
      `</svg></div>`;

    const questionText = `The graphs of the equations $${eq1}$ and $${eq2}$ are shown in the $xy$-plane. What is the solution $(x, y)$ to the system of these two equations?`;

    const explanation = `Choice ${correctOption.letter} is correct. The solution to the system is the point where the two lines intersect, so it satisfies both equations. Setting the right sides equal gives $${rhs(m1, b1)} = ${rhs(m2, b2)}$. Collecting the $x$ terms on the left and the constants on the right gives $${coef} = ${db}$, so $x = ${px}$. Substituting $x = ${px}$ into $${eq1}$ gives $y = ${sub(m1, b1, px)} = ${py}$, and substituting it into $${eq2}$ also gives $y = ${sub(m2, b2, px)} = ${py}$. The graph shows the lines crossing at $${pt(px, py)}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
