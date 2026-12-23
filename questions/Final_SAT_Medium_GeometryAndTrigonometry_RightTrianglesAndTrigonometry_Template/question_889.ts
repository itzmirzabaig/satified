import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 889
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Adjacent: 41, Hypotenuse: 42 (double-digit, close values)]
 * - Difficulty factors: [Cosine ratio, identifying adjacent side vs hypotenuse]
 * - Distractor patterns: [Reciprocal (42/41), adjacent/hypotenuse reversed, 1/adjacent, 1/hypotenuse]
 * - Constraints: [Must satisfy triangle inequality, hypotenuse must be longest side]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Right triangle with angle A at origin]
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

// Simplify sqrt(n) to k*sqrt(m) with m squarefree.
const simplifySqrt = (n: number): { k: number; m: number } => {
  let k = 1;
  let m = n;
  for (let f = 2; f * f <= m; f++) {
    while (m % (f * f) === 0) { m /= f * f; k *= f; }
  }
  return { k, m };
};
const radTex = (k: number, m: number): string =>
  m === 1 ? `${k}` : (k === 1 ? `\\sqrt{${m}}` : `${k}\\sqrt{${m}}`);
// k*sqrt(m) over n, or n over k*sqrt(m), with the whole numbers k and n reduced.
const radOver = (k: number, m: number, n: number): string => {
  const g = gcd(k, n);
  return n / g === 1 ? radTex(k / g, m) : `\\frac{${radTex(k / g, m)}}{${n / g}}`;
};
const overRad = (n: number, k: number, m: number): string => {
  const g = gcd(k, n);
  return k / g === 1 && m === 1 ? `${n / g}` : `\\frac{${n / g}}{${radTex(k / g, m)}}`;
};

export const generator_889 = {
  metadata: {
    id: "889",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  // Fixed (Q1360): the stem said "shown above", the answer could be an unreduced fraction
  // (33/36), choices were plain text like 33/37 instead of typeset fractions, two wrong
  // choices (1 over a side) were no real slip and no reason named its value, numbers in the
  // explanation were outside math, the figure used a blue stroke with wasted space, and it
  // always asked for cos A. Now the two labeled sides share no factor so the answer is in
  // lowest terms, it asks for cos A or sin B (both equal AC/AB), the wrong choices are real
  // slips (inverted ratio, the opposite leg BC used in place of AC, or a ratio of the two
  // legs) with reasons naming values, and the figure is drawn to scale in currentColor.
  generate: (): QuestionData => {
    // STEP 1: AC (leg adjacent to angle A) and AB (hypotenuse) close in length, as in the
    // original (41 and 42). gcd(AC, AB) = 1 keeps AC/AB in lowest terms. BC = sqrt(AB^2 - AC^2)
    // is simplified to k*sqrt(m). Redraw if any two choice values could coincide.
    let ac = 0, ab = 0, bc2 = 0;
    let ok = false;
    do {
      ac = getRandomInt(30, 60);
      ab = ac + getRandomInt(1, 5);
      bc2 = ab * ab - ac * ac;
      const bc = Math.sqrt(bc2);
      const vals = [ac / ab, ab / ac, bc / ab, bc / ac, ac / bc];
      ok = gcd(ac, ab) === 1 && vals.every((v, i) => vals.every((w, j) => i === j || Math.abs(v - w) > 1e-9));
    } while (!ok);
    const bc = Math.sqrt(bc2);
    const { k, m } = simplifySqrt(bc2);
    const bcTex = radTex(k, m);

    // STEP 2: Ask for cos A or sin B; both are AC/AB.
    const askCos = getRandomElement([true, false]);
    const asked = askCos ? '\\cos A' : '\\sin B';
    const correctTex = `\\frac{${ac}}{${ab}}`;
    const invTex = `\\frac{${ab}}{${ac}}`;
    const bcOverAbTex = radOver(k, m, ab);
    // Ratio of the legs: BC/AC (tan A) when cos A is asked, AC/BC (tan B) when sin B is asked.
    const legsTex = askCos ? radOver(k, m, ac) : overRad(ac, k, m);

    const optionsData = askCos
      ? [
          { text: `$${correctTex}$`, isCorrect: true, reason: '' },
          { text: `$${invTex}$`, isCorrect: false, reason: `$${invTex}$ is $\\frac{AB}{AC}$, the hypotenuse over the adjacent leg; the ratio is inverted, and a cosine cannot be greater than $1$` },
          { text: `$${bcOverAbTex}$`, isCorrect: false, reason: `$${bcOverAbTex}$ is $\\frac{BC}{AB}$, where $BC=\\sqrt{${ab}^2-${ac}^2}=${bcTex}$; this uses the leg opposite angle $A$, so it is $\\sin A$, not $\\cos A$` },
          { text: `$${legsTex}$`, isCorrect: false, reason: `$${legsTex}$ is $\\frac{BC}{AC}$, the opposite leg over the adjacent leg, which is $\\tan A$, not $\\cos A$` }
        ]
      : [
          { text: `$${correctTex}$`, isCorrect: true, reason: '' },
          { text: `$${invTex}$`, isCorrect: false, reason: `$${invTex}$ is $\\frac{AB}{AC}$, the hypotenuse over the opposite leg; the ratio is inverted, and a sine cannot be greater than $1$` },
          { text: `$${bcOverAbTex}$`, isCorrect: false, reason: `$${bcOverAbTex}$ is $\\frac{BC}{AB}$, where $BC=\\sqrt{${ab}^2-${ac}^2}=${bcTex}$; this uses the leg adjacent to angle $B$, so it is $\\cos B$, not $\\sin B$` },
          { text: `$${legsTex}$`, isCorrect: false, reason: `$${legsTex}$ is $\\frac{AC}{BC}$, the opposite leg over the adjacent leg, which is $\\tan B$, not $\\sin B$` }
        ];

    // STEP 3: Shuffle and assign letters (letters are only meaningful now).
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 4: Figure drawn to scale: A at the left, C (right angle) on the base at distance AC,
    // B above C at height BC. Height of the picture follows the triangle, so no empty band.
    const W = 420, ML = 40, MR = 40, MT = 30, MB = 40;
    const s = (W - ML - MR) / ac;
    const H = Math.round(MT + bc * s + MB);
    const r2 = (v: number) => Math.round(v * 100) / 100;
    const Ax = ML, Ay = MT + bc * s;
    const Cx = ML + ac * s, Cy = Ay;
    const Bx = Cx, By = MT;
    const box = 12;
    const rightAngle = `M ${r2(Cx)} ${r2(Cy - box)} L ${r2(Cx - box)} ${r2(Cy - box)} L ${r2(Cx - box)} ${r2(Cy)}`;
    // Hypotenuse label set off along the outward normal (up and to the left of AB).
    const dx = Bx - Ax, dy = By - Ay, len = Math.hypot(dx, dy);
    const nx = dy / len, ny = -dx / len;
    const hx = (Ax + Bx) / 2 + 12 * nx, hy = (Ay + By) / 2 + 12 * ny;

    const figureCode = `<div style="width:100%;max-width:420px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${r2(Ax)},${r2(Ay)} ${r2(Cx)},${r2(Cy)} ${r2(Bx)},${r2(By)}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="${rightAngle}" fill="none" stroke="currentColor" stroke-width="1.4"/>` +
      `<text x="${r2(Ax - 10)}" y="${r2(Ay + 6)}" text-anchor="end" font-size="16" font-style="italic" fill="currentColor">A</text>` +
      `<text x="${r2(Cx + 10)}" y="${r2(Cy + 6)}" text-anchor="start" font-size="16" font-style="italic" fill="currentColor">C</text>` +
      `<text x="${r2(Bx + 10)}" y="${r2(By + 6)}" text-anchor="start" font-size="16" font-style="italic" fill="currentColor">B</text>` +
      `<text x="${r2((Ax + Cx) / 2)}" y="${r2(Cy + 24)}" text-anchor="middle" font-size="15" fill="currentColor">${ac}</text>` +
      `<text x="${r2(hx)}" y="${r2(hy)}" text-anchor="end" font-size="15" fill="currentColor">${ab}</text>` +
      `</svg></div>`;

    // STEP 5: Explanation from the shuffled letters and live values.
    const solution = askCos
      ? `The cosine of an acute angle in a right triangle is the length of the leg adjacent to the angle divided by the length of the hypotenuse. In the figure, the leg adjacent to angle $A$ is $AC=${ac}$ and the hypotenuse is $AB=${ab}$, so $\\cos A=\\frac{AC}{AB}=${correctTex}$.`
      : `The sine of an acute angle in a right triangle is the length of the leg opposite the angle divided by the length of the hypotenuse. In the figure, the leg opposite angle $B$ is $AC=${ac}$ and the hypotenuse is $AB=${ab}$, so $\\sin B=\\frac{AC}{AB}=${correctTex}$.`;
    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    // STEP 6: Return question data.
    return {
      questionText: `In the figure, triangle $ABC$ has a right angle at $C$. What is the value of $${asked}$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
