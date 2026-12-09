import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1333
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [MR=6, LR=7, RP=11, answer: 119/6]
 * - Difficulty factors: [Similar triangles, proportionality, segment addition]
 * - Distractor patterns: [A: 119/11, B: 77/6, C: 113/6]
 * - Constraints: [LM || PQ creates similar triangles LMR and QPR]
 * - Question type: [Figure→Multiple Choice]
 *
 * MATH: LQ and MP intersect at R with LM || PQ, so triangles LMR and QPR are
 * similar by AA (vertical angles at R + alternate interior angles). The
 * correspondence L<->Q, M<->P gives RQ/LR = RP/MR, hence RQ = LR*RP/MR and
 * LQ = LR + RQ = (LR*MR + LR*RP)/MR. All options are reduced a/b fractions;
 * a bounded redraw guarantees the four options are numerically distinct.
 *
 * FIXED (the word "overline" showing in the text):
 * - The stem and explanation wrote LaTeX commands with FOUR backslashes
 *   (\\\\overline, \\\\frac, \\\\cdot) — two backslashes at runtime — so the
 *   renderer treated \\ as a row break and displayed the command name as
 *   literal text ("overline{LQ}" etc.). Now the standard two-in-source
 *   (\\overline -> \overline at runtime), same as every working generator.
 *   No other content changed.
 */

export const generator_1333 = {
  metadata: {
    id: "1333",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Review fix: before, choices were plain text like 119/4 (or 14/1 when the fraction
    // was whole), wrong choices were described as "Choice D is RQ alone" instead of saying
    // why they are incorrect, lengths were written with overlines ($\overline{MR} = 6$),
    // and the figure was a fixed bow tie with two nearly congruent triangles that
    // contradicted the lengths. Now choices are typeset fractions, each wrong choice has a
    // reason with its value, lengths are written MR = 6, and the figure is drawn to scale.
    const gcd = (a: number, b: number): number => {
      a = Math.abs(a); b = Math.abs(b);
      return b === 0 ? a : gcd(b, a % b);
    };
    type Frac = { n: number; d: number };
    const fr = (n: number, d: number): Frac => { const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
    const tex = (f: Frac) => (f.d === 1 ? `${f.n}` : `\\frac{${f.n}}{${f.d}}`);
    const same = (f: Frac, g: Frac) => f.n * g.d === g.n * f.d;

    // STEP 1: pick segment lengths; redraw until the four options are distinct
    // and the answer is not a whole number (so it does not stand out).
    let MR = 6, LR = 7, RP = 11;
    let correct = fr(119, 6), d1 = fr(77, 6), d2 = fr(119, 11), d3 = fr(143, 6);
    let found = false;
    for (let tries = 0; tries < 200 && !found; tries++) {
      MR = getRandomInt(4, 8);
      LR = getRandomInt(5, 10);
      RP = getRandomInt(8, 14);
      if (MR === LR || LR === RP) continue;
      // Correct: LQ = LR + RQ, with RQ = LR*RP/MR.
      correct = fr(LR * MR + LR * RP, MR);
      // D1: computed RQ but forgot to add LR.
      d1 = fr(LR * RP, MR);
      // D2: inverted the ratio (RQ = LR*MR/RP) then added LR.
      d2 = fr(LR * RP + LR * MR, RP);
      // D3: added RP instead of LR to RQ.
      d3 = fr(RP * MR + LR * RP, MR);
      const all = [correct, d1, d2, d3];
      let ok = correct.d !== 1;
      for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (same(all[i], all[j])) ok = false;
      if (ok) found = true;
    }
    if (!found) { // deterministic fallback, consistent with its own lengths
      MR = 6; LR = 7; RP = 11;
      correct = fr(119, 6); d1 = fr(77, 6); d2 = fr(119, 11); d3 = fr(143, 6);
    }
    const RQ = fr(LR * RP, MR);
    const RQinv = fr(LR * MR, RP);

    const optionsData = [
      { text: `$${tex(correct)}$`, isCorrect: true, reason: '' },
      { text: `$${tex(d1)}$`, isCorrect: false, reason: `$${tex(d1)}$ is the length of $RQ$ alone; it leaves out $LR = ${LR}$, which is also part of $\\overline{LQ}$` },
      { text: `$${tex(d2)}$`, isCorrect: false, reason: `$${tex(d2)}$ comes from inverting the ratio as $\\frac{RQ}{LR} = \\frac{MR}{RP}$, which gives $RQ = ${tex(RQinv)}$ and then $${LR} + ${tex(RQinv)}$` },
      { text: `$${tex(d3)}$`, isCorrect: false, reason: `$${tex(d3)}$ is $RQ + RP$, which adds $RP = ${RP}$ instead of $LR = ${LR}$, but $\\overline{RP}$ is not part of $\\overline{LQ}$` }
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 2: figure drawn to scale. R at the origin; L and M above, Q and P below.
    // L is LR from R, M is MR from R; Q is RQ from R opposite L, P is RP from R
    // opposite M, so LM is parallel to PQ exactly.
    const alpha = (getRandomInt(50, 62) * Math.PI) / 180;
    const rq = (LR * RP) / MR;
    const dL = [Math.cos(Math.PI - alpha), Math.sin(Math.PI - alpha)];
    const dM = [Math.cos(alpha), Math.sin(alpha)];
    const pts: Record<string, number[]> = {
      R: [0, 0],
      L: [dL[0] * LR, dL[1] * LR],
      M: [dM[0] * MR, dM[1] * MR],
      Q: [-dL[0] * rq, -dL[1] * rq],
      P: [-dM[0] * RP, -dM[1] * RP]
    };
    const xs = Object.values(pts).map(p => p[0]), ys = Object.values(pts).map(p => p[1]);
    const xmin = Math.min(...xs), xmax = Math.max(...xs), ymin = Math.min(...ys), ymax = Math.max(...ys);
    const W = 400, H = 340, PAD = 34;
    const sc = Math.min((W - 2 * PAD) / (xmax - xmin), (H - 2 * PAD) / (ymax - ymin));
    const ox = (W - (xmax - xmin) * sc) / 2, oy = (H - (ymax - ymin) * sc) / 2;
    const r1 = (v: number) => Math.round(v * 10) / 10;
    const mx = (x: number) => r1(ox + (x - xmin) * sc);
    const my = (y: number) => r1(H - oy - (y - ymin) * sc);
    const seg = (a: string, b: string) =>
      `<line x1="${mx(pts[a][0])}" y1="${my(pts[a][1])}" x2="${mx(pts[b][0])}" y2="${my(pts[b][1])}" stroke="currentColor" stroke-width="2.2"/>`;
    const dot = (p: string) => `<circle cx="${mx(pts[p][0])}" cy="${my(pts[p][1])}" r="3" fill="currentColor"/>`;
    const label = (p: string) => {
      const [x, y] = pts[p];
      const L = Math.hypot(x, y);
      const ux = L ? x / L : 1, uy = L ? y / L : 0; // R label goes to the right, into the open gap
      return `<text x="${r1(mx(x) + ux * 15)}" y="${r1(my(y) - uy * 15 + 5)}" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">${p}</text>`;
    };
    const figureCode =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      seg('L', 'Q') + seg('M', 'P') + seg('L', 'M') + seg('P', 'Q') +
      dot('R') + dot('L') + dot('M') + dot('Q') + dot('P') +
      label('L') + label('M') + label('R') + label('Q') + label('P') +
      `</svg></div>`;

    return {
      questionText: `In the figure shown, $\\overline{LQ}$ intersects $\\overline{MP}$ at point $R$, and $\\overline{LM}$ is parallel to $\\overline{PQ}$. Given that $MR = ${MR}$, $LR = ${LR}$, and $RP = ${RP}$, what is the length of $\\overline{LQ}$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation:
        `Choice ${correctOption.letter} is correct. Angles $LRM$ and $QRP$ are vertical angles, so they are congruent, and since $\\overline{LM}$ is parallel to $\\overline{PQ}$, alternate interior angles $MLR$ and $PQR$ are congruent. So triangles $LMR$ and $QPR$ are similar by AA, with $L$ corresponding to $Q$ and $M$ corresponding to $P$. ` +
        `Then $\\frac{RQ}{LR} = \\frac{RP}{MR}$, so $RQ = \\frac{LR \\cdot RP}{MR} = \\frac{${LR} \\cdot ${RP}}{${MR}} = ${tex(RQ)}$. ` +
        `Since $R$ lies on $\\overline{LQ}$, $LQ = LR + RQ = ${LR} + ${tex(RQ)} = ${tex(correct)}$. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')
    };
  }
};
