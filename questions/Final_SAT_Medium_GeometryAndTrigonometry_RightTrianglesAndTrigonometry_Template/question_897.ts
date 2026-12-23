import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 897
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Equilateral triangle sides even; altitude creates 30-60-90 triangles]
 * - Difficulty factors: [Equilateral triangle properties, altitude bisects base]
 * - Distractor patterns: [divide by 2 again, correct value, 45-45-90 confusion, 30-60-90 confusion]
 * - Constraints: [Must be equilateral, altitude must bisect base]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Equilateral triangle with altitude BD]
 *
 * FIXED:
 * - Rebuilt figure as a plain SVG template literal (was corrupted nested IIFEs
 *   that leaked "${side" into the output and drew no triangle).
 * - Figure now draws the full equilateral triangle with altitude BD, right-angle
 *   mark at D, both equal sides labeled with the live side length, and the base
 *   split at D.
 * - Second review: the stem said "above"; the figure was stretched (different
 *   x and y scales) and drawn in a fixed blue instead of currentColor; two
 *   wrong choices were rounded values of irrational lengths shown as whole
 *   numbers; reasons named no values and used hyphenated "45-45-90" and
 *   "half-base"; and it always asked for AD. Now the figure is a true
 *   equilateral triangle, the question asks for AD, DC or the altitude BD,
 *   and every wrong choice is an exact value from a real slip.
 */

export const generator_897 = {
  metadata: {
    id: "897",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Side length is even so that AD = DC = h is a whole number.
    const h = getRandomInt(8, 20);
    const side = 2 * h; // 16..40
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // Before: always asked for AD. Now it asks for AD, DC or the altitude BD.
    const target = getRandomElement(['AD', 'DC', 'BD'] as const);

    // ----- Figure: equilateral triangle drawn to true proportions -----
    // Before: x and y used different scales, so the triangle was stretched.
    const W = 400, base = 260, tri = base * Math.sqrt(3) / 2;
    const Ax = 70, Ay = 40 + tri;
    const Cx = Ax + base, Cy = Ay;
    const Bx = Ax + base / 2, By = Ay - tri;
    const Dx = Bx, Dy = Ay;
    const H = Math.round(Ay + 40);
    const r = (n: number) => Math.round(n * 10) / 10;
    const rk = 13;
    // Side labels placed outside each slanted side, along its outward normal.
    const off = 22;
    const abX = (Ax + Bx) / 2 - off * Math.sin(Math.PI / 3);
    const abY = (Ay + By) / 2 - off * Math.cos(Math.PI / 3);
    const bcX = (Bx + Cx) / 2 + off * Math.sin(Math.PI / 3);
    const bcY = (By + Cy) / 2 - off * Math.cos(Math.PI / 3);

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:serif;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${r(Ax)},${r(Ay)} ${r(Bx)},${r(By)} ${r(Cx)},${r(Cy)}" fill="#3b82f6" fill-opacity="0.12" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<line x1="${r(Bx)}" y1="${r(By)}" x2="${r(Dx)}" y2="${r(Dy)}" stroke="currentColor" stroke-width="1.6"/>` +
      `<polyline points="${r(Dx - rk)},${r(Dy)} ${r(Dx - rk)},${r(Dy - rk)} ${r(Dx)},${r(Dy - rk)}" fill="none" stroke="currentColor" stroke-width="1.4"/>` +
      `<text x="${r(Ax - 10)}" y="${r(Ay + 20)}" text-anchor="middle" font-size="18" font-style="italic" fill="currentColor">A</text>` +
      `<text x="${r(Cx + 10)}" y="${r(Cy + 20)}" text-anchor="middle" font-size="18" font-style="italic" fill="currentColor">C</text>` +
      `<text x="${r(Bx)}" y="${r(By - 10)}" text-anchor="middle" font-size="18" font-style="italic" fill="currentColor">B</text>` +
      `<text x="${r(Dx)}" y="${r(Dy + 22)}" text-anchor="middle" font-size="18" font-style="italic" fill="currentColor">D</text>` +
      `<text x="${r(abX)}" y="${r(abY + 6)}" text-anchor="middle" font-size="17" fill="currentColor">${side}</text>` +
      `<text x="${r(bcX)}" y="${r(bcY + 6)}" text-anchor="middle" font-size="17" fill="currentColor">${side}</text>` +
      `</svg></div>`;

    // ----- Options -----
    // Before: two wrong choices were Math.round(h*sqrt2) and Math.round(h*sqrt3),
    // whole numbers that are not the lengths their reasons described.
    type Opt = { text: string; isCorrect: boolean; reason: string };
    let optionsData: Opt[];
    let solution: string;
    const sideName = target === 'DC' ? 'BC' : 'AB';
    if (target === 'BD') {
      optionsData = [
        { text: `$${h}\\sqrt{3}$`, isCorrect: true, reason: '' },
        { text: `$${h}$`, isCorrect: false, reason: `$${h}$ is the length of $\\overline{AD}$, the shorter leg of right triangle $ABD$, not the altitude` },
        { text: `$${side}\\sqrt{3}$`, isCorrect: false, reason: `$${side}\\sqrt{3}$ multiplies the side length $AB = ${side}$ by $\\sqrt{3}$ instead of multiplying the shorter leg $AD = ${h}$ by $\\sqrt{3}$` },
        { text: `$${h}\\sqrt{5}$`, isCorrect: false, reason: `$${h}\\sqrt{5}$ comes from adding the squares, $${side}^2 + ${h}^2$, instead of subtracting $AD^2$ from $AB^2$` }
      ];
      solution = `Since triangle $ABC$ is equilateral, the altitude $\\overline{BD}$ bisects the base $\\overline{AC}$, so $AD = \\frac{${side}}{2} = ${h}$. Triangle $ABD$ is a right triangle with hypotenuse $AB = ${side}$, so by the Pythagorean theorem $BD^2 = ${side}^2 - ${h}^2 = ${fmt(side * side)} - ${h * h} = ${fmt(3 * h * h)}$. Therefore $BD = \\sqrt{${fmt(3 * h * h)}} = \\sqrt{${h * h} \\cdot 3} = ${h}\\sqrt{3}$.`;
    } else {
      optionsData = [
        { text: `$${h}$`, isCorrect: true, reason: '' },
        { text: `$${side}$`, isCorrect: false, reason: `$${side}$ is the length of a whole side of the triangle; $\\overline{BD}$ cuts base $\\overline{AC}$ in half` },
        { text: `$${h}\\sqrt{3}$`, isCorrect: false, reason: `$${h}\\sqrt{3}$ is the length of the altitude $\\overline{BD}$, not of $\\overline{${target}}$` },
        { text: `$${h}\\sqrt{2}$`, isCorrect: false, reason: `$${h}\\sqrt{2}$ comes from treating the right triangle with hypotenuse $${sideName} = ${side}$ as an isosceles right triangle, but its acute angles are $30^\\circ$ and $60^\\circ$, not $45^\\circ$` }
      ];
      solution = `Since triangle $ABC$ is equilateral, $AC = ${side}$, and the altitude $\\overline{BD}$ from $B$ bisects the base $\\overline{AC}$. So $AD = DC = \\frac{${side}}{2} = ${h}$, and the length of $\\overline{${target}}$ is $${h}$.`;
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      // Before: "In equilateral triangle ABC above".
      questionText: `In the figure shown, triangle $ABC$ is equilateral and $\\overline{BD}$ is the altitude to base $\\overline{AC}$. What is the length of $\\overline{${target}}$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
