import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 785
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: -4, intercept: 1]
 * - Difficulty factors: [Graph to inequality, dashed line, shading]
 * - Distractor patterns: [A/B=wrong inequality sign, C=wrong slope sign]
 * - Constraints: [y > -4x + 1]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [SVG inequality graph]
 */

export const generator_785 = {
  metadata: {
    id: "785",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1256): no wrong choice had a reason (one closing sentence spoke about the choices
  // in general and named no values), one wrong choice combined two slips (the symbol reversed
  // and the slope sign flipped), the choices used a bare < and >, and the explanation's
  // y-intercept sat outside math. The graph used a fixed blue color, had no grid and no axis
  // letters, and was stretched (one unit across was more than twice as long as one unit up),
  // so the slope could not be read from it. Every draw had a negative slope, a positive
  // y-intercept, a dashed line and the region above shaded. Now the graph is drawn to scale in
  // currentColor on a unit grid from -10 to 10, the slope and intercept signs, the shaded side
  // and dashed or solid all vary, each wrong choice is one real slip (reversed shading, strict
  // versus inclusive symbol, or a misread slope sign, slope as run over rise, or intercept
  // sign), and each reason names its inequality.
  generate: (): QuestionData => {
    // "mx + k" as TeX with no 1x, +0 or + - signs.
    const lin = (m: number, k: number): string => {
      const mx = m === 1 ? 'x' : m === -1 ? '-x' : `${m}x`;
      if (k === 0) return mx;
      return k < 0 ? `${mx} - ${-k}` : `${mx} + ${k}`;
    };
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    // STEP 1: Boundary line y = m x + b, the shaded side, and dashed (strict) or solid.
    const m = getRandomElement([1, -1]) * getRandomInt(2, 5);   // steep slopes, as in the original -4
    const b = getRandomElement([1, -1]) * getRandomInt(1, 5);
    const above = getRandomElement([true, false]);       // true: region above the line is shaded
    const dashed = getRandomElement([true, false]);      // true: strict symbol
    const sym = (up: boolean, strict: boolean) =>
      up ? (strict ? '\\gt' : '\\ge') : (strict ? '\\lt' : '\\le');
    const sign = sym(above, dashed);
    const flipSign = sym(!above, dashed);
    const strictSwap = sym(above, !dashed);
    const lineAt = (x: number) => m * x + b;
    const side = above ? 'above' : 'below';
    const otherSide = above ? 'below' : 'above';
    const eq = lin(m, b);

    // STEP 2: Options. Each wrong choice is one slip, so all four differ.
    // The fourth choice is a misread slope sign, the slope taken as run over rise, or a
    // misread intercept sign.
    const frac = (n: number) => `${n < 0 ? '-' : ''}\\frac{1}{${Math.abs(n)}}`;   // 1/n as TeX
    const linRecip = (k: number) => {
      const t = `${frac(m)}x`;
      return k < 0 ? `${t} - ${-k}` : `${t} + ${k}`;
    };
    const slip = getRandomElement(['slope', 'recip', 'intercept']);
    const fourth = slip === 'slope'
      ? { text: `$y ${sign} ${lin(-m, b)}$`, isCorrect: false,
          reason: `$y ${sign} ${lin(-m, b)}$ has a slope of $${-m}$, but the line ${m > 0 ? 'rises' : 'falls'} from left to right, so its slope is $${m}$` }
      : slip === 'recip'
      ? { text: `$y ${sign} ${linRecip(b)}$`, isCorrect: false,
          reason: `$y ${sign} ${linRecip(b)}$ has a slope of $${frac(m)}$, which is the change in $x$ divided by the change in $y$; the slope is the change in $y$ divided by the change in $x$, which is $${m}$` }
      : { text: `$y ${sign} ${lin(m, -b)}$`, isCorrect: false,
          reason: `$y ${sign} ${lin(m, -b)}$ has a $y$-intercept of $${-b}$, but the line crosses the $y$-axis at $(0, ${b})$` };

    const optionsData = [
      { text: `$y ${sign} ${eq}$`, isCorrect: true, reason: '' },
      { text: `$y ${flipSign} ${eq}$`, isCorrect: false,
        reason: `$y ${flipSign} ${eq}$ describes the region ${otherSide} the line, but the shaded region is ${side} the line` },
      { text: `$y ${strictSwap} ${eq}$`, isCorrect: false,
        reason: dashed
          ? `$y ${strictSwap} ${eq}$ includes the points on the line, which would be shown by a solid line, but the line is dashed`
          : `$y ${strictSwap} ${eq}$ leaves out the points on the line, which would be shown by a dashed line, but the line is solid` },
      fourth
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 3: Figure: unit grid from -10 to 10 on both axes, same scale, currentColor only.
    const lo = -10, hi = 10, u = 18, pad = 26;
    const S = (hi - lo) * u + 2 * pad;
    const X = (x: number) => pad + (x - lo) * u;
    const Y = (y: number) => pad + (hi - y) * u;

    let grid = '';
    for (let t = lo; t <= hi; t++) {
      grid += `<line x1="${X(t)}" y1="${Y(lo)}" x2="${X(t)}" y2="${Y(hi)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      grid += `<line x1="${X(lo)}" y1="${Y(t)}" x2="${X(hi)}" y2="${Y(t)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
    }
    let labels = '';
    // A tick label is left out where the boundary line would run through it.
    const clear = (ux: number, uy: number) => Math.abs(uy - lineAt(ux)) / Math.sqrt(1 + m * m) >= 0.6;
    for (let t = lo + 2; t < hi; t += 2) {
      if (t === 0) continue;
      if (clear(t, -0.6)) labels += `<text x="${X(t)}" y="${Y(0) + 14}" text-anchor="middle" font-size="10" fill="currentColor">${t}</text>`;
      if (clear(-0.6, t)) labels += `<text x="${X(0) - 5}" y="${Y(t) + 3.5}" text-anchor="end" font-size="10" fill="currentColor">${t}</text>`;
    }
    if (clear(-0.5, -0.6)) labels += `<text x="${X(0) - 5}" y="${Y(0) + 14}" text-anchor="end" font-size="10" fill="currentColor">0</text>`;
    labels += `<text x="${X(hi) + 6}" y="${Y(0) + 4}" font-size="13" font-style="italic" fill="currentColor">x</text>`;
    labels += `<text x="${X(0)}" y="${Y(hi) - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`;

    // Shaded half plane: the grid square clipped by the inequality.
    const box = [[lo, lo], [hi, lo], [hi, hi], [lo, hi]];
    const g = (p: number[]) => (above ? p[1] - lineAt(p[0]) : lineAt(p[0]) - p[1]);   // >= 0 inside
    const poly: number[][] = [];
    for (let i = 0; i < 4; i++) {
      const P = box[i], Q = box[(i + 1) % 4];
      const gp = g(P), gq = g(Q);
      if (gp >= 0) poly.push(P);
      if ((gp >= 0) !== (gq >= 0)) {
        const t = gp / (gp - gq);
        poly.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]);
      }
    }
    const shade = `<polygon points="${poly.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="currentColor" fill-opacity="0.15"/>`;

    // Boundary line clipped to the grid square; dashed for a strict symbol.
    const xa = (lo - b) / m, xb = (hi - b) / m;
    const l1 = Math.max(lo, Math.min(xa, xb));
    const l2 = Math.min(hi, Math.max(xa, xb));
    const dash = dashed ? ' stroke-dasharray="8,6"' : '';
    const line = `<line x1="${X(l1).toFixed(1)}" y1="${Y(lineAt(l1)).toFixed(1)}" x2="${X(l2).toFixed(1)}" y2="${Y(lineAt(l2)).toFixed(1)}" stroke="currentColor" stroke-width="2.5"${dash}/>`;

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${S} ${S}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">` +
      grid + shade +
      `<line x1="${X(lo)}" y1="${Y(0)}" x2="${X(hi)}" y2="${Y(0)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${X(0)}" y1="${Y(lo)}" x2="${X(0)}" y2="${Y(hi)}" stroke="currentColor" stroke-width="1.5"/>` +
      line + labels +
      `</svg></div>`;

    // STEP 4: Explanation.
    const y2 = lineAt(1);
    const explanation =
      `Choice ${correctOption.letter} is correct. The boundary line passes through $(0, ${b})$ and $(1, ${y2})$, so as $x$ increases by $1$, $y$ changes by $${y2} - ${par(b)} = ${m}$. Its slope is $${m}$, its $y$-intercept is $${b}$, and its equation is $y = ${eq}$. ` +
      (dashed
        ? `The line is dashed, so points on the line are not solutions and the symbol is strict. `
        : `The line is solid, so points on the line are solutions and the symbol includes equality. `) +
      `The region ${side} the line is shaded, so $y$ is ${above ? 'greater' : 'less'} than ${dashed ? '' : 'or equal to '}$${eq}$, and the shaded region represents $y ${sign} ${eq}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data.
    return {
      questionText: `The shaded region in the $xy$-plane shown represents the solutions to which inequality?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
