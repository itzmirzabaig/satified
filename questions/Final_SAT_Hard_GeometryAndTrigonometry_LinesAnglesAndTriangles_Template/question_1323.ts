import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1323
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [angle: 100-150°, sides PS/WZ are extraneous]
 * - Difficulty factors: [Similar polygons, corresponding angles, extraneous information]
 * - Distractor patterns: [supplement 180-angle, angle/scale, angle*scale]
 * - Constraints: [Corresponding angles in similar quadrilaterals are congruent]
 * - Question type: [Figure→Multiple Choice]
 *
 * Intent: Quadrilaterals PQRS ~ WXYZ with P,Q,R corresponding to W,X,Y, so S
 * corresponds to Z. Corresponding angles of similar polygons are congruent, so
 * m∠Z = m∠S. The side lengths PS and WZ are extraneous. Answer = angleS.
 *
 * FIXED (review of site question 847):
 * - Before: the "divided by the scale factor" choice was Math.round(angle / k),
 *   so 104 / 3 showed as 35 (not exact); the multiplied choice could pass 360
 *   degrees; the figure was one fixed shape whose angle S was about 85 degrees
 *   while labeled 100 to 150, and whose size ratio (about 1.6) did not match
 *   PS / WZ = 2 or 3; the explanation did not start with the answer and the
 *   reasons did not name their values.
 * - Now: angle S is a multiple of k and k times angle S stays under 360, the
 *   figure is built from the real angle with WXYZ a true 1/k copy of PQRS, and
 *   the explanation follows the standard format with each value named.
 */

export const generator_1323 = {
  metadata: {
    id: "1323",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: angle S (the answer), integer scale factor k, extraneous sides.
    let angleS = 0, k = 2, WZ = 0, PS = 0;
    let d1 = 0, d2 = 0, d3 = 0;
    for (let tries = 0; tries < 200; tries++) {
      angleS = getRandomInt(100, 150);
      k = getRandomElement([2, 3]);
      WZ = getRandomInt(4, 15);
      PS = k * WZ;
      d1 = 180 - angleS;          // supplement
      d2 = angleS / k;            // divided the angle by the scale factor
      d3 = angleS * k;            // multiplied the angle by the scale factor
      if (angleS % k === 0 && d3 < 360 && new Set([angleS, d1, d2, d3]).size === 4) break;
    }

    const optionsData = [
      { text: `$${angleS}^\\circ$`, isCorrect: true, reason: '' },
      {
        text: `$${d2}^\\circ$`, isCorrect: false,
        reason: `$${d2}^\\circ$ is the measure of angle $S$ divided by the scale factor, $${angleS} \\div ${k}$, but similar figures have congruent corresponding angles; only the side lengths are divided by ${k}`
      },
      {
        text: `$${d3}^\\circ$`, isCorrect: false,
        reason: `$${d3}^\\circ$ is the measure of angle $S$ multiplied by the scale factor, $${angleS} \\cdot ${k}$, but angle measures do not change between similar figures`
      },
      {
        text: `$${d1}^\\circ$`, isCorrect: false,
        reason: `$${d1}^\\circ$ is the supplement of angle $S$, $180 - ${angleS}$, but corresponding angles of similar polygons are congruent, not supplementary`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 2: Figure. PQRS is built from the real angle S: in math coordinates
    // S = (0, 0), R on the positive x-axis, P at angle S from SR. Q completes a
    // convex quadrilateral. WXYZ is the same shape scaled by 1/k.
    type Pt = { x: number; y: number };
    const L = 1;                                   // PS in shape units
    const th = (angleS * Math.PI) / 180;
    const shape: Pt[] = [
      { x: L * Math.cos(th), y: L * Math.sin(th) },               // P
      { x: 1.35 * L, y: Math.max(L * Math.sin(th), 0.6 * L) + 0.12 * L }, // Q
      { x: 1.25 * L, y: 0 },                                       // R
      { x: 0, y: 0 }                                               // S
    ];
    const minX = Math.min(...shape.map(p => p.x));
    const maxX = Math.max(...shape.map(p => p.x));
    const maxY = Math.max(...shape.map(p => p.y));
    const W = 460, H = 250;
    const gap = 60;
    // px per shape unit for PQRS, shrunk when a wide (very obtuse) shape would
    // not fit both figures inside the view box with a 30 px margin.
    const big = Math.min(120, (W - 60 - gap) / ((maxX - minX) * (1 + 1 / k)));
    const small = big / k;
    const totalW = (maxX - minX) * (big + small) + gap;
    const left = (W - totalW) / 2;
    const baseY = 205;                             // both bottoms sit here
    const place = (s: number, x0: number): Pt[] =>
      shape.map(p => ({ x: +(x0 + (p.x - minX) * s).toFixed(1), y: +(baseY - p.y * s).toFixed(1) }));
    const A = place(big, left);
    const B = place(small, left + (maxX - minX) * big + gap);
    const poly = (pts: Pt[]) => pts.map(p => `${p.x},${p.y}`).join(' ');
    const centroid = (pts: Pt[]) => ({ x: pts.reduce((s, p) => s + p.x, 0) / 4, y: pts.reduce((s, p) => s + p.y, 0) / 4 });
    // Vertex label pushed outward from the centroid.
    const vlabel = (pts: Pt[], i: number, t: string) => {
      const c = centroid(pts), p = pts[i];
      const dx = p.x - c.x, dy = p.y - c.y, n = Math.hypot(dx, dy) || 1;
      return `<text x="${(p.x + (dx / n) * 14).toFixed(1)}" y="${(p.y + (dy / n) * 14 + 5).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">${t}</text>`;
    };
    // Side label on the outer side of segment p-q.
    const slabel = (pts: Pt[], i: number, j: number, t: string) => {
      const c = centroid(pts), p = pts[i], q = pts[j];
      const m = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
      // Unit normal of the side, flipped to point away from the centroid, so the
      // label never sits on the side even for a long thin shape.
      let nx = -(q.y - p.y), ny = q.x - p.x;
      const nn = Math.hypot(nx, ny) || 1;
      nx /= nn; ny /= nn;
      if (nx * (m.x - c.x) + ny * (m.y - c.y) < 0) { nx = -nx; ny = -ny; }
      return `<text x="${(m.x + nx * 13).toFixed(1)}" y="${(m.y + ny * 13 + 4).toFixed(1)}" text-anchor="middle" font-size="12" fill="currentColor">${t}</text>`;
    };
    // Angle S label inside the angle, on its bisector.
    const S = A[3];
    const bis = th / 2;
    const angLabel = `<text x="${(S.x + 30 * Math.cos(bis)).toFixed(1)}" y="${(S.y - 30 * Math.sin(bis) + 4).toFixed(1)}" text-anchor="middle" font-size="12" fill="currentColor">${angleS}&#176;</text>`;
    const arc = `<path d="M ${(S.x + 14).toFixed(1)} ${S.y} A 14 14 0 0 0 ${(S.x + 14 * Math.cos(th)).toFixed(1)} ${(S.y - 14 * Math.sin(th)).toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1"/>`;

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">`
      + `<polygon points="${poly(A)}" fill="none" stroke="currentColor" stroke-width="2"/>`
      + `<polygon points="${poly(B)}" fill="none" stroke="currentColor" stroke-width="2"/>`
      + vlabel(A, 0, 'P') + vlabel(A, 1, 'Q') + vlabel(A, 2, 'R') + vlabel(A, 3, 'S')
      + vlabel(B, 0, 'W') + vlabel(B, 1, 'X') + vlabel(B, 2, 'Y') + vlabel(B, 3, 'Z')
      + arc + angLabel
      + slabel(A, 0, 3, `${PS}`) + slabel(B, 0, 3, `${WZ}`)
      + `</svg></div>`;
    void maxY;

    return {
      questionText: `Quadrilaterals $PQRS$ and $WXYZ$ are similar, where $P$, $Q$, and $R$ correspond to $W$, $X$, and $Y$, respectively. The measure of $\\angle S$ is $${angleS}^\\circ$, and the side lengths are $PS=${PS}$ and $WZ=${WZ}$. What is the measure of $\\angle Z$, in degrees?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $P$, $Q$, and $R$ correspond to $W$, $X$, and $Y$, the remaining vertex $S$ corresponds to $Z$. Corresponding angles of similar polygons are congruent, so $m\\angle Z = m\\angle S = ${angleS}^\\circ$. The side lengths only give the scale factor, $\\frac{PS}{WZ} = \\frac{${PS}}{${WZ}} = ${k}$, and a scale factor changes lengths, not angle measures. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
