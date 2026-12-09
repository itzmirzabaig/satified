import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1456
 *
 * ANALYSIS:
 * - Geometry: Intersecting lines (Hourglass/Bowtie shape).
 * - Concept: Similar Triangles (AA similarity due to parallel lines).
 * - Given: MR, LR, RP.
 * - Find: LQ = LR + RQ.
 * - Logic: MR/RP = LR/RQ => RQ = LR * (RP/MR).
 *
 * FIXED (review of site question 867):
 * - Two wrong choices were the answer's numerator plus MR and minus 2 * MR (random
 *   offsets, one could even be 0), and no wrong choice had a reason. Now the wrong
 *   choices are real slips: RQ alone (forgot to add LR), the inverted proportion
 *   RQ / LR = MR / RP, and that inverted RQ alone. All four values are always
 *   distinct (see the comment at STEP 2).
 * - Stem said "figure above"; explanation was broken over many lines and used
 *   the hyphenated "Angle-Angle"; choices were plain a/b text.
 * - Figure was a fixed 250 px high SVG with no width wrapper and the R label sat on
 *   the crossing lines; now a scaled SVG in the standard wrapper, drawn to true
 *   proportions (triangle PRQ is the triangle MRL scaled by RP / MR).
 */
export const generator_1456 = {
  metadata: {
    id: "1456",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const frac = (n: number, d: number) => {
      const g = gcd(n, d);
      return { n: n / g, d: d / g };
    };
    const tex = (f: { n: number; d: number }) => (f.d === 1 ? `${f.n}` : `\\frac{${f.n}}{${f.d}}`);
    const showFrac = (n: number, d: number) => {
      const r = frac(n, d);
      return r.n === n ? `\\frac{${n}}{${d}}` : `\\frac{${n}}{${d}} = ${tex(r)}`;
    };

    // STEP 1: values. RP > MR, so triangle PRQ is the larger one.
    let MR = 0, RP = 0, LR = 0;
    for (;;) {
      MR = getRandomInt(5, 8);
      RP = getRandomInt(9, 13);
      LR = getRandomInt(6, 9);
      // Every choice must be a true fraction (no whole numbers), so redraw if any
      // of them reduces to an integer.
      if ((LR * RP) % MR === 0) continue;   // RQ (and so LQ) would be whole
      if ((LR * MR) % RP === 0) continue;   // inverted RQ would be whole
      if ((LR * (RP + MR)) % RP === 0) continue;
      break;
    }

    // STEP 2: answer and slips.
    // correct: LQ = LR + LR * RP / MR = LR (MR + RP) / MR
    // d1: RQ only, LR * RP / MR (forgot to add LR)
    // d2: inverted proportion RQ / LR = MR / RP, then LQ = LR + LR * MR / RP
    // d3: the inverted RQ alone, LR * MR / RP
    // Since RP > MR: d3 < LR < d2 < 2 LR, and d1 > LR, correct = LR + d1 > d1 and
    // > d2. d1 = d2 would need RP^2 = MR (RP + MR), whose ratio is irrational, so
    // all four values are always distinct.
    const correct = frac(LR * (MR + RP), MR);
    const d1 = frac(LR * RP, MR);
    const d2 = frac(LR * (RP + MR), RP);
    const d3 = frac(LR * MR, RP);
    const rqTex = showFrac(LR * RP, MR);
    const invRq = showFrac(LR * MR, RP);

    const optionsData = [
      { text: `$${tex(correct)}$`, isCorrect: true, reason: '' },
      { text: `$${tex(d1)}$`, isCorrect: false, reason: `$${tex(d1)}$ is the length of $RQ$ only; the length of $LR$, ${LR}, still has to be added to get $LQ$` },
      { text: `$${tex(d2)}$`, isCorrect: false, reason: `$${tex(d2)}$ comes from the inverted proportion $\\frac{RQ}{LR} = \\frac{MR}{RP}$, which pairs sides that do not correspond and gives $RQ = ${invRq}$ before adding $LR$` },
      { text: `$${tex(d3)}$`, isCorrect: false, reason: `$${tex(d3)}$ is the value of $RQ$ from the inverted proportion $\\frac{RQ}{LR} = \\frac{MR}{RP}$, and $LR$ was never added` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;

    // STEP 3: figure, true proportions. R at the origin (math coords, y up);
    // M and L on the top line, P and Q on the bottom line, P = -k M and Q = -k L.
    const k = RP / MR;
    const a = 1, h = 1.25;
    const M = { x: -a, y: h }, L = { x: a, y: h };
    const P = { x: k * a, y: -k * h }, Q = { x: -k * a, y: -k * h };
    const W = 360, PAD = 34;
    const xmin = -k * a, xmax = k * a, ymin = -k * h, ymax = h;
    // One uniform scale; the drawing is at most 240 px tall so near equal
    // triangles do not make a very tall figure.
    const sc = Math.min((W - 2 * PAD) / (xmax - xmin), 240 / (ymax - ymin));
    const H = Math.round((ymax - ymin) * sc + 2 * PAD);
    const ox = (W - (xmax - xmin) * sc) / 2;
    const mx = (x: number) => (ox + (x - xmin) * sc).toFixed(1);
    const my = (y: number) => (PAD + (ymax - y) * sc).toFixed(1);
    const seg = (A: { x: number; y: number }, B: { x: number; y: number }) =>
      `<line x1="${mx(A.x)}" y1="${my(A.y)}" x2="${mx(B.x)}" y2="${my(B.y)}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`;
    const lbl = (A: { x: number; y: number }, t: string, dx: number, dy: number) =>
      `<text x="${(Number(mx(A.x)) + dx).toFixed(1)}" y="${(Number(my(A.y)) + dy).toFixed(1)}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">${t}</text>`;
    const R = { x: 0, y: 0 };
    const figureCode =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      seg(M, L) + seg(Q, P) + seg(M, P) + seg(L, Q) +
      lbl(M, 'M', -14, -6) + lbl(L, 'L', 14, -6) +
      lbl(Q, 'Q', -14, 16) + lbl(P, 'P', 14, 16) +
      lbl(R, 'R', 18, 6) +
      `</svg></div>`;

    const lq = tex(correct);
    return {
      questionText: `In the figure, $\\overline{MP}$ and $\\overline{LQ}$ intersect at point $R$, and $\\overline{LM}$ is parallel to $\\overline{PQ}$. If $MR = ${MR}$, $LR = ${LR}$, and $RP = ${RP}$, what is the length of $\\overline{LQ}$?`,
      figureCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $\\overline{LM}$ is parallel to $\\overline{PQ}$, alternate interior angles are congruent: $\\angle LMR \\cong \\angle QPR$ and $\\angle MLR \\cong \\angle PQR$. So triangle $MRL$ is similar to triangle $PRQ$ by angle angle similarity, with $M$, $R$, and $L$ matching $P$, $R$, and $Q$. Corresponding sides are proportional, so $\\frac{RQ}{LR} = \\frac{RP}{MR}$, which gives $\\frac{RQ}{${LR}} = \\frac{${RP}}{${MR}}$ and $RQ = \\frac{${RP} \\cdot ${LR}}{${MR}} = ${rqTex}$. Point $R$ lies on $\\overline{LQ}$, so $LQ = LR + RQ = ${LR} + ${tex(d1)} = ${lq}$. ${shuffledOptions.filter(o => !o.isCorrect).map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
