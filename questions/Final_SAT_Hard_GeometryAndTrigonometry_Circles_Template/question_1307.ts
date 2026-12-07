import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1307
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (0, k), radius: r, shift: down `shift`]
 * - Difficulty factors: [Vertical translation, negative direction]
 * - Distractor patterns: [Wrong sign on shift, shifting wrong direction, horizontal shift]
 * - Constraints: [Downward shift decreases y-coordinate]
 * - Question type: [Figure->Multiple Choice Text]
 * - Figure generation: [Two circles stacked vertically]
 *
 * Review fix: one wrong choice moved the center down twice as far (not a slip a student makes)
 * and a collision fallback nudged it by 1; the explanation used an undefined k_new and gave
 * reasons without values; the circle was always centered on the y-axis and always shifted down;
 * the figure was small, had hyphen negatives, no x and y axis letters, tick labels sitting on
 * the circles and A and B written at the centers. Now the shift direction (up, down, left,
 * right) and the center vary, the wrong choices are real slips (opposite direction, shifting
 * along the other axis, writing the new center's coordinate with the wrong sign), choices are
 * redrawn until distinct, and the figure is rebuilt to true proportions with labels outside
 * the circles.
 */

type Dir = 'up' | 'down' | 'left' | 'right';

export const generator_1307 = {
  metadata: {
    id: "1307",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const xTerm = (c: number): string => (c === 0 ? `x^{2}` : c > 0 ? `(x-${c})^{2}` : `(x+${Math.abs(c)})^{2}`);
    const yTerm = (c: number): string => (c === 0 ? `y^{2}` : c > 0 ? `(y-${c})^{2}` : `(y+${Math.abs(c)})^{2}`);
    const eq = (a: number, b: number, rr: number) => `${xTerm(a)}+${yTerm(b)}=${rr}`;
    const delta = (d: Dir, s: number): [number, number] =>
      d === 'up' ? [0, s] : d === 'down' ? [0, -s] : d === 'right' ? [s, 0] : [-s, 0];
    const opposite: Record<Dir, Dir> = { up: 'down', down: 'up', left: 'right', right: 'left' };
    // Shifting along the other axis in the matching sense (down -> left, up -> right, and so on).
    const otherAxis: Record<Dir, Dir> = { up: 'right', down: 'left', left: 'down', right: 'up' };

    for (let attempt = 0; attempt < 300; attempt++) {
      const h = getRandomInt(-3, 3);
      const k = getRandomInt(-3, 3);
      const r = getRandomInt(4, 8);
      const shift = getRandomInt(2, 5);
      const dir = (['up', 'down', 'left', 'right'] as Dir[])[getRandomInt(0, 3)];
      const vertical = dir === 'up' || dir === 'down';

      const [dx, dy] = delta(dir, shift);
      const nh = h + dx, nk = k + dy;
      const rr = r * r;

      const [ox1, oy1] = delta(opposite[dir], shift);
      const [ox2, oy2] = delta(otherAxis[dir], shift);

      const correctText = eq(nh, nk, rr);
      const oppText = eq(h + ox1, k + oy1, rr);
      const axisText = eq(h + ox2, k + oy2, rr);
      // Sign slip: the changed coordinate of the new center is written into the equation with the wrong sign.
      const moved = vertical ? nk : nh;
      if (moved === 0) continue;
      const signText = vertical ? eq(nh, -nk, rr) : eq(-nh, nk, rr);

      // If the sign slip lands back on circle A's own equation the choice is confusing, so redraw.
      const texts = [correctText, oppText, axisText, signText, eq(h, k, rr)];
      if (new Set(texts).size !== 5) continue;

      const coordName = vertical ? '$y$-coordinate' : '$x$-coordinate';
      const dirWord = (d: Dir) => (d === 'left' || d === 'right' ? `to the ${d}` : d);
      const optionsData = [
        { text: correctText, isCorrect: true, reason: '' },
        {
          text: oppText,
          isCorrect: false,
          reason: `$${oppText}$ is circle A shifted ${shift} units ${dirWord(opposite[dir])} instead of ${dirWord(dir)}`
        },
        {
          text: axisText,
          isCorrect: false,
          reason: `$${axisText}$ is circle A shifted ${shift} units ${dirWord(otherAxis[dir])}; it changes the ${vertical ? '$x$-coordinate' : '$y$-coordinate'} of the center instead of the ${coordName}`
        },
        {
          text: signText,
          isCorrect: false,
          reason: `$${signText}$ has center $(${vertical ? nh : -nh}, ${vertical ? -nk : nk})$; it uses the correct new ${coordName}, $${moved}$, but writes it into the equation with the wrong sign, since a center ${coordName} of $${moved}$ gives $${vertical ? yTerm(moved) : xTerm(moved)}$`
        }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // ---------------- Figure: both circles to true proportions ----------------
      const ux = h - nh, uy = k - nk; // from B's center toward A's center
      const ul = Math.hypot(ux, uy);
      // Tilt the label direction away from the axis the circles slide along, so A and B never sit on an axis.
      const px0 = uy === 0 ? 0 : (h >= 0 ? 1 : -1);
      const py0 = ux === 0 ? 0 : (k >= 0 ? 1 : -1);
      const lab = 1.1; // label distance outside the circle, in units
      const labelAt = (cx: number, cy: number, sx: number, sy: number) => {
        const tx = sx * ux / ul + 0.9 * px0, ty = sy * uy / ul + 0.9 * py0;
        const tl = Math.hypot(tx, ty);
        return [cx + (tx / tl) * (r + lab), cy + (ty / tl) * (r + lab)];
      };
      const aLab = labelAt(h, k, 1, 1);     // A: on the side away from B
      const bLab = labelAt(nh, nk, -1, -1); // B: on the side away from A

      const xmin = Math.min(h - r, nh - r, 0, aLab[0], bLab[0]) - 1.5;
      const xmax = Math.max(h + r, nh + r, 0, aLab[0], bLab[0]) + 2;
      const ymin = Math.min(k - r, nk - r, 0, aLab[1], bLab[1]) - 1.5;
      const ymax = Math.max(k + r, nk + r, 0, aLab[1], bLab[1]) + 2;
      const P = 18;
      let s = (440 - 2 * P) / (xmax - xmin);
      if ((ymax - ymin) * s > 400) s = 400 / (ymax - ymin);
      const W = Math.round((xmax - xmin) * s + 2 * P);
      const H = Math.round((ymax - ymin) * s + 2 * P);
      const MX = (x: number) => Math.round((P + (x - xmin) * s) * 10) / 10;
      const MY = (y: number) => Math.round((P + (ymax - y) * s) * 10) / 10;
      const num = (n: number) => (n < 0 ? `−${Math.abs(n)}` : `${n}`);

      const span = Math.max(xmax - xmin, ymax - ymin);
      const step = span > 24 ? 4 : 2;
      // A tick label is left out (tick mark kept) when a circle's outline runs through it.
      const rPx = r * s;
      const clashes = (lx: number, ly: number) =>
        [[MX(h), MY(k)], [MX(nh), MY(nk)]].some(([cx, cy]) => Math.abs(Math.hypot(lx - cx, ly - cy) - rPx) < 9);
      let ticks = '';
      for (let x = Math.ceil(xmin / step) * step; x <= xmax - 1; x += step) {
        if (x === 0) continue;
        ticks += `<line x1="${MX(x)}" y1="${MY(0) - 3}" x2="${MX(x)}" y2="${MY(0) + 3}" stroke="currentColor" stroke-width="1"/>`;
        if (!clashes(MX(x), MY(0) + 11)) ticks += `<text x="${MX(x)}" y="${MY(0) + 15}" text-anchor="middle" font-size="11" fill="currentColor">${num(x)}</text>`;
      }
      for (let y = Math.ceil(ymin / step) * step; y <= ymax - 1; y += step) {
        if (y === 0) continue;
        ticks += `<line x1="${MX(0) - 3}" y1="${MY(y)}" x2="${MX(0) + 3}" y2="${MY(y)}" stroke="currentColor" stroke-width="1"/>`;
        if (!clashes(MX(0) - 12, MY(y))) ticks += `<text x="${MX(0) - 6}" y="${MY(y) + 4}" text-anchor="end" font-size="11" fill="currentColor">${num(y)}</text>`;
      }

      const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">` +
        `<line x1="${MX(xmin)}" y1="${MY(0)}" x2="${MX(xmax)}" y2="${MY(0)}" stroke="currentColor" stroke-width="1.2"/>` +
        `<line x1="${MX(0)}" y1="${MY(ymin)}" x2="${MX(0)}" y2="${MY(ymax)}" stroke="currentColor" stroke-width="1.2"/>` +
        `<text x="${MX(xmax) - 2}" y="${MY(0) - 7}" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">x</text>` +
        `<text x="${MX(0) + 8}" y="${MY(ymax) + 10}" font-size="13" font-style="italic" fill="currentColor">y</text>` +
        ticks +
        `<circle cx="${MX(h)}" cy="${MY(k)}" r="${Math.round(r * s * 10) / 10}" fill="none" stroke="currentColor" stroke-width="2"/>` +
        `<circle cx="${MX(nh)}" cy="${MY(nk)}" r="${Math.round(r * s * 10) / 10}" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>` +
        `<text x="${MX(aLab[0])}" y="${MY(aLab[1]) + 5}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">A</text>` +
        `<text x="${MX(bLab[0])}" y="${MY(bLab[1]) + 5}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">B</text>` +
        `</svg></div>`;

      const how = vertical
        ? `A shift ${dir} changes only the $y$-coordinate of the center: $${k}${dir === 'up' ? '+' : '-'}${shift}=${nk}$`
        : `A shift ${dir === 'right' ? 'to the right' : 'to the left'} changes only the $x$-coordinate of the center: $${h}${dir === 'right' ? '+' : '-'}${shift}=${nh}$`;

      return {
        questionText: `The equation $${eq(h, k, rr)}$ represents circle A. Circle B is obtained by shifting circle A ${shift} units ${dirWord(dir)} in the $xy$-plane. Which of the following equations represents circle B?`,
        figureCode,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctText,
        explanation: `Choice ${correctOption.letter} is correct. An equation of the form $(x-h)^{2}+(y-k)^{2}=r^{2}$ is a circle with center $(h, k)$ and radius $r$, so circle A has center $(${h}, ${k})$ and radius $\\sqrt{${rr}}=${r}$. ${how}. So circle B has center $(${nh}, ${nk})$ and the same radius ${r}, and its equation is $${correctText}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_1307: could not build distinct choices');
  }
};
