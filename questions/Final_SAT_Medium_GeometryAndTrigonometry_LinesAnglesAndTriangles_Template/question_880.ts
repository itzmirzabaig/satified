import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 880
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [AB: 5-15, BC: 15-25, FE: 5-12]
 * - Difficulty factors: [Parallel lines, proportional segments, solving proportion]
 * - Distractor patterns: [A: rounding error, C: swapped ratio, D: added instead of multiplied]
 * - Constraints: [AB/BC = FE/ED, all values positive]
 * - Question type: [Figure->Multiple Choice Text]
 * - Figure generation: [Three parallel lines cut by two transversals]
 *
 * FIXED:
 * - Rebuilt the corrupted figure IIFEs into one plain-SVG template literal:
 *   two transversals (AC, FD) crossed by three parallel segments (AF, BE, CD).
 *   Segment labels are plain "AB"/"BC"/"FE" (old figure printed literal "$AB").
 *   B and E sit at the same fractional height (AB/(AB+BC) = FE/(FE+ED) by the
 *   intercept theorem), so all three connectors are drawn horizontal.
 * - Collapsed doubled backslashes (\\\\ -> \\) so MathJax renders \overline,
 *   \parallel, \frac, \cdot, \implies correctly.
 * - correctAnswer = round(BC*FE/AB, 1), presented to the nearest tenth.
 * - Distractors are distinct misconception values; a bounded retry (<=50)
 *   redraws AB/BC/FE whenever two of the four rounded values coincide or any
 *   is non-positive, so no two options ever match (fixes DUP_OPTIONS and the
 *   downstream LETTER_MISMATCH). Explanation letters come from the shuffled
 *   array; its numbers come from the same live variables.
 */

export const generator_880 = {
  metadata: {
    id: "880",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  // Fixed (Q1351): the figure drew both transversals as the same length and parallel, which made
  // AB look equal to FE and BC equal to ED, contradicting the numbers; it also used a blue stroke
  // color. Wrong choice reasons named no values, one (AB times BC over FE) was not a real slip,
  // an exact answer was written as "\approx 8.00", and every draw asked for ED. Now the figure is
  // drawn to scale in currentColor, any of the four segments can be asked for, and the wrong
  // choices are real slips (inverted ratio, equal differences, whole transversal used for a part)
  // with reasons that name their values.
  generate: (): QuestionData => {
    const round1 = (v: number) => Math.round(v * 10) / 10;
    const fmt1 = (v: number) => round1(v).toFixed(1);

    // Segment roles: tops AB (left) and FE (right) correspond; bottoms BC and ED correspond.
    type Seg = 'AB' | 'BC' | 'FE' | 'ED';
    const segs: Seg[] = ['AB', 'BC', 'FE', 'ED'];
    const partner: Record<Seg, Seg> = { AB: 'FE', FE: 'AB', BC: 'ED', ED: 'BC' }; // same level
    const neighbor: Record<Seg, Seg> = { AB: 'BC', BC: 'AB', FE: 'ED', ED: 'FE' }; // same side
    const whole: Record<Seg, string> = { AB: 'AC', BC: 'AC', FE: 'FD', ED: 'FD' };
    const isTop = (s: Seg) => s === 'AB' || s === 'FE';

    let X: Seg = 'ED';
    let len: Record<Seg, number> = { AB: 0, BC: 0, FE: 0, ED: 0 };
    let vals = { correct: 0, inv: 0, add: 0, whole: 0 };
    let Xc: Seg = 'BC', Xn: Seg = 'FE', Y: Seg = 'AB';

    for (let tries = 0; tries < 500; tries++) {
      X = getRandomElement(segs);
      Xc = partner[X];
      Xn = neighbor[X];
      Y = neighbor[Xc];
      len = { AB: 0, BC: 0, FE: 0, ED: 0 };
      for (const s of segs) {
        if (s !== X) len[s] = isTop(s) ? getRandomInt(4, 15) : getRandomInt(10, 25);
      }
      // Proportion AB/BC = FE/ED, so X = Xn * Xc / Y.
      const x = (len[Xn] * len[Xc]) / len[Y];
      len[X] = x;
      const okRange = isTop(X) ? (x >= 3 && x <= 18) : (x >= 8 && x <= 30);
      const frac = len.AB / (len.AB + len.BC);
      const sideRatio = (len.FE + len.ED) / (len.AB + len.BC);
      if (!okRange || frac < 0.25 || frac > 0.62 || sideRatio < 0.6 || sideRatio > 1.67) continue;

      vals = {
        correct: x,
        inv: (len[Xn] * len[Y]) / len[Xc],         // inverts one ratio
        add: len[Xn] + len[Xc] - len[Y],             // equal differences on both transversals
        whole: x + len[Xn],                          // whole transversal used in place of Xc
      };
      const r = [vals.correct, vals.inv, vals.add, vals.whole].map(round1);
      if (r.some(v => v <= 0)) continue;
      if (new Set(r.map(v => v.toFixed(1))).size !== 4) continue;
      break;
    }

    // STEP 2: figure drawn to scale. The three parallel segments are horizontal; the left
    // transversal runs down to the left and the right one down to the right. The shorter
    // transversal leans 10 degrees from vertical; the longer one leans more so that its length
    // is in true proportion.
    const leftLen = len.AB + len.BC, rightLen = len.FE + len.ED;
    const h = 170, yT = 40, yB = yT + h;
    const scale = h / (Math.min(leftLen, rightLen) * Math.cos(Math.PI / 18));
    const dxL = Math.sqrt(Math.max(0, (scale * leftLen) ** 2 - h * h));
    const dxR = Math.sqrt(Math.max(0, (scale * rightLen) ** 2 - h * h));
    const t = len.AB / leftLen;                      // same fraction on both sides
    const gap = 150, mL = 70, mR = 70;
    const xA = mL + dxL, xC = mL, xF = xA + gap, xD = xF + dxR;
    const yM = yT + t * h;
    const xB = xA + (xC - xA) * t, xE = xF + (xD - xF) * t;
    const W = Math.round(xD + mR), H = yB + 40;
    const r2 = (v: number) => Math.round(v * 10) / 10;
    const line = (x1: number, y1: number, x2: number, y2: number) =>
      `<line x1="${r2(x1)}" y1="${r2(y1)}" x2="${r2(x2)}" y2="${r2(y2)}" stroke="currentColor" stroke-width="2"/>`;
    const dot = (x: number, y: number) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="3" fill="currentColor"/>`;
    const txt = (x: number, y: number, s: string, anchor: string, italic: boolean) =>
      `<text x="${r2(x)}" y="${r2(y)}" font-size="16" text-anchor="${anchor}" fill="currentColor"${italic ? ' font-style="italic"' : ''}>${s}</text>`;
    // Labels sit off each transversal along its outward normal, so they never touch a line,
    // however steeply the transversal leans.
    const Lpx = Math.hypot(xC - xA, h), Rpx = Math.hypot(xD - xF, h);
    const nL = { x: -h / Lpx, y: (xC - xA) / Lpx };      // points up and to the left
    const nR = { x: h / Rpx, y: -(xD - xF) / Rpx };      // points up and to the right
    const offTxt = (cx: number, cy: number, n: { x: number; y: number }, s: string, italic: boolean) => {
      const halfW = 4.6 * s.length;
      const d = 8 + halfW * Math.abs(n.x) + 7 * Math.abs(n.y);
      return txt(cx + n.x * d, cy + n.y * d + 6, s, 'middle', italic);
    };
    const lenLabel = (s: Seg, cx: number, cy: number, n: { x: number; y: number }) =>
      (s === X ? '' : offTxt(cx, cy, n, String(len[s]), false));
    const svg =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      line(xA, yT, xC, yB) + line(xF, yT, xD, yB) +
      line(xA, yT, xF, yT) + line(xB, yM, xE, yM) + line(xC, yB, xD, yB) +
      dot(xA, yT) + dot(xB, yM) + dot(xC, yB) + dot(xF, yT) + dot(xE, yM) + dot(xD, yB) +
      txt(xA - 6, yT - 10, 'A', 'end', true) + offTxt(xB, yM, nL, 'B', true) + txt(xC - 6, yB + 22, 'C', 'end', true) +
      txt(xF + 6, yT - 10, 'F', 'start', true) + offTxt(xE, yM, nR, 'E', true) + txt(xD + 6, yB + 22, 'D', 'start', true) +
      lenLabel('AB', (xA + xB) / 2, (yT + yM) / 2, nL) +
      lenLabel('BC', (xB + xC) / 2, (yM + yB) / 2, nL) +
      lenLabel('FE', (xF + xE) / 2, (yT + yM) / 2, nR) +
      lenLabel('ED', (xE + xD) / 2, (yM + yB) / 2, nR) +
      `</svg></div>`;

    // STEP 3: options and explanation.
    const other = (s: Seg) => (whole[s] === 'AC' ? 'FD' : 'AC');
    const proportion = (a: string, b: string, c: string, d: string) =>
      `\\frac{${a}}{${b}} = \\frac{${c}}{${d}}`;
    // Standard proportion with Xc replaced by the whole transversal it lies on.
    const swap = (s: Seg) => (s === Xc ? whole[Xc] : s);
    const wholeLen = whole[Xc] === 'AC' ? leftLen : rightLen;
    const optionsData = [
      { val: vals.correct, isCorrect: true, reason: '' },
      { val: vals.inv, isCorrect: false, reason: `$${fmt1(vals.inv)}$ comes from the proportion $${proportion(Y, Xc, X, Xn)}$, which inverts one of the ratios` },
      { val: vals.add, isCorrect: false, reason: `$${fmt1(vals.add)}$ comes from assuming that the two segments on $\\overline{${whole[X]}}$ differ by the same amount as the two segments on $\\overline{${other(X)}}$, so that $${X} - ${Xn} = ${Xc} - ${Y}$` },
      { val: vals.whole, isCorrect: false, reason: `$${fmt1(vals.whole)}$ comes from using the whole length $${whole[Xc]} = ${wholeLen}$ in place of $${Xc}$, as in $${proportion(swap('AB'), swap('BC'), swap('FE'), swap('ED'))}$, which gives the length of $\\overline{${whole[X]}}$ instead of $\\overline{${X}}$` },
    ].map(o => ({ ...o, text: fmt1(o.val) }));

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const sub = (s: Seg) => (s === X ? X : String(len[s]));
    const num = len[Xn] * len[Xc];
    const den = len[Y];
    const x = vals.correct;
    let value: string;
    if (num % den === 0) value = ` = ${num / den}$, which is $${fmt1(x)}$ to the nearest tenth`;
    else if (Math.abs(x * 10 - Math.round(x * 10)) < 1e-9) value = ` = ${fmt1(x)}$`;
    else value = ` \\approx ${fmt1(x)}$, to the nearest tenth`;

    const givens = segs.filter(s => s !== X).map(s => `$${s} = ${len[s]}$`);

    return {
      questionText: `In the figure, $\\overline{AF}$, $\\overline{BE}$, and $\\overline{CD}$ are parallel. Points $B$ and $E$ lie on $\\overline{AC}$ and $\\overline{FD}$, respectively. If ${givens[0]}, ${givens[1]}, and ${givens[2]}, what is the length of $\\overline{${X}}$, to the nearest tenth?`,
      figureCode: svg,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $\\overline{AF}$, $\\overline{BE}$, and $\\overline{CD}$ are parallel, they divide the transversals $\\overline{AC}$ and $\\overline{FD}$ proportionally, so $${proportion('AB', 'BC', 'FE', 'ED')}$. Substituting the given lengths gives $${proportion(sub('AB'), sub('BC'), sub('FE'), sub('ED'))}$. Solving for $${X}$ gives $${X} = \\frac{${Xn} \\cdot ${Xc}}{${Y}} = \\frac{${len[Xn]} \\cdot ${len[Xc]}}{${den}} = \\frac{${num}}{${den}}${value}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
