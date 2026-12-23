import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 876
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [ST: 10-18, QP: 12-20, PR: 15-25, QR: 20-30]
 * - Difficulty factors: [Similar triangles, corresponding sides, setting up proportion]
 * - Distractor patterns: [B: wrong correspondence, C: wrong sides used, D: wrong ratio direction]
 * - Constraints: [Triangle QPR ~ Triangle STR, maintain similarity ratio]
 * - Question type: [Figure->Multiple Choice Text]
 * - Figure generation: [Two similar triangles sharing angle at R]
 *
 * FIXED:
 * - Rebuilt corrupted figure IIFEs into a single plain-SVG template literal
 *   (nested similar right triangles sharing vertex R); side labels use the
 *   live values ST, QP, PR, QR every draw.
 * - Collapsed doubled backslashes (\\\\ -> \\) so MathJax renders \frac, \triangle,
 *   \overline, \sim, \cdot correctly.
 * - Correct answer SR = ST*QR/QP shown as an exact (unsimplified) fraction.
 * - Distractors are distinct misconception fractions; a bounded retry (<=50)
 *   redraws inputs on the rare draw where two option VALUES coincide, so no
 *   two options are ever numerically equal.
 */

export const generator_876 = {
  metadata: {
    id: "876",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  // Fixed (Q1347): every choice was an unsimplified fraction such as 4872/84 even though the
  // answer was always a whole number, products over 1,000 had no comma, "cross-multiplying" was
  // hyphenated, reasons named no values, the figure always drew the same shape whatever the side
  // lengths (and its blue strokes ignored dark mode), and every draw gave ST and asked for SR. Now
  // all choices are whole numbers, the figure is drawn to scale in currentColor, any side of
  // triangle STR can be given and any other side asked for, and the three wrong choices are real
  // slips (inverted proportion, wrong corresponding side, subtracting instead of scaling) whose
  // reasons name their values.
  generate: (): QuestionData => {
    // Right triangle QPR with the right angle at P: QP and PR are legs, QR is the hypotenuse.
    // Triangle STR shares vertex R, with S on QR and T on PR, so Q<->S, P<->T, R<->R.
    const baseTriples: [number, number, number][] = [
      [3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [20, 21, 29], [21, 20, 29]
    ];
    type Side = 'ST' | 'TR' | 'SR';
    const bigOf: Record<Side, string> = { ST: 'QP', TR: 'PR', SR: 'QR' };
    const sides: Side[] = ['ST', 'TR', 'SR'];
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    for (;;) {
      const [la, lb, lc] = getRandomElement(baseTriples);
      const k = getRandomInt(2, 4);                 // QP = k * ST, and so on
      const j = getRandomInt(1, 4);
      const m = k * j;                              // multiple of k so STR has whole sides
      const big: Record<Side, number> = { ST: la * m, TR: lb * m, SR: lc * m };
      if (big.SR > 120) continue;
      const small: Record<Side, number> = { ST: big.ST / k, TR: big.TR / k, SR: big.SR / k };
      if (Math.min(small.ST, small.TR) < 3) continue;

      const known = getRandomElement(sides);
      const asked = getRandomElement(sides.filter(s => s !== known));
      const third = sides.find(s => s !== known && s !== asked)!;
      const K = small[known], BK = big[known], BA = big[asked];
      const correct = small[asked];

      const inverted = BA * BK / K;                 // from BK/K = asked/BA
      const additive = BA - (BK - K);               // same difference instead of same ratio
      if (additive <= 0) continue;

      const wrong = [
        { value: inverted, reason: `$${fmt(inverted)}$ comes from inverting one of the ratios, $\\frac{${BK}}{${K}} = \\frac{${asked}}{${BA}}$, which makes $${asked}$ longer than $${bigOf[asked]}$` },
        { value: small[third], reason: `$${small[third]}$ is the length of $\\overline{${third}}$, which corresponds to $\\overline{${bigOf[third]}}$, not the length of $\\overline{${asked}}$` },
        { value: additive, reason: `$${additive}$ is $${BA} - (${BK} - ${K})$, which subtracts the same amount from each side instead of dividing each side by the same scale factor` }
      ];
      const values = [correct, ...wrong.map(w => w.value)];
      if (new Set(values).size !== 4) continue;

      // Figure drawn to scale: legs QP (vertical, la) and PR (horizontal, lb).
      const s = Math.min(280 / lb, 210 / la);
      const wPx = lb * s, hPx = la * s;
      const W = 360, H = Math.round(hPx + 60);
      const Px = 40 + (280 - wPx) / 2, Py = 25 + hPx;
      const Qx = Px, Qy = Py - hPx;
      const Rx = Px + wPx, Ry = Py;
      const r = 1 / k;
      const Sx = Rx + (Qx - Rx) * r, Sy = Ry + (Qy - Ry) * r;
      const Tx = Sx, Ty = Py;
      if (Math.min(Rx - Tx, Ty - Sy) < 26) continue; // keep triangle STR readable
      const f1 = (n: number) => n.toFixed(1);
      // Unit normal to QR pointing away from the triangle (up and to the right).
      const len = Math.hypot(Rx - Qx, Ry - Qy);
      const nx = (Ry - Qy) / len, ny = -(Rx - Qx) / len;
      const mk = Math.min(12, (Ty - Sy) / 3, (Rx - Tx) / 3);
      const svg =
        `<div style="width:100%;max-width:460px;margin:0 auto;">` +
        `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
        `<polygon points="${f1(Qx)},${f1(Qy)} ${f1(Px)},${f1(Py)} ${f1(Rx)},${f1(Ry)}" fill="none" stroke="currentColor" stroke-width="2"/>` +
        `<line x1="${f1(Sx)}" y1="${f1(Sy)}" x2="${f1(Tx)}" y2="${f1(Ty)}" stroke="currentColor" stroke-width="2"/>` +
        `<path d="M ${f1(Px + 12)} ${f1(Py)} L ${f1(Px + 12)} ${f1(Py - 12)} L ${f1(Px)} ${f1(Py - 12)}" fill="none" stroke="currentColor" stroke-width="1.2"/>` +
        `<path d="M ${f1(Tx + mk)} ${f1(Ty)} L ${f1(Tx + mk)} ${f1(Ty - mk)} L ${f1(Tx)} ${f1(Ty - mk)}" fill="none" stroke="currentColor" stroke-width="1.2"/>` +
        `<text x="${f1(Qx - 8)}" y="${f1(Qy + 5)}" text-anchor="end" font-size="16" font-style="italic" fill="currentColor">Q</text>` +
        `<text x="${f1(Px - 8)}" y="${f1(Py + 14)}" text-anchor="end" font-size="16" font-style="italic" fill="currentColor">P</text>` +
        `<text x="${f1(Rx + 8)}" y="${f1(Ry + 14)}" font-size="16" font-style="italic" fill="currentColor">R</text>` +
        `<text x="${f1(Sx + nx * 14)}" y="${f1(Sy + ny * 14 + 5)}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">S</text>` +
        `<text x="${f1(Tx)}" y="${f1(Ty + 20)}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">T</text>` +
        `</svg></div>`;

      const optionsData = shuffle([
        { text: `$${fmt(correct)}$`, isCorrect: true, reason: '' },
        ...wrong.map(w => ({ text: `$${fmt(w.value)}$`, isCorrect: false, reason: w.reason }))
      ]).map((opt, index) => ({ ...opt, letter: String.fromCharCode(65 + index) }));

      const correctOption = optionsData.find(o => o.isCorrect)!;
      const incorrectOptions = optionsData.filter(o => !o.isCorrect);

      const steps = `Since $\\triangle QPR \\sim \\triangle STR$ with $Q$, $P$, and $R$ corresponding to $S$, $T$, and $R$, respectively, side $\\overline{${known}}$ corresponds to side $\\overline{${bigOf[known]}}$ and side $\\overline{${asked}}$ corresponds to side $\\overline{${bigOf[asked]}}$. Corresponding sides are proportional, so $\\frac{${asked}}{${bigOf[asked]}} = \\frac{${known}}{${bigOf[known]}}$. Substituting the given lengths gives $\\frac{${asked}}{${BA}} = \\frac{${K}}{${BK}}$. Multiplying both sides by $${BA}$ gives $${asked} = \\frac{${K} \\cdot ${BA}}{${BK}} = \\frac{${fmt(K * BA)}}{${BK}} = ${correct}$.`;

      return {
        questionText: `In the figure, $\\triangle QPR$ is similar to $\\triangle STR$, with $Q$, $P$, and $R$ corresponding to $S$, $T$, and $R$, respectively. The lengths of $\\overline{QP}$, $\\overline{PR}$, $\\overline{QR}$, and $\\overline{${known}}$ are $${big.ST}$, $${big.TR}$, $${big.SR}$, and $${K}$, respectively. What is the length of $\\overline{${asked}}$?`,
        figureCode: svg,
        options: optionsData.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${steps} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
  }
};
