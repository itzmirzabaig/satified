import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1348
 * 
 * FIXES:
 * - Replaced broken code with a clean SVG 30-60-90 triangle.
 * - Fixed LaTeX formatting for square roots and degree symbols.
 * - Ensured mathematical consistency between the perimeter string and the side calculation.
 *
 * FIXED (angle arcs floating off the sides):
 * - The 30 and 60 degree arcs used HARD-CODED pixel endpoints from an old,
 * - differently-scaled sketch, so they did not touch the hypotenuse (the 60
 * - degree arc's endpoint was ~18px off the line, its label ~22px from the
 * - arc) and both arcs bowed away from their vertices (wrong sweep flags).
 * - Arc endpoints are now COMPUTED from the drawn geometry: each arc runs
 * - from a point on the base/vertical leg to a point on the actual
 * - hypotenuse (direction from atan2 of the drawn side vector — safe here,
 * - fixed angles, no branch cuts), and each label sits on its arc's
 * - bisector. The right-angle mark, triangle, stem, answer, and explanation
 * - are unchanged.
 */

export const generator_1348 = {
  metadata: {
    id: "1348",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Triangle with angles 30, 60, 90: sides x (short leg), x sqrt(3) (long leg),
    // 2x (hypotenuse). Perimeter = 3x + x sqrt(3); the question asks for 2x.
    const x = getRandomInt(4, 12);
    const termConst = 3 * x; // "A"
    const termRad = x;       // "B"
    const longestSide = 2 * x;

    // FIXED (review of site question 875): the 30° arc and label used atan2 angles
    // that wrapped from 180° to -150°, so the bisector pointed out of the triangle and
    // the 30° label floated far to the right of the figure. Each arc and label now uses
    // the sum of the unit vectors along its two sides, which always points inside the
    // angle. The explanation said "Choice 20 is correct" on a question with no
    // choices, used markdown bold and bullets, and hyphenated 30-60-90; it is now
    // plain sentences starting with the answer.
    const W = 320, H = 220;
    const shortPx = 110;
    const longPx = shortPx * Math.sqrt(3);
    const R = { x: 50, y: 180 };                 // right angle vertex
    const Top = { x: R.x, y: R.y - shortPx };    // 60° vertex (top of the short leg)
    const Far = { x: R.x + longPx, y: R.y };     // 30° vertex (end of the long leg)

    const unit = (p: { x: number; y: number }, q: { x: number; y: number }) => {
      const dx = q.x - p.x, dy = q.y - p.y, L = Math.sqrt(dx * dx + dy * dy);
      return { x: dx / L, y: dy / L };
    };
    // arc at vertex V between the rays toward P and Q, with a label on the bisector
    const angleMark = (V: { x: number; y: number }, P: { x: number; y: number }, Q: { x: number; y: number }, r: number, labelDist: number, label: string) => {
      const u1 = unit(V, P), u2 = unit(V, Q);
      const s = { x: V.x + r * u1.x, y: V.y + r * u1.y };
      const e = { x: V.x + r * u2.x, y: V.y + r * u2.y };
      const cross = u1.x * u2.y - u1.y * u2.x;   // > 0 means clockwise on screen
      const sweep = cross > 0 ? 1 : 0;
      const bx = u1.x + u2.x, by = u1.y + u2.y, bl = Math.sqrt(bx * bx + by * by);
      const lx = V.x + labelDist * bx / bl, ly = V.y + labelDist * by / bl;
      return `<path d="M ${s.x.toFixed(1)} ${s.y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${e.x.toFixed(1)} ${e.y.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
        `<text x="${lx.toFixed(1)}" y="${(ly + 5).toFixed(1)}" fill="currentColor" font-size="14" text-anchor="middle">${label}</text>`;
    };

    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="30 50 ${W - 70} ${H - 60}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${R.x},${R.y} ${Far.x.toFixed(1)},${Far.y} ${Top.x},${Top.y}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<polyline points="${R.x},${R.y - 14} ${R.x + 14},${R.y - 14} ${R.x + 14},${R.y}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      angleMark(Far, R, Top, 36, 58, '30°') +
      angleMark(Top, R, Far, 24, 42, '60°') +
      `</svg></div>`;

    return {
      questionText: `A triangle with angle measures $30^{\\circ}$, $60^{\\circ}$, and $90^{\\circ}$ has a perimeter of $${termConst} + ${termRad}\\sqrt{3}$. What is the length of the longest side of the triangle?`,
      figureCode: svgCode,
      options: [], // Fill in the blank
      correctAnswer: longestSide.toString(),
      explanation: `The correct answer is ${longestSide}. In a triangle with angle measures $30^{\\circ}$, $60^{\\circ}$, and $90^{\\circ}$, if the shortest side (opposite the $30^{\\circ}$ angle) has length $s$, then the longer leg (opposite the $60^{\\circ}$ angle) has length $s\\sqrt{3}$ and the hypotenuse (opposite the $90^{\\circ}$ angle) has length $2s$. The perimeter is then $s + s\\sqrt{3} + 2s = 3s + s\\sqrt{3}$. Setting this equal to the given perimeter, $3s + s\\sqrt{3} = ${termConst} + ${termRad}\\sqrt{3}$, so $3s = ${termConst}$ and $s = ${x}$ (which also matches $s\\sqrt{3} = ${termRad}\\sqrt{3}$). The longest side is the hypotenuse, whose length is $2s = 2(${x}) = ${longestSide}$.`
    };
  }
};
