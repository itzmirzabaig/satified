import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 898
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Leg=6, Hypotenuse=21 (double-digit, not clean Pythagorean triple)]
 * - Difficulty factors: [Pythagorean theorem, solving for unknown leg, algebraic expression]
 * - Distractor patterns: [Correct radical form, squared form, simple subtraction, no square root]
 * - Constraints: [Must satisfy a² + b² = c², leg < hypotenuse]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Right triangle with unknown side labeled 'a']
 *
 * FIXED:
 * - The figure used different x and y scales, so the triangle was not drawn
 *   to its true proportions, and it was outlined in a fixed blue; it is now
 *   drawn to scale with currentColor and a right angle mark.
 * - Choices were bare TeX; they are now wrapped in $...$ like other fixed files.
 * - Reasons named no values, and "c - b" was not a likely slip; each reason
 *   now names its value, and adding the squares is used instead.
 * - It always asked for the same vertical leg; now the unknown is either leg
 *   or the hypotenuse, labeled x.
 */

export const generator_898 = {
  metadata: {
    id: "898",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the unknown was always the vertical leg. Now it is a leg (vertical
    // or horizontal) or the hypotenuse.
    const mode = getRandomElement(['leg', 'leg', 'hyp'] as const);
    const isSquare = (n: number) => Number.isInteger(Math.sqrt(n));

    // Leg lengths in the figure (vertical V, horizontal Hz) and the hypotenuse.
    let V = 0, Hz = 0, hyp = 0;
    let vLabel = '', hLabel = '', cLabel = '';
    type Opt = { text: string; isCorrect: boolean; reason: string };
    let optionsData: Opt[];
    let solution: string;

    if (mode === 'leg') {
      // Known leg L and hypotenuse c with c^2 - L^2 not a perfect square, so the
      // answer is a genuine radical.
      let L = 0, c = 0;
      do {
        L = getRandomInt(5, 12);
        c = getRandomInt(15, 25);
      } while (isSquare(c * c - L * L));
      const x = Math.sqrt(c * c - L * L);
      hyp = c; cLabel = `${c}`;
      if (getRandomInt(0, 1) === 0) { V = x; vLabel = 'x'; Hz = L; hLabel = `${L}`; }
      else { Hz = x; hLabel = 'x'; V = L; vLabel = `${L}`; }
      optionsData = [
        { text: `$\\sqrt{${c}^2 - ${L}^2}$`, isCorrect: true, reason: '' },
        { text: `$${c}^2 - ${L}^2$`, isCorrect: false, reason: `$${c}^2 - ${L}^2$ is the value of $x^2$, not $x$; the square root must still be taken` },
        { text: `$\\sqrt{${c} - ${L}}$`, isCorrect: false, reason: `$\\sqrt{${c} - ${L}}$ subtracts the side lengths themselves instead of their squares` },
        { text: `$\\sqrt{${c}^2 + ${L}^2}$`, isCorrect: false, reason: `$\\sqrt{${c}^2 + ${L}^2}$ adds the squares as if $x$ were the hypotenuse, but the side of length $${c}$ is the hypotenuse, so $${L}^2$ must be subtracted from $${c}^2$` }
      ];
      solution = `The side of length $${c}$ is opposite the right angle, so it is the hypotenuse, and $x$ and $${L}$ are the legs. By the Pythagorean theorem, $x^2 + ${L}^2 = ${c}^2$, so $x^2 = ${c}^2 - ${L}^2$. Since $x$ is a length, it is positive, so $x = \\sqrt{${c}^2 - ${L}^2}$.`;
    } else {
      // Two known legs p < q with p^2 + q^2 not a perfect square.
      let p = 0, q = 0;
      do {
        p = getRandomInt(5, 12);
        q = getRandomInt(p + 2, 18);
      } while (isSquare(p * p + q * q));
      hyp = Math.sqrt(p * p + q * q); cLabel = 'x';
      if (getRandomInt(0, 1) === 0) { V = p; Hz = q; } else { V = q; Hz = p; }
      vLabel = `${V}`; hLabel = `${Hz}`;
      optionsData = [
        { text: `$\\sqrt{${p}^2 + ${q}^2}$`, isCorrect: true, reason: '' },
        { text: `$${p}^2 + ${q}^2$`, isCorrect: false, reason: `$${p}^2 + ${q}^2$ is the value of $x^2$, not $x$; the square root must still be taken` },
        { text: `$\\sqrt{${p} + ${q}}$`, isCorrect: false, reason: `$\\sqrt{${p} + ${q}}$ adds the leg lengths themselves instead of their squares` },
        { text: `$\\sqrt{${q}^2 - ${p}^2}$`, isCorrect: false, reason: `$\\sqrt{${q}^2 - ${p}^2}$ subtracts the squares as if $x$ were a leg, but $x$ is opposite the right angle, so it is the hypotenuse` }
      ];
      solution = `The side of length $x$ is opposite the right angle, so it is the hypotenuse, and the legs have lengths $${p}$ and $${q}$. By the Pythagorean theorem, $x^2 = ${p}^2 + ${q}^2$. Since $x$ is a length, it is positive, so $x = \\sqrt{${p}^2 + ${q}^2}$.`;
    }

    // ----- Figure drawn to scale (same scale on both axes) -----
    // Before: xMin..xMax and yMin..yMax were mapped to a fixed box, so the two
    // legs were drawn with different scales.
    const k = 230 / Math.max(V, Hz);
    const w = Hz * k, h = V * k;
    // Fixed width with the triangle centered, so a tall, narrow triangle is not
    // blown up to a huge height on the page.
    const W = 400, x0 = Math.round((W - w) / 2), yB = 40 + h;
    const Hh = Math.round(yB + 45);
    const r = (n: number) => Math.round(n * 10) / 10;
    // Hypotenuse label: midpoint pushed outward along the normal (up and right).
    const len = Math.hypot(w, h);
    const nx = h / len, ny = -w / len;
    const lx = x0 + w / 2 + 20 * nx, ly = yB - h / 2 + 20 * ny + 6;
    const ital = (s: string) => (s === 'x' ? ' font-style="italic"' : '');
    const figureCode =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${Hh}" style="width:100%;height:auto;display:block;font-family:serif;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${r(x0)},${r(yB)} ${r(x0 + w)},${r(yB)} ${r(x0)},${r(yB - h)}" fill="#3b82f6" fill-opacity="0.12" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<polyline points="${r(x0)},${r(yB - 14)} ${r(x0 + 14)},${r(yB - 14)} ${r(x0 + 14)},${r(yB)}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${r(x0 - 12)}" y="${r(yB - h / 2 + 6)}" text-anchor="end" font-size="18"${ital(vLabel)} fill="currentColor">${vLabel}</text>` +
      `<text x="${r(x0 + w / 2)}" y="${r(yB + 26)}" text-anchor="middle" font-size="18"${ital(hLabel)} fill="currentColor">${hLabel}</text>` +
      `<text x="${r(lx)}" y="${r(ly)}" text-anchor="${nx > 0.3 ? 'start' : 'middle'}" font-size="18"${ital(cLabel)} fill="currentColor">${cLabel}</text>` +
      `</svg></div>`;

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: "For the right triangle shown, which expression represents the value of $x$?",
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
