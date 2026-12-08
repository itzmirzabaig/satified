import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1337
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [area range: 48-60, height values create fractions]
 * - Difficulty factors: [Similar triangles, area bounds, integer constraint on y]
 * - Distractor patterns: [N/A - fill in the blank]
 * - Constraints: [Similar triangles give ratio x/y, area = base*y/2]
 * - Question type: [Figure→Fill in the blank]
 *
 * MATH: Right triangle ABC with the right angle at C. A(0,0), C(b,0), B(b,y),
 * so AC = b (base) and BC = y (height). A vertical segment drawn at horizontal
 * distance s from A meets the hypotenuse AB; its height is x. Because that
 * segment is parallel to BC, the small triangle cut off at A is similar to
 * triangle ABC, giving x/y = s/b, i.e. x = y*(s/b). The area of ABC is
 * (1/2)*b*y. The area window is built to admit EXACTLY ONE integer y, so x is a
 * single well-defined value (a clean integer). Fill-in answer: one number.
 *
 * FIXED (the word "overline" showing in the text — same as Question 1333):
 * - The stem and explanation wrote LaTeX commands with FOUR backslashes
 *   (\\\\overline, \\\\frac, \\\\cdot, \\\\le) — two backslashes at runtime —
 *   so the renderer treated \\ as a row break and displayed the command name
 *   as literal text. Now the standard two-in-source form (\\overline ->
 *   \overline at runtime), which renders the line over the segment as
 *   intended. No other content changed.
 */

export const generator_1337 = {
  metadata: {
    id: "1337",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => {
      a = Math.abs(a); b = Math.abs(b);
      return b === 0 ? a : gcd(b, a % b);
    };

    // Build the set of valid constructions once, then pick one at random. Each
    // is guaranteed to yield a UNIQUE integer y inside the area window and an
    // integer x, so the fill-in answer is a single number for every draw.
    type C = { p: number; q: number; b: number; s: number; y: number; x: number; minArea: number; maxArea: number };
    const constructions: C[] = [];
    for (let q = 2; q <= 6; q++) {
      for (let p = 1; p < q; p++) {
        if (gcd(p, q) !== 1) continue;
        // AD at least a third of AC, so triangle ADE is big enough to show its
        // right angle mark and the x label clearly (AD = 2 of 12 was a sliver).
        if (3 * p < q) continue;
        for (let m = 1; m <= 8; m++) {
          const b = q * m, s = p * m;
          if (b < 8 || b > 16) continue;
          for (let n = 1; n <= 8; n++) {
            const y = q * n, x = p * n;
            if (y < 6 || y > 14) continue;
            const area = (b * y) / 2;
            if (!Number.isInteger(area)) continue;
            const step = b / 2; // area difference between consecutive integer y
            const minArea = Math.ceil(area - step + 1);
            const maxArea = Math.floor(area + step - 1);
            if (minArea < 10 || maxArea > 120 || minArea >= maxArea) continue;
            // verify uniqueness: exactly one integer y has area in [min,max]
            const yLo = Math.ceil((2 * minArea) / b), yHi = Math.floor((2 * maxArea) / b);
            let count = 0, theY = -1;
            for (let yy = Math.max(1, yLo); yy <= yHi; yy++) {
              const a = (b * yy) / 2;
              if (a >= minArea && a <= maxArea) { count++; theY = yy; }
            }
            if (count === 1 && theY === y) constructions.push({ p, q, b, s, y, x, minArea, maxArea });
          }
        }
      }
    }

    const c = getRandomElement(constructions);
    const { p, q, b, s, y, x, minArea, maxArea } = c;

    // Before: the stem and the figure never gave AC or the distance from A to the
    // segment x (the figure had no lengths at all, only faint axes), so x could not
    // be found; the stem also said "figure above", the explanation did not start
    // with the answer, and the figure was stretched (x and y scaled differently).
    // Now D and E are named, AD and DC are given in the stem and labeled in the
    // figure, the figure uses one uniform scale with no axes, and the explanation
    // shows every step.
    const dc = b - s;
    const W = 420, PL = 40, PR = 40, PT = 30, PB = 52;
    const sc = Math.min((W - PL - PR) / b, 260 / y);
    const H = Math.round(PT + y * sc + PB);
    const ox = (W - b * sc) / 2;
    const mx = (vx: number) => ox + vx * sc;
    const my = (vy: number) => PT + (y - vy) * sc;
    const line = (x1: number, y1: number, x2: number, y2: number, w = 2.4) =>
      `<line x1="${mx(x1).toFixed(1)}" y1="${my(y1).toFixed(1)}" x2="${mx(x2).toFixed(1)}" y2="${my(y2).toFixed(1)}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round"/>`;
    const text = (vx: number, vy: number, t: string, dx = 0, dy = 0, italic = true) =>
      `<text x="${(mx(vx) + dx).toFixed(1)}" y="${(my(vy) + dy).toFixed(1)}" text-anchor="middle" font-size="15"${italic ? ' font-style="italic"' : ''} fill="currentColor">${t}</text>`;
    const dot = (vx: number, vy: number) =>
      `<circle cx="${mx(vx).toFixed(1)}" cy="${my(vy).toFixed(1)}" r="3" fill="currentColor"/>`;
    const sq = 12; // right angle mark size in px
    const rightMark = (vx: number) =>
      `<path d="M ${(mx(vx) - sq).toFixed(1)} ${my(0).toFixed(1)} L ${(mx(vx) - sq).toFixed(1)} ${(my(0) - sq).toFixed(1)} L ${mx(vx).toFixed(1)} ${(my(0) - sq).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1.3"/>`;
    const ex = (y * s) / b; // height of E above AC
    const figureCode =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      line(0, 0, b, 0) +      // AC
      line(b, 0, b, y) +      // CB
      line(0, 0, b, y) +      // AB
      line(s, 0, s, ex, 2) +  // DE
      rightMark(b) + rightMark(s) +
      dot(0, 0) + dot(s, 0) + dot(b, 0) + dot(b, y) + dot(s, ex) +
      text(0, 0, 'A', -12, 5) +
      text(s, 0, 'D', 0, 20) +
      text(b, 0, 'C', 12, 5) +
      text(b, y, 'B', 12, -4) +
      text(s, ex, 'E', -12, -4) +
      text(s, ex / 2, 'x', -11, 5) +
      text(b, y / 2, 'y', 13, 5) +
      text(s / 2, 0, `${s}`, 0, 40, false) +
      text(s + dc / 2, 0, `${dc}`, 0, 40, false) +
      `</svg></div>`;

    const g2 = (n: number, d: number) => { const g = gcd(n, d); return { n: n / g, d: d / g }; };
    const fracTex = (n: number, d: number) => { const r = g2(n, d); return r.d === 1 ? `${r.n}` : `\\frac{${r.n}}{${r.d}}`; };
    const lo = fracTex(2 * minArea, b), hi = fracTex(2 * maxArea, b);

    return {
      questionText: `In the figure, triangle $ABC$ has a right angle at $C$. Point $D$ lies on $\\overline{AC}$ and point $E$ lies on $\\overline{AB}$ so that $\\overline{DE}$ is perpendicular to $\\overline{AC}$, with $AD = ${s}$, $DC = ${dc}$, $DE = x$, and $BC = y$. The area of triangle $ABC$ is at least ${minArea} and no more than ${maxArea}. If $y$ is an integer, what is the value of $x$?`,
      figureCode,
      options: [],
      correctAnswer: `${x}`,
      explanation: `The correct answer is ${x}. Since $AC = AD + DC = ${s} + ${dc} = ${b}$, the area of triangle $ABC$ is $\\frac{1}{2}\\cdot AC\\cdot BC = \\frac{1}{2}\\cdot ${b}\\cdot y$. The area is at least ${minArea} and no more than ${maxArea}, so $${minArea} \\le \\frac{1}{2}\\cdot ${b}\\cdot y \\le ${maxArea}$. Multiplying each part by 2 gives $${2 * minArea} \\le ${b}y \\le ${2 * maxArea}$, and dividing each part by ${b} gives $${lo} \\le y \\le ${hi}$. The only integer in this interval is $y = ${y}$. Both $\\overline{DE}$ and $\\overline{BC}$ are perpendicular to $\\overline{AC}$, so $\\overline{DE}$ is parallel to $\\overline{BC}$, and triangles $ADE$ and $ACB$ share angle $A$. So the triangles are similar, and $\\frac{DE}{CB} = \\frac{AD}{AC}$, which gives $\\frac{x}{${y}} = \\frac{${s}}{${b}}$. Therefore $x = ${y}\\cdot\\frac{${s}}{${b}} = ${x}$.`
    };
  }
};
