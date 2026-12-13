import { getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1463
 *
 * ANALYSIS:
 * - Context: Right Triangle Trigonometry (Cosine Ratio).
 * - Given: Length of the leg adjacent to angle x and the hypotenuse.
 * - Find: cos(x).
 * - Logic: cos(x) = Adj / Hyp.
 *
 * Fix (review): the stem said "shown above"; the explanation did not start with
 * the answer and used markdown bullets; the figure was a fixed shape, so for
 * some triples the shorter leg was drawn longer; the adjacent leg was always the
 * shorter leg. Now the stem says "shown", the explanation is plain sentences
 * opening with The correct answer is, the figure is drawn to scale, and either
 * leg can be the adjacent one. Triples are primitive so the answer is already
 * reduced and fits in 5 characters.
 */

export const generator_1463 = {
  metadata: {
    id: "1463",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Easy"
  },

  generate: (): QuestionData => {
    const triples: [number, number, number][] = [
      [8, 15, 17],
      [7, 24, 25],
      [20, 21, 29],
      [12, 35, 37],
      [9, 40, 41],
      [11, 60, 61],
      [28, 45, 53],
      [33, 56, 65]
    ];
    // Redraw when the adjacent leg is under 0.3 of the opposite leg: the
    // triangle would be drawn too narrow for the angle label to fit.
    let p: number, q: number, hyp: number, adj: number, opp: number;
    do {
      [p, q, hyp] = getRandomElement(triples);
      const swap = getRandomElement([true, false]);
      adj = swap ? q : p;
      opp = swap ? p : q;
    } while (adj / opp < 0.3);

    // Figure drawn to scale: angle x at bottom left, right angle at bottom right,
    // adjacent leg horizontal, opposite leg vertical.
    const maxW = 300, maxH = 190;
    const sc = Math.min(maxW / adj, maxH / opp);
    const H = Math.round(adj * sc * 10) / 10;
    const V = Math.round(opp * sc * 10) / 10;
    const Lx = 20, Ly = 20 + V;          // angle x vertex
    const Cx = Lx + H, Cy = Ly;          // right angle vertex
    const Tx = Cx, Ty = 20;              // top vertex
    const theta = Math.atan2(opp, adj);
    const ar = Math.round(Math.min(30, H * 0.4) * 10) / 10;
    const ax = Math.round((Lx + ar * Math.cos(theta)) * 10) / 10;
    const ay = Math.round((Ly - ar * Math.sin(theta)) * 10) / 10;
    // Angle label: for wide angles, along the bisector just outside the arc;
    // for narrow angles (under 30 degrees), just above the base and far enough
    // from the vertex that the wedge is taller than the text.
    let lx: number, ly: number;
    if (theta < Math.PI / 6) {
      const d = Math.max(ar + 8, 17 / Math.tan(theta));
      lx = Math.round((Lx + d) * 10) / 10;
      ly = Ly - 4;
    } else {
      const lr = ar + 16;
      lx = Math.round((Lx + lr * Math.cos(theta / 2)) * 10) / 10;
      ly = Math.round((Ly - lr * Math.sin(theta / 2) + 5) * 10) / 10;
    }
    const mk = Math.min(14, H / 4, V / 4);
    const L = Math.sqrt(H * H + V * V);
    const mx = (Lx + Tx) / 2, my = (Ly + Ty) / 2;
    // Outward normal from the hypotenuse (up and to the left).
    const hx = Math.round((mx - (V / L) * 14) * 10) / 10;
    const hy = Math.round((my - (H / L) * 14) * 10) / 10;
    const vbW = Math.ceil(Cx + 20);
    const vbH = Math.ceil(Ly + 30);
    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${vbW} ${vbH}" style="width:100%;max-width:${vbW + 40}px;height:auto;display:block;margin:0 auto;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">
<polygon points="${Lx},${Ly} ${Cx},${Cy} ${Tx},${Ty}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<polyline points="${Cx},${Cy - mk} ${Cx - mk},${Cy - mk} ${Cx - mk},${Cy}" fill="none" stroke="currentColor" stroke-width="1.5" />
<path d="M ${Lx + ar} ${Ly} A ${ar} ${ar} 0 0 0 ${ax} ${ay}" fill="none" stroke="currentColor" stroke-width="1.5" />
<text x="${lx}" y="${ly}" font-size="15" font-style="italic" fill="currentColor">x°</text>
<text x="${(Lx + Cx) / 2}" y="${Cy + 22}" font-size="15" fill="currentColor" text-anchor="middle">${adj}</text>
<text x="${hx}" y="${hy + 5}" font-size="15" fill="currentColor" text-anchor="end">${hyp}</text>
</svg></div>`;

    return {
      questionText: `In the right triangle shown, what is the value of $\\cos x^{\\circ}$?`,
      figureCode: svgCode,
      options: [],
      correctAnswer: `${adj}/${hyp}`,
      explanation: `The correct answer is $\\frac{${adj}}{${hyp}}$, which can be entered as ${adj}/${hyp}. In a right triangle, the cosine of an acute angle is the length of the leg adjacent to the angle divided by the length of the hypotenuse. In the figure, the leg adjacent to the angle with measure $x^{\\circ}$ has length ${adj}, and the hypotenuse, the side opposite the right angle, has length ${hyp}. Therefore, $\\cos x^{\\circ} = \\frac{${adj}}{${hyp}}$.`
    };
  }
};
