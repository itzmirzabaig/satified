import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1330
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [3-4-5 right triangle scaled by 1-3, answer: NQ = altitude to hypotenuse]
 * - Difficulty factors: [Similar right triangles, geometric mean, altitude to hypotenuse]
 * - Distractor patterns: [close values +/- 0.1, +/- 0.2]
 * - Constraints: [Right triangle with altitude to hypotenuse creates similar triangles]
 * - Question type: [Figure -> Multiple Choice]
 *
 * FIXED (figure mismatch):
 * - The stem carried no numbers, so the whole question depended on the figure, but the
 *   old figure drew only the single segment N->Q (with Q off the hypotenuse) and no
 *   triangle, side labels, or right-angle mark, making it unsolvable.
 * - Rebuilt the figure with a single coordinate mapper: full right triangle M-N-P,
 *   labeled legs MN and NP, hypotenuse M-P, the altitude N-Q with Q as the true foot
 *   of the perpendicular on M-P, and right-angle marks at N and Q.
 */

export const generator_1330 = {
  metadata: {
    id: "1330",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Review fix: before, the choices were the answer and the answer plus or minus 0.1
    // to 0.3 (7.0, 7.1, 7.2, 7.3), which are not student slips; the triangle was always a
    // 3-4-5 with MN the short leg; the stem said "above"; and the figure used different
    // x and y scales, so the altitude was not truly perpendicular. Now several Pythagorean
    // triples are used with either leg vertical, every wrong choice is a real slip (another
    // segment of the hypotenuse, the inverted proportion, half the hypotenuse), all values
    // are exact reduced fractions, and the figure is drawn to one uniform scale.
    const gcd = (x: number, y: number): number => (y === 0 ? Math.abs(x) : gcd(y, x % y));
    type Frac = { n: number; d: number };
    const fr = (n: number, d: number): Frac => { const g = gcd(n, d); return { n: n / g, d: d / g }; };
    const tex = (f: Frac) => (f.d === 1 ? `${f.n}` : `\\frac{${f.n}}{${f.d}}`);
    const same = (f: Frac, g: Frac) => f.n * g.d === g.n * f.d;

    const triples: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [20, 21, 29]];
    let MN = 9, NP = 12, MP = 15;
    let NQ: Frac = fr(36, 5);
    let wrong: { f: Frac; reason: string }[] = [];
    for (let t = 0; t < 200; t++) {
      const tri = triples[getRandomInt(0, triples.length - 1)];
      const k = tri[0] === 3 ? getRandomInt(1, 4) : (tri[0] === 5 ? getRandomInt(1, 2) : 1);
      const swap = getRandomInt(0, 1) === 1;
      MN = (swap ? tri[1] : tri[0]) * k;
      NP = (swap ? tri[0] : tri[1]) * k;
      MP = tri[2] * k;
      NQ = fr(MN * NP, MP);
      if (NQ.d === 1) continue; // keep the answer a fraction so no choice looks special
      const pool = [
        { f: fr(MN * MN, MP), reason: `is the length of $MQ$, the part of the hypotenuse next to $M$, since $MQ = \\frac{MN^2}{MP} = \\frac{${MN * MN}}{${MP}}$, not the length of $NQ$` },
        { f: fr(NP * NP, MP), reason: `is the length of $QP$, the part of the hypotenuse next to $P$, since $QP = \\frac{NP^2}{MP} = \\frac{${NP * NP}}{${MP}}$, not the length of $NQ$` },
        { f: fr(MN * MP, NP), reason: `results from setting up the proportion upside down as $\\frac{NQ}{MN} = \\frac{MP}{NP}$, which gives $\\frac{${MN} \\cdot ${MP}}{${NP}}$` },
        { f: fr(MP, 2), reason: `is half of the hypotenuse $MP = ${MP}$, which is the length of the median from $N$ to $\\overline{MP}$, not the altitude` }
      ];
      const pick = shuffle(pool).slice(0, 3);
      const all = [NQ, ...pick.map(p => p.f)];
      let distinct = true;
      for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) if (same(all[i], all[j])) distinct = false;
      if (distinct) { wrong = pick; break; }
    }
    if (wrong.length !== 3) {
      MN = 9; NP = 12; MP = 15; NQ = fr(36, 5);
      wrong = [
        { f: fr(27, 5), reason: `is the length of $MQ$, the part of the hypotenuse next to $M$, since $MQ = \\frac{MN^2}{MP} = \\frac{81}{15}$, not the length of $NQ$` },
        { f: fr(45, 4), reason: `results from setting up the proportion upside down as $\\frac{NQ}{MN} = \\frac{MP}{NP}$, which gives $\\frac{9 \\cdot 15}{12}$` },
        { f: fr(15, 2), reason: `is half of the hypotenuse $MP = 15$, which is the length of the median from $N$ to $\\overline{MP}$, not the altitude` }
      ];
    }

    const optionsData = [
      { text: `$${tex(NQ)}$`, isCorrect: true, reason: '' },
      ...wrong.map(w => ({ text: `$${tex(w.f)}$`, isCorrect: false, reason: `$${tex(w.f)}$ ${w.reason}` }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // Figure, in pixel space with one uniform scale: N bottom left, P bottom right, M top left.
    const W = 400, H = 320, PAD = 44;
    const sc = Math.min((W - 2 * PAD) / NP, (H - 2 * PAD) / MN);
    const ox = (W - NP * sc) / 2, oy = (H - MN * sc) / 2;
    const r1 = (v: number) => Math.round(v * 10) / 10;
    const N = { x: ox, y: oy + MN * sc };
    const P = { x: ox + NP * sc, y: oy + MN * sc };
    const M = { x: ox, y: oy };
    // Q = foot of the perpendicular from N to MP
    const dx = P.x - M.x, dy = P.y - M.y, L2 = dx * dx + dy * dy;
    const tq = ((N.x - M.x) * dx + (N.y - M.y) * dy) / L2;
    const Q = { x: M.x + tq * dx, y: M.y + tq * dy };
    const Lh = Math.sqrt(L2);
    const ex = dx / Lh, ey = dy / Lh;                 // unit along MP
    const nqL = Math.hypot(N.x - Q.x, N.y - Q.y) || 1;
    const fx = (N.x - Q.x) / nqL, fy = (N.y - Q.y) / nqL; // unit from Q toward N
    const s = 9;
    const raQ = `<path d="M ${r1(Q.x + ex * s)} ${r1(Q.y + ey * s)} L ${r1(Q.x + ex * s + fx * s)} ${r1(Q.y + ey * s + fy * s)} L ${r1(Q.x + fx * s)} ${r1(Q.y + fy * s)}" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
    const raN = `<path d="M ${r1(N.x + 11)} ${r1(N.y)} L ${r1(N.x + 11)} ${r1(N.y - 11)} L ${r1(N.x)} ${r1(N.y - 11)}" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
    const seg = (A: { x: number; y: number }, B: { x: number; y: number }, color = 'currentColor') =>
      `<line x1="${r1(A.x)}" y1="${r1(A.y)}" x2="${r1(B.x)}" y2="${r1(B.y)}" stroke="${color}" stroke-width="2"/>`;
    const dot = (A: { x: number; y: number }, color = 'currentColor') => `<circle cx="${r1(A.x)}" cy="${r1(A.y)}" r="2.5" fill="${color}"/>`;
    const txt = (x: number, y: number, t: string, italic = true, color = 'currentColor', size = 14) =>
      `<text x="${r1(x)}" y="${r1(y)}" text-anchor="middle" font-size="${size}"${italic ? ' font-style="italic"' : ''} fill="${color}">${t}</text>`;

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      seg(N, P) + seg(N, M) + seg(M, P) + seg(N, Q, '#3b82f6') +
      raN + raQ +
      dot(N) + dot(P) + dot(M) + dot(Q, '#3b82f6') +
      txt(N.x - 12, N.y + 16, 'N') +
      txt(P.x + 12, P.y + 16, 'P') +
      txt(M.x - 14, M.y - 4, 'M') +
      txt(Q.x - fx * 16, Q.y - fy * 16 + 5, 'Q', true, '#3b82f6') +
      txt(M.x - 20, (M.y + N.y) / 2 + 4, `${MN}`, false, 'currentColor', 13) +
      txt((N.x + P.x) / 2, N.y + 20, `${NP}`, false, 'currentColor', 13) +
      `</svg></div>`;

    return {
      questionText: `In right triangle $MNP$ shown, the right angle is at $N$, $MN = ${MN}$, and $NP = ${NP}$. Segment $NQ$ is drawn from $N$ perpendicular to the hypotenuse $\\overline{MP}$, meeting it at point $Q$. What is the length of $\\overline{NQ}$?`,
      figureCode: figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation:
        `Choice ${correctOption.letter} is correct. By the Pythagorean theorem, the hypotenuse is $MP = \\sqrt{${MN}^2 + ${NP}^2} = \\sqrt{${MN * MN + NP * NP}} = ${MP}$. ` +
        `Triangles $NQP$ and $MNP$ each have a right angle (at $Q$ and at $N$) and share angle $P$, so they are similar, with $NQ$ corresponding to $MN$ and $NP$ corresponding to $MP$. ` +
        `So $\\frac{NQ}{MN} = \\frac{NP}{MP}$, which gives $\\frac{NQ}{${MN}} = \\frac{${NP}}{${MP}}$ and $NQ = \\frac{${MN} \\cdot ${NP}}{${MP}} = \\frac{${MN * NP}}{${MP}}${NQ.d === MP ? '' : ` = ${tex(NQ)}`}$. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')
    };
  }
};
