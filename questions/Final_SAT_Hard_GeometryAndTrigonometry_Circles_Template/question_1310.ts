import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1310
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (-2, 0), radius: 3, shift: down 6, scale: 2]
 * - Difficulty factors: [Translation AND dilation combined]
 * - Distractor patterns: [Forgetting to scale radius, wrong direction]
 * - Constraints: [Both transformations apply]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Two circles, different sizes - requires Mafs]
 *
 * Review fix: \\\\cdot and \\\\times were double escaped, so the answer showed "(3cdot5)^2" and
 * the explanation "3times5"; two wrong choices multiplied the squared terms by 2 (not a slip from
 * this problem) and the reasons did not name values; circle A was always centered on the x-axis
 * with a center to the left, and shifted down; the figure squashed the circle out of proportion
 * (x and y scales differed), had no y tick labels, no axis letters, hyphen negatives and a center
 * dot. Now the center and the shift direction (up or down) vary, the wrong choices are real
 * slips (scale factor not squared, shift in the wrong direction, radius not scaled), and the
 * figure is rebuilt to true proportions.
 */

export const generator_1310 = {
  metadata: {
    id: "1310",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const xTerm = (c: number) => (c === 0 ? `x^{2}` : c > 0 ? `(x-${c})^{2}` : `(x+${Math.abs(c)})^{2}`);
    const yTerm = (c: number) => (c === 0 ? `y^{2}` : c > 0 ? `(y-${c})^{2}` : `(y+${Math.abs(c)})^{2}`);

    for (let attempt = 0; attempt < 200; attempt++) {
      const h = (Math.random() < 0.5 ? -1 : 1) * getRandomInt(1, 5);
      const k = getRandomInt(-3, 3);
      const rA = getRandomInt(2, 5);
      const shift = getRandomInt(3, 8);
      const scale = getRandomInt(2, 3);
      const down = Math.random() < 0.6;

      const newK = down ? k - shift : k + shift;
      const wrongK = down ? k + shift : k - shift;
      const rB = rA * scale;

      const correctText = `${xTerm(h)}+${yTerm(newK)}=${rB * rB}`;
      const notSquared = `${xTerm(h)}+${yTerm(newK)}=${scale * rA * rA}`; // multiplied r^2 by the scale factor
      const wrongDir = `${xTerm(h)}+${yTerm(wrongK)}=${rB * rB}`;          // moved the center the other way
      const sameRadius = `${xTerm(h)}+${yTerm(newK)}=${rA * rA}`;          // forgot to enlarge the radius
      if (new Set([correctText, notSquared, wrongDir, sameRadius]).size !== 4) continue;

      const dirWord = down ? 'down' : 'up';
      const otherWord = down ? 'up' : 'down';
      const optionsData = [
        { text: correctText, isCorrect: true, reason: '' },
        { text: notSquared, isCorrect: false, reason: `$${notSquared}$ multiplies $r^{2}=${rA * rA}$ by ${scale}, which gives a radius of $\\sqrt{${scale * rA * rA}}$, not ${rB}; when the radius is multiplied by ${scale}, $r^{2}$ is multiplied by $${scale}^{2}=${scale * scale}$` },
        { text: wrongDir, isCorrect: false, reason: `$${wrongDir}$ has center $(${h}, ${wrongK})$, which is circle A shifted ${otherWord} ${shift} units instead of ${dirWord}` },
        { text: sameRadius, isCorrect: false, reason: `$${sameRadius}$ has the correct center but keeps the radius of circle A, ${rA}, instead of ${scale} times that radius` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // ---------------- Figure: circle A to true proportions ----------------
      const lab = 1.1;
      const aLab = [h + (rA + lab) * 0.72 * (h >= 0 ? 1 : -1), k + (rA + lab) * 0.72];
      const xmin = Math.min(h - rA, 0, aLab[0]) - 2;
      const xmax = Math.max(h + rA, 0, aLab[0]) + 2;
      const ymin = Math.min(k - rA, 0) - 2;
      const ymax = Math.max(k + rA, 0, aLab[1]) + 2;
      const P = 18;
      let s = (420 - 2 * P) / (xmax - xmin);
      if ((ymax - ymin) * s > 380) s = 380 / (ymax - ymin);
      const W = Math.round((xmax - xmin) * s + 2 * P);
      const H = Math.round((ymax - ymin) * s + 2 * P);
      const MX = (x: number) => Math.round((P + (x - xmin) * s) * 10) / 10;
      const MY = (y: number) => Math.round((P + (ymax - y) * s) * 10) / 10;
      const num = (n: number) => (n < 0 ? `−${Math.abs(n)}` : `${n}`);
      const rPx = rA * s;
      const clashes = (lx: number, ly: number) => Math.abs(Math.hypot(lx - MX(h), ly - MY(k)) - rPx) < 9;

      let ticks = '';
      for (let x = Math.ceil(xmin); x <= Math.floor(xmax - 1); x++) {
        if (x === 0) continue;
        ticks += `<line x1="${MX(x)}" y1="${MY(0) - 3}" x2="${MX(x)}" y2="${MY(0) + 3}" stroke="currentColor" stroke-width="1"/>`;
        if (x % 2 === 0 && !clashes(MX(x), MY(0) + 11)) ticks += `<text x="${MX(x)}" y="${MY(0) + 15}" text-anchor="middle" font-size="11" fill="currentColor">${num(x)}</text>`;
      }
      for (let y = Math.ceil(ymin); y <= Math.floor(ymax - 1); y++) {
        if (y === 0) continue;
        ticks += `<line x1="${MX(0) - 3}" y1="${MY(y)}" x2="${MX(0) + 3}" y2="${MY(y)}" stroke="currentColor" stroke-width="1"/>`;
        if (y % 2 === 0 && !clashes(MX(0) - 12, MY(y))) ticks += `<text x="${MX(0) - 6}" y="${MY(y) + 4}" text-anchor="end" font-size="11" fill="currentColor">${num(y)}</text>`;
      }

      const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">` +
        `<line x1="${MX(xmin)}" y1="${MY(0)}" x2="${MX(xmax)}" y2="${MY(0)}" stroke="currentColor" stroke-width="1.2"/>` +
        `<line x1="${MX(0)}" y1="${MY(ymin)}" x2="${MX(0)}" y2="${MY(ymax)}" stroke="currentColor" stroke-width="1.2"/>` +
        `<text x="${MX(xmax) - 2}" y="${MY(0) - 7}" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">x</text>` +
        `<text x="${MX(0) + 8}" y="${MY(ymax) + 10}" font-size="13" font-style="italic" fill="currentColor">y</text>` +
        ticks +
        `<circle cx="${MX(h)}" cy="${MY(k)}" r="${Math.round(rPx * 10) / 10}" fill="none" stroke="currentColor" stroke-width="2"/>` +
        `<text x="${MX(aLab[0])}" y="${MY(aLab[1]) + 5}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">A</text>` +
        `</svg></div>`;

      return {
        questionText: `Circle A (shown) is defined by the equation $${xTerm(h)}+${yTerm(k)}=${rA * rA}$. Circle B (not shown) is the result of shifting circle A ${dirWord} ${shift} units and increasing the radius so that the radius of circle B is ${scale} times the radius of circle A. Which equation defines circle B?`,
        figureCode,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctText,
        explanation: `Choice ${correctOption.letter} is correct. The graph of $(x-h)^{2}+(y-k)^{2}=r^{2}$ is a circle with center $(h, k)$ and radius $r$, so circle A has center $(${h}, ${k})$ and radius $\\sqrt{${rA * rA}}=${rA}$. Shifting ${dirWord} ${shift} units changes only the $y$-coordinate of the center: $${k}${down ? '-' : '+'}${shift}=${newK}$, so circle B has center $(${h}, ${newK})$. The radius of circle B is $${scale}(${rA})=${rB}$, so $r^{2}=${rB}^{2}=${rB * rB}$. An equation of circle B is $${correctText}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_1310: could not build distinct choices');
  }
};
