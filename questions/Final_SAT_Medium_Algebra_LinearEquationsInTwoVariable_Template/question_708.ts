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

      // STEP 2: Graph on a grid, every integer labeled where there is room.
      // Follow-up fix: the browser showed the blue line running through the x tick labels,
      // the intercept dots covering their own tick labels (the dot at (0, -3) hid the 3),
      // and large intercepts made the graph so tall that the x-axis fell below the card.
      // Now the plot is at most 400 by 250 (the svg is never scaled up past its own size, so
      // it is at most about 290 tall), both axes use the same scale unless an intercept label
      // needs a wider x unit (at most 1.5 times), and every label is placed by checking its
      // box against the line, the dots, the axes and the other labels.
      const minX = Math.min(0, a) - 2, maxX = Math.max(0, a) + 2;
      const minY = Math.min(0, b) - 2, maxY = Math.max(0, b) + 2;
      const lab = (n: number) => String(n).replace('-', '\u2212'); // minus sign in SVG text
      const r2 = (n: number) => Math.round(n * 100) / 100;

      const drawFigure = (Ux: number, Uy: number): string | null => {
        const PL = 16, PR = 22, PT = 24, PB = 14;
        const W = Math.round((maxX - minX) * Ux + PL + PR);
        const H = Math.round((maxY - minY) * Uy + PT + PB);
        const sx = (x: number) => r2(PL + (x - minX) * Ux);
        const sy = (y: number) => r2(PT + (maxY - y) * Uy);

        // Clip the line to the window: it runs from x = minX to maxX, cut at minY and maxY.
        const f = (x: number) => b - (b / a) * x;
        const g = (y: number) => a - (a / b) * y; // inverse
        const pts: [number, number][] = [];
        for (const x of [minX, maxX]) { const y = f(x); if (y >= minY && y <= maxY) pts.push([x, y]); }
        for (const y of [minY, maxY]) { const x = g(y); if (x > minX && x < maxX) pts.push([x, y]); }
        pts.sort((p, q) => p[0] - q[0]);
        const [p1, p2] = [pts[0], pts[pts.length - 1]];
        const L = { x1: sx(p1[0]), y1: sy(p1[1]), x2: sx(p2[0]), y2: sy(p2[1]) };

        // Label boxes, sized on the wide side (a digit about 0.64 of the font size, the minus
        // sign 0.84) so the gaps hold in any common font.
        type Anchor = 'start' | 'middle' | 'end';
        type Box = { l: number; t: number; r: number; b: number };
        const FS = 10;
        const boxOf = (x: number, y: number, anchor: Anchor, text: string, fs = FS): Box => {
          const w = [...text].reduce((s, ch) => s + (ch === '\u2212' ? 0.84 : 0.64), 0) * fs;
          const l = anchor === 'start' ? x : anchor === 'middle' ? x - w / 2 : x - w;
          return { l, t: y - fs * 0.8, r: l + w, b: y + fs * 0.12 };
        };
        const grow = (q: Box, m: number): Box => ({ l: q.l - m, t: q.t - m, r: q.r + m, b: q.b + m });
        const overlap = (p: Box, q: Box) => p.l < q.r && q.l < p.r && p.t < q.b && q.t < p.b;
        // Does the segment cross the box? (Liang-Barsky clipping)
        const segHits = (q: Box, x1: number, y1: number, x2: number, y2: number) => {
          let t0 = 0, t1 = 1;
          const dx = x2 - x1, dy = y2 - y1;
          const ps = [-dx, dx, -dy, dy];
          const qs = [x1 - q.l, q.r - x1, y1 - q.t, q.b - y1];
          for (let i = 0; i < 4; i++) {
            if (ps[i] === 0) { if (qs[i] < 0) return false; continue; }
            const t = qs[i] / ps[i];
            if (ps[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; }
            else { if (t < t0) return false; if (t < t1) t1 = t; }
          }
          return true;
        };
        const dots: [number, number][] = [[sx(0), sy(b)], [sx(a), sy(0)]];
        const axes = [
          [sx(minX), sy(0), sx(maxX), sy(0)],
          [sx(0), sy(minY), sx(0), sy(maxY)]
        ];
        const placed: Box[] = [];
        const fits = (q: Box) =>
          q.l >= 1 && q.t >= 1 && q.r <= W - 1 && q.b <= H - 1 &&
          !segHits(grow(q, 3), L.x1, L.y1, L.x2, L.y2) &&
          dots.every(([cx, cy]) => !overlap(grow(q, 2), { l: cx - 4, t: cy - 4, r: cx + 4, b: cy + 4 })) &&
          axes.every(([x1, y1, x2, y2]) => !segHits(grow(q, 1.5), x1, y1, x2, y2)) &&
          placed.every(p => !overlap(grow(q, 3), p));
        let labels = '';
        // Try each candidate spot in order and keep the first that fits; false if none does.
        const place = (cands: [number, number, Anchor][], text: string, extra = '', fs = FS) => {
          for (const [x, y, anchor] of cands) {
            const q = boxOf(x, y, anchor, text, fs);
            if (fits(q)) {
              placed.push(q);
              labels += `<text x="${r2(x)}" y="${r2(y)}" text-anchor="${anchor}" font-size="${fs}" fill="currentColor"${extra}>${text}</text>`;
              return true;
            }
          }
          return false;
        };

        let grid = '';
        for (let x = minX; x <= maxX; x++) {
          grid += `<line x1="${sx(x)}" y1="${sy(maxY)}" x2="${sx(x)}" y2="${sy(minY)}" stroke="currentColor" stroke-width="0.5" opacity="0.25"/>`;
        }
        for (let y = minY; y <= maxY; y++) {
          grid += `<line x1="${sx(minX)}" y1="${sy(y)}" x2="${sx(maxX)}" y2="${sy(y)}" stroke="currentColor" stroke-width="0.5" opacity="0.25"/>`;
        }

        // All x tick labels sit on one side of the x-axis and all y tick labels on one side
        // of the y-axis, the side the line does not use between the intercepts (below the
        // x-axis when b > 0, above it when b < 0; left of the y-axis when a > 0, right of it
        // when a < 0), so only a label next to an intercept can meet the line. A tick label
        // that still meets the line or a dot is left out (the grid still shows its unit).
        const xBelow = b > 0;
        const yLeft = a > 0;
        const xBase = xBelow ? sy(0) + 16 : sy(0) - 9;
        const yX = yLeft ? sx(0) - 7 : sx(0) + 7;
        const yAnchor: Anchor = yLeft ? 'end' : 'start';
        // An intercept label first stays lined up with its tick and moves farther from the
        // axis; if the line is still in the way it slides toward the origin by less than half
        // a unit, so it is always nearer its own tick than any other.
        const xCands = (x: number, isIntercept: boolean): [number, number, Anchor][] => {
          const c: [number, number, Anchor][] = [[sx(x), xBase, 'middle']];
          if (isIntercept) {
            for (const d of [3, 6, 9]) c.push([sx(x), xBelow ? xBase + d : xBase - d, 'middle']);
            for (let s = 1; s <= 0.42 * Ux; s++) c.push([sx(x) - Math.sign(x) * s, xBase, 'middle']);
          }
          return c;
        };
        const yCands = (y: number, isIntercept: boolean): [number, number, Anchor][] => {
          const c: [number, number, Anchor][] = [[yX, sy(y) + 3.5, yAnchor]];
          if (isIntercept) {
            for (const d of [3, 6, 9]) c.push([yLeft ? yX - d : yX + d, sy(y) + 3.5, yAnchor]);
            for (let s = 1; s <= 0.42 * Uy; s++) c.push([yX, sy(y) + 3.5 + Math.sign(y) * s, yAnchor]);
          }
          return c;
        };
        // Intercept labels go first so they get the best spots; they must be placed.
        if (!place(xCands(a, true), lab(a)) || !place(yCands(b, true), lab(b))) return null;
        for (let x = minX + 1; x < maxX; x++) if (x !== 0 && x !== a) place(xCands(x, false), lab(x));
        for (let y = minY + 1; y < maxY; y++) if (y !== 0 && y !== b) place(yCands(y, false), lab(y));
        // The origin label goes in the corner the line never enters.
        place([[yLeft ? sx(0) - 5 : sx(0) + 5, xBelow ? sy(0) + 14 : sy(0) - 8, yAnchor]], '0');
        const it = ' font-style="italic"';
        place([[sx(maxX) + 5, sy(0) + 4, 'start'], [sx(maxX) - 2, sy(0) - 6, 'end'], [sx(maxX) - 2, sy(0) + 15, 'end']], 'x', it, 13);
        place([[sx(0), sy(maxY) - 7, 'middle'], [sx(0) + 6, sy(maxY) + 10, 'start'], [sx(0) - 6, sy(maxY) + 10, 'end']], 'y', it, 13);

        return `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="width:100%;max-width:${W}px;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">` +
          grid +
          `<line x1="${sx(minX)}" y1="${sy(0)}" x2="${sx(maxX)}" y2="${sy(0)}" stroke="currentColor" stroke-width="1.5"/>` +
          `<line x1="${sx(0)}" y1="${sy(minY)}" x2="${sx(0)}" y2="${sy(maxY)}" stroke="currentColor" stroke-width="1.5"/>` +
          `<line x1="${L.x1}" y1="${L.y1}" x2="${L.x2}" y2="${L.y2}" stroke="#3b82f6" stroke-width="2.5"/>` +
          `<circle cx="${sx(0)}" cy="${sy(b)}" r="4" fill="#3b82f6"/>` +
          `<circle cx="${sx(a)}" cy="${sy(0)}" r="4" fill="#3b82f6"/>` +
          labels +
          `</svg></div>`;
      };

      // Same scale on both axes first; a wider x unit only if an intercept label needs it.
      const U = Math.min(30, 400 / (maxX - minX), 250 / (maxY - minY));
      let figureCode: string | null = null;
      for (const k of [1, 1.25, 1.5]) {
        figureCode = drawFigure(Math.min(U * k, 400 / (maxX - minX)), U);
        if (figureCode) break;
      }
      if (!figureCode) continue;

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
