import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1317
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (0, k), radius: r, shift: down]
 * - Difficulty factors: [Translation of a circle in standard form]
 * - Distractor patterns: [Wrong direction, wrong axis, sign slip]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Two circles, original and shifted]
 *
 * FIXED (earlier):
 * - Rebuilt a corrupted nested-IIFE figure that threw at runtime.
 * - Handled the zero coordinate so the term renders as y^2, not (y-0)^2.
 *
 * FIXED (review of site question 841):
 * - Before: the center was always on the y-axis, the shift was always down,
 *   and the figure printed numbered axes, so the center of circle B could be
 *   read off the picture (the figure gave the answer away). The tick numbers
 *   also sat on top of the circles. Reasons were not tied to the choice values,
 *   and the explanation used k for the center without defining it.
 *   Now: random center (h, k) in any quadrant, random direction (up, down,
 *   left, right), a figure drawn to scale with no numbers, wrong choices that
 *   are real slips (wrong direction, shift applied to the other coordinate,
 *   signs of the new center not reversed in the equation), each reason names
 *   the center of that choice, and choices are distinct by a redraw loop.
 */

export const generator_1317 = {
  metadata: {
    id: "1317",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    type Dir = 'up' | 'down' | 'left' | 'right';
    const opposite: Record<Dir, Dir> = { up: 'down', down: 'up', left: 'right', right: 'left' };
    // Shift in the stated direction, as [dx, dy] per unit.
    const vec: Record<Dir, [number, number]> = { up: [0, 1], down: [0, -1], left: [-1, 0], right: [1, 0] };

    // (x - c)^2 with the correct sign; c = 0 collapses to x^2.
    const term = (v: string, c: number): string => {
      if (c === 0) return `${v}^{2}`;
      return `(${v}${c > 0 ? '-' : '+'}${Math.abs(c)})^{2}`;
    };
    const eq = (a: number, b: number, rr: number) => `${term('x', a)}+${term('y', b)}=${rr}`;

    let h = 0, k = 0, r = 0, shift = 0;
    let dir: Dir = 'down';
    let nh = 0, nk = 0;            // correct center of circle B
    let oh = 0, ok = 0;            // shifted the opposite way
    let wh = 0, wk = 0;            // shift applied to the other coordinate
    let sh = 0, sk = 0;            // signs of B's center not reversed in the equation
    let wrongAxisDir: Dir = 'left';
    let guard = 0;
    do {
      h = getRandomInt(-5, 5);
      k = getRandomInt(-5, 5);
      r = getRandomInt(3, 8);
      shift = getRandomInt(2, 7);
      dir = getRandomElement<Dir>(['up', 'down', 'left', 'right']);
      const [dx, dy] = vec[dir];
      nh = h + dx * shift; nk = k + dy * shift;
      oh = h - dx * shift; ok = k - dy * shift;
      // Same signed amount, applied to the other coordinate
      // (down 4 -> subtract 4 from x, i.e. a shift left).
      wh = h + dy * shift; wk = k + dx * shift;
      wrongAxisDir = dir === 'up' ? 'right' : dir === 'down' ? 'left' : dir === 'right' ? 'up' : 'down';
      sh = -nh; sk = -nk;
      guard++;
      // Need both coordinates of B nonzero so the sign slip changes both terms,
      // and all four centers distinct (equal radius, so distinct center = distinct equation).
      const keys = new Set([`${nh},${nk}`, `${oh},${ok}`, `${wh},${wk}`, `${sh},${sk}`]);
      if (nh !== 0 && nk !== 0 && keys.size === 4) break;
    } while (guard < 200);

    const r2 = r * r;
    const eqA = eq(h, k, r2);
    const correctText = eq(nh, nk, r2);
    const isVertical = dir === 'up' || dir === 'down';
    const coordName = isVertical ? '$y$-coordinate' : '$x$-coordinate';
    const otherCoordName = isVertical ? '$x$-coordinate' : '$y$-coordinate';
    const signWord = dir === 'up' || dir === 'right' ? 'adds' : 'subtracts';
    const signOp = dir === 'up' || dir === 'right' ? '+' : '-';
    const fmtSum = (base: number) => (base < 0 ? `(${base})` : `${base}`);
    const newCenterCalc = isVertical
      ? `(${h}, ${fmtSum(k)} ${signOp} ${shift}) = (${nh}, ${nk})`
      : `(${fmtSum(h)} ${signOp} ${shift}, ${k}) = (${nh}, ${nk})`;

    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      {
        text: eq(oh, ok, r2), isCorrect: false,
        reason: `$${eq(oh, ok, r2)}$ has center $(${oh}, ${ok})$, which is circle A shifted ${opposite[dir]} ${shift} units instead of ${dir}`
      },
      {
        text: eq(wh, wk, r2), isCorrect: false,
        reason: `$${eq(wh, wk, r2)}$ has center $(${wh}, ${wk})$, which is circle A shifted ${wrongAxisDir} ${shift} units: the shift was applied to the ${otherCoordName} instead of the ${coordName}`
      },
      {
        text: eq(sh, sk, r2), isCorrect: false,
        reason: `$${eq(sh, sk, r2)}$ has center $(${sh}, ${sk})$: it puts the coordinates of circle B's center $(${nh}, ${nk})$ into the equation without reversing their signs`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // ------------------------------------------------------------------
    // Figure: both circles to true scale, axes, labels A and B, no numbers
    // (numbered axes would let the student read the answer off the picture).
    // ------------------------------------------------------------------
    const W = 400, H = 340, P = 20;
    const xmin = Math.min(h, nh, 0) - r - 2, xmax = Math.max(h, nh, 0) + r + 2;
    const ymin = Math.min(k, nk, 0) - r - 2, ymax = Math.max(k, nk, 0) + r + 2;
    const scale = Math.min((W - 2 * P) / (xmax - xmin), (H - 2 * P) / (ymax - ymin));
    const ox = W / 2 - ((xmin + xmax) / 2) * scale;
    const oy = H / 2 + ((ymin + ymax) / 2) * scale;
    const mx = (x: number) => +(ox + x * scale).toFixed(1);
    const my = (y: number) => +(oy - y * scale).toFixed(1);
    const pr = +(r * scale).toFixed(1);
    // Labels sit just outside each circle, on the side away from the other
    // circle (vertical shift: top of the higher circle, bottom of the lower one;
    // horizontal shift: top of both), offset right of the center line so they
    // never sit on the y-axis.
    const lab = (cx: number, cy: number, below: boolean) => ({
      x: mx(cx) + 6,
      y: below ? my(cy) + pr + 16 : my(cy) - pr - 6
    });
    const aBelow = isVertical && k < nk;
    const bBelow = isVertical && nk < k;
    const la = lab(h, k, aBelow), lb = lab(nh, nk, bBelow);
    // Axis letters: pick a spot that does not overlap either circle label
    // (boxes are about 12 px square; text y is the baseline).
    const hits = (x0: number, y0: number) =>
      [la, lb].some(p => Math.abs(x0 - (p.x + 5)) < 16 && Math.abs(y0 - p.y) < 16);
    const yTop = my(ymax) + 12;
    const yLab = [
      { x: mx(0) - 12, y: yTop }, { x: mx(0) + 12, y: yTop },
      { x: mx(0) - 12, y: yTop + 18 }, { x: mx(0) + 12, y: yTop + 18 }
    ].find(c => !hits(c.x, c.y)) || { x: mx(0) - 12, y: yTop };
    const xLab = [
      { x: mx(xmax) - 8, y: my(0) + 15 }, { x: mx(xmax) - 8, y: my(0) - 6 }
    ].find(c => !hits(c.x, c.y)) || { x: mx(xmax) - 8, y: my(0) + 15 };
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">`
      + `<line x1="${mx(xmin)}" y1="${my(0)}" x2="${mx(xmax)}" y2="${my(0)}" stroke="currentColor" stroke-width="1.2"/>`
      + `<line x1="${mx(0)}" y1="${my(ymin)}" x2="${mx(0)}" y2="${my(ymax)}" stroke="currentColor" stroke-width="1.2"/>`
      + `<text x="${xLab.x}" y="${xLab.y}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">x</text>`
      + `<text x="${yLab.x}" y="${yLab.y}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`
      + `<circle cx="${mx(h)}" cy="${my(k)}" r="${pr}" fill="none" stroke="currentColor" stroke-width="2"/>`
      + `<circle cx="${mx(nh)}" cy="${my(nk)}" r="${pr}" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4"/>`
      + `<text x="${la.x}" y="${la.y}" font-size="14" font-weight="bold" fill="currentColor">A</text>`
      + `<text x="${lb.x}" y="${lb.y}" font-size="14" font-weight="bold" fill="currentColor">B</text>`
      + `</svg></div>`;

    return {
      questionText: `The equation $${eqA}$ represents circle A in the $xy$-plane. Circle B is obtained by shifting circle A ${dir} ${shift} units. Which of the following equations represents circle B?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. The equation of a circle with center $(h, k)$ and radius $r$ is $(x-h)^{2}+(y-k)^{2}=r^{2}$. Circle A, $${eqA}$, has center $(${h}, ${k})$ and radius $\\sqrt{${r2}} = ${r}$. Shifting a circle ${dir} ${shift} units ${signWord} ${shift} ${signWord === 'adds' ? 'to' : 'from'} the ${coordName} of its center and does not change its radius. So circle B has center $${newCenterCalc}$ and radius $${r}$, and its equation is $${correctText}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
