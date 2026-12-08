import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1332
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [vertex angle QPR randomized, answer: half of it]
 * - Difficulty factors: [Isosceles triangles, vertical angles, straight-angle supplement]
 * - Distractor patterns: [N/A - fill in the blank]
 * - Constraints: [NP = QP and MP = PR create two isosceles triangles]
 * - Question type: [Figure -> Fill in the blank]
 *
 * FIXED (figure mismatch):
 * - The angle measure was the only quantitative input and it lived ONLY in the figure,
 *   but the figure printed the literal placeholder "$angleQPR^circ" (a single-quoted
 *   string with no interpolation), so the number appeared nowhere and the item was
 *   unsolvable.
 * - Rebuilt the figure with a single coordinate mapper: the two intersecting lines
 *   M-P-Q and N-P-R meeting at P, with the angle QPR drawn as an arc labelled with its
 *   actual value. Also stated the angle in the stem so the item is solvable from text.
 * - Constrained the angle to be even so the (half-angle) answer is an exact integer.
 */

export const generator_1332 = {
  metadata: {
    id: "1332",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Review fix: before, the figure used different x and y scales (a 56 degree angle was
    // drawn near 48 degrees), drew all four segments from P the same length, and never
    // drew segments MR and NQ, so the triangles in the question did not appear. The stem
    // said "figure above" and had an old gridding note, the explanation did not start with
    // the answer, and the asked angle was always QMR. Now the figure is drawn to one scale
    // with both triangles, NP = QP and MP = PR shown with their own lengths, and the asked
    // base angle varies (all four base angles equal half of angle QPR).
    const angleQPR = getRandomInt(25, 35) * 2; // 50..70, even, so the answer is a whole number
    const answer = angleQPR / 2;

    const asks = [
      { name: 'QMR', same: 'PMR', other: 'PRM', tri: 'MPR', eq: 'MP = PR', apex: 'MPR', line: '$M$, $P$, and $Q$', onLine: '$Q$ lies on ray $MP$' },
      { name: 'MRN', same: 'MRP', other: 'PMR', tri: 'MPR', eq: 'MP = PR', apex: 'MPR', line: '$M$, $P$, and $Q$', onLine: '$N$ lies on ray $RP$' },
      { name: 'QNR', same: 'QNP', other: 'NQP', tri: 'NPQ', eq: 'NP = QP', apex: 'NPQ', line: '$N$, $P$, and $R$', onLine: '$R$ lies on ray $NP$' },
      { name: 'NQM', same: 'NQP', other: 'QNP', tri: 'NPQ', eq: 'NP = QP', apex: 'NPQ', line: '$N$, $P$, and $R$', onLine: '$M$ lies on ray $QP$' }
    ];
    const ask = asks[getRandomInt(0, asks.length - 1)];

    // ---- Figure (one uniform scale). P at the origin, y up.
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const th = rad(angleQPR);
    const a = 3;                                   // NP = QP
    const b = [2, 4.2, 4.6][getRandomInt(0, 2)];   // MP = PR, a different length
    const pts: Record<string, [number, number]> = {
      P: [0, 0],
      R: [b, 0],
      N: [-a, 0],
      Q: [a * Math.cos(th), a * Math.sin(th)],
      M: [-b * Math.cos(th), -b * Math.sin(th)]
    };
    const xs = Object.values(pts).map(p => p[0]), ys = Object.values(pts).map(p => p[1]);
    const xmin = Math.min(...xs), xmax = Math.max(...xs), ymin = Math.min(...ys), ymax = Math.max(...ys);
    const W = 420, H = 300, PAD = 36;
    const sc = Math.min((W - 2 * PAD) / (xmax - xmin), (H - 2 * PAD) / (ymax - ymin));
    const ox = (W - (xmax - xmin) * sc) / 2, oy = (H - (ymax - ymin) * sc) / 2;
    const r1 = (v: number) => Math.round(v * 10) / 10;
    const mx = (x: number) => r1(ox + (x - xmin) * sc);
    const my = (y: number) => r1(H - oy - (y - ymin) * sc);
    const seg = (p: string, q: string) =>
      `<line x1="${mx(pts[p][0])}" y1="${my(pts[p][1])}" x2="${mx(pts[q][0])}" y2="${my(pts[q][1])}" stroke="currentColor" stroke-width="2"/>`;
    const dot = (p: string) => `<circle cx="${mx(pts[p][0])}" cy="${my(pts[p][1])}" r="2.6" fill="currentColor"/>`;
    // vertex label pushed 15px outward from P along the vertex's ray
    const vlbl = (p: string) => {
      const [x, y] = pts[p];
      const L = Math.hypot(x, y) || 1;
      return `<text x="${r1(mx(x) + (x / L) * 15)}" y="${r1(my(y) - (y / L) * 15 + 5)}" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">${p}</text>`;
    };
    // arc for angle QPR (from ray PR at 0 to ray PQ at th), radius in pixels
    const arPx = 26;
    let d = '';
    for (let i = 0; i <= 16; i++) {
      const t = (th * i) / 16;
      d += `${i === 0 ? 'M' : 'L'}${r1(mx(0) + arPx * Math.cos(t))} ${r1(my(0) - arPx * Math.sin(t))} `;
    }
    const arc = `<path d="${d}" fill="none" stroke="#3b82f6" stroke-width="1.6"/>`;
    const lx = mx(0) + (arPx + 18) * Math.cos(th / 2), ly = my(0) - (arPx + 18) * Math.sin(th / 2) + 4;
    // P label in the open gap between rays PR and PM (bisector of that angle)
    const pDir = -(Math.PI - th) / 2;
    const pLabel = `<text x="${r1(mx(0) + 17 * Math.cos(pDir))}" y="${r1(my(0) - 17 * Math.sin(pDir) + 5)}" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">P</text>`;

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      seg('N', 'R') + seg('M', 'Q') + seg('M', 'R') + seg('N', 'Q') +
      arc +
      dot('P') + dot('M') + dot('N') + dot('Q') + dot('R') +
      vlbl('M') + vlbl('N') + vlbl('Q') + vlbl('R') + pLabel +
      `<text x="${r1(lx)}" y="${r1(ly)}" text-anchor="middle" font-size="13" fill="#3b82f6">${angleQPR}°</text>` +
      `</svg></div>`;

    const apexVal = 180 - angleQPR;
    return {
      questionText: `In the figure shown, $\\overline{MQ}$ and $\\overline{NR}$ intersect at point $P$, $NP = QP$, and $MP = PR$. If the measure of $\\angle QPR$ is $${angleQPR}^\\circ$, what is the measure, in degrees, of $\\angle ${ask.name}$?`,
      figureCode: figureCode,
      options: [],
      correctAnswer: answer.toString(),
      explanation:
        `The correct answer is ${answer}. ` +
        `Points ${ask.line} lie on a line, so $\\angle ${ask.apex}$ and $\\angle QPR$ are supplementary, and the measure of $\\angle ${ask.apex}$ is $180 - ${angleQPR} = ${apexVal}$ degrees. ` +
        `In triangle $${ask.tri}$, $${ask.eq}$, so the triangle is isosceles and its base angles $\\angle ${ask.same}$ and $\\angle ${ask.other}$ are equal. ` +
        `The base angles add up to $180 - ${apexVal} = ${angleQPR}$ degrees, so each one measures $\\frac{${angleQPR}}{2} = ${answer}$ degrees. ` +
        `Since ${ask.onLine}, $\\angle ${ask.name}$ is the same angle as $\\angle ${ask.same}$, so its measure is ${answer} degrees.`
    };
  }
};
