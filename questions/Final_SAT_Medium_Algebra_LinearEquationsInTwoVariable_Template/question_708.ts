import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 708
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: -1, intercept: -8, points: (0,-8), (-8,0)]
 * - Difficulty factors: [Identifying slope and intercept from graph]
 * - Distractor patterns: [A: wrong slope, B: wrong sign, C: correct, D: wrong slope]
 * - Constraints: [Line passes through clear integer points]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [SVG line plot with intercept points]
 *
 * MATH: the line crosses the y-axis at (0, b) and the x-axis at (a, 0), with
 * a, b nonzero integers, |a|, |b| in [2,8] and |a| != |b|. The slope is
 * m = -b/a, written as an integer or a reduced fraction (never 1 or -1, since
 * |a| != |b|). Wrong choices: slope with the wrong sign (coordinates subtracted
 * in opposite orders), the reciprocal slope (change in x over change in y),
 * and the x-intercept a used as the y-intercept. These are always distinct:
 * m, -m and 1/m differ when |m| != 1, and a != b.
 */

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a;
}

export const generator_708 = {
  metadata: {
    id: "708",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: the wrong choices were random slopes from a pool (not real slips) and had no
  // reasons, slopes of 1 and -1 showed "y = 1x - 8" and "y = -1x - 8", the y-intercept was
  // always negative, and the axis labels could skip the intercepts. Now the intercepts can
  // be on either side of the origin, the slope can be a fraction, each wrong choice is a
  // real slip whose reason names its value, and the graph has a grid with every integer
  // labeled, drawn to equal scale on both axes.
  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: y-intercept (0, b) and x-intercept (a, 0).
      const b = getRandomElement([1, -1]) * getRandomInt(2, 8);
      const a = getRandomElement([1, -1]) * getRandomInt(2, 8);
      if (Math.abs(a) === Math.abs(b)) continue;

      // Reduced fraction num/den with den > 0.
      const reduce = (num: number, den: number): [number, number] => {
        const g = gcd(num, den);
        const s = den < 0 ? -1 : 1;
        return [(s * num) / g, (s * den) / g];
      };
      const slopeTeX = ([num, den]: [number, number]) =>
        den === 1 ? `${num}` : `${num < 0 ? '-' : ''}\\frac{${Math.abs(num)}}{${den}}`;
      const constStr = (c: number) => (c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`);
      const line = (m: [number, number], c: number) => `$y = ${slopeTeX(m)}x${constStr(c)}$`;

      const m = reduce(-b, a);             // correct slope
      const mFlip = reduce(b, a);          // wrong sign
      const mRecip = reduce(-a, b);        // change in x over change in y

      const optionsData = [
        { text: line(m, b), isCorrect: true, reason: '' },
        { text: line(mFlip, b), isCorrect: false,
          reason: `its slope, $${slopeTeX(mFlip)}$, has the wrong sign, which happens when the coordinates are subtracted in opposite orders for the change in $y$ and the change in $x$` },
        { text: line(mRecip, b), isCorrect: false,
          reason: `its slope, $${slopeTeX(mRecip)}$, is the change in $x$ divided by the change in $y$, the reciprocal of the slope` },
        { text: line(m, a), isCorrect: false,
          reason: `its $y$-intercept, $${a}$, is the $x$-coordinate of the point where the line crosses the $x$-axis, not the $y$-axis` }
      ];
      if (new Set(optionsData.map(o => o.text)).size !== 4) continue;

      // STEP 2: Graph on a grid, same scale on both axes, every integer labeled.
      const minX = Math.min(0, a) - 2, maxX = Math.max(0, a) + 2;
      const minY = Math.min(0, b) - 2, maxY = Math.max(0, b) + 2;
      const U = 26, P = 30;
      const W = (maxX - minX) * U + 2 * P;
      const H = (maxY - minY) * U + 2 * P;
      const sx = (x: number) => P + (x - minX) * U;
      const sy = (y: number) => H - P - (y - minY) * U;
      const lab = (n: number) => String(n).replace('-', '\u2212'); // minus sign in SVG text

      let grid = '';
      let labels = '';
      for (let x = minX; x <= maxX; x++) {
        grid += `<line x1="${sx(x)}" y1="${sy(maxY)}" x2="${sx(x)}" y2="${sy(minY)}" stroke="currentColor" stroke-width="0.5" opacity="0.25"/>`;
        if (x !== 0 && x !== minX && x !== maxX) {
          labels += `<text x="${sx(x)}" y="${sy(0) + 14}" text-anchor="middle" font-size="10" fill="currentColor">${lab(x)}</text>`;
        }
      }
      for (let y = minY; y <= maxY; y++) {
        grid += `<line x1="${sx(minX)}" y1="${sy(y)}" x2="${sx(maxX)}" y2="${sy(y)}" stroke="currentColor" stroke-width="0.5" opacity="0.25"/>`;
        if (y !== 0 && y !== minY && y !== maxY) {
          labels += `<text x="${sx(0) - 5}" y="${sy(y) + 3.5}" text-anchor="end" font-size="10" fill="currentColor">${lab(y)}</text>`;
        }
      }
      labels += `<text x="${sx(0) - 5}" y="${sy(0) + 14}" text-anchor="end" font-size="10" fill="currentColor">0</text>`;
      labels += `<text x="${sx(maxX) + 6}" y="${sy(0) + 4}" font-size="13" font-style="italic" fill="currentColor">x</text>`;
      labels += `<text x="${sx(0)}" y="${sy(maxY) - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`;

      // Clip the line to the window: it runs from x = minX to maxX, cut at minY and maxY.
      const f = (x: number) => b - (b / a) * x;
      const g = (y: number) => a - (a / b) * y; // inverse
      const pts: [number, number][] = [];
      for (const x of [minX, maxX]) { const y = f(x); if (y >= minY && y <= maxY) pts.push([x, y]); }
      for (const y of [minY, maxY]) { const x = g(y); if (x > minX && x < maxX) pts.push([x, y]); }
      pts.sort((p, q) => p[0] - q[0]);
      const [p1, p2] = [pts[0], pts[pts.length - 1]];

      const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
        grid +
        `<line x1="${sx(minX)}" y1="${sy(0)}" x2="${sx(maxX)}" y2="${sy(0)}" stroke="currentColor" stroke-width="1.5"/>` +
        `<line x1="${sx(0)}" y1="${sy(minY)}" x2="${sx(0)}" y2="${sy(maxY)}" stroke="currentColor" stroke-width="1.5"/>` +
        labels +
        `<line x1="${sx(p1[0])}" y1="${sy(p1[1])}" x2="${sx(p2[0])}" y2="${sy(p2[1])}" stroke="#3b82f6" stroke-width="2.5"/>` +
        `<circle cx="${sx(0)}" cy="${sy(b)}" r="4" fill="#3b82f6"/>` +
        `<circle cx="${sx(a)}" cy="${sy(0)}" r="4" fill="#3b82f6"/>` +
        `</svg></div>`;

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
      const raw = `\\frac{${-b}}{${a}}`;
      const reduced = slopeTeX(m);
      const slopeStep = raw === reduced ? `$m = ${raw}$` : `$m = ${raw} = ${reduced}$`;

      return {
        questionText: `What is an equation of the line shown in the $xy$-plane?`,
        figureCode,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. An equation of a line can be written as $y = mx + b$, where $m$ is the slope and $b$ is the $y$-coordinate of the $y$-intercept. The line crosses the $y$-axis at $(0, ${b})$, so $b = ${b}$. The line also crosses the $x$-axis at $(${a}, 0)$. Moving from $(0, ${b})$ to $(${a}, 0)$, the change in $y$ is $0 - ${par(b)} = ${-b}$ and the change in $x$ is $${a}$, so the slope is ${slopeStep}. Therefore, an equation of the line is ${line(m, b)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_708: no valid draw');
  }
};
