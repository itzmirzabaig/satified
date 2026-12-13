import { getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1366
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [scale factor: 2.9, tan(A) = 21/20]
 * - Difficulty factors: [Similar triangles, tangent to sine conversion, Pythagorean triple]
 * - Constraints: [tan(A) = 21/20 implies 21-20-29 triangle]
 * - Question type: [Figure→Fill in the blank]
 * - Figure generation: [Right triangle with labeled sides]
 *
 * FIXED:
 * - Removed call to undefined getGCD (caused THROWS on every draw); replaced
 *   with a local gcd() helper.
 * - correctAnswer is now a plain "a/b" fraction string (was LaTeX \frac{...},
 *   which fails the fill-in format rule and cannot be typed by a student).
 * - Question text now instructs the student to enter a fraction or decimal.
 * - Reduced quadruple backslashes to single-escaped \\ so MathJax renders
 *   \tan, \frac, \sin, \sqrt correctly (was rendering as a \\ line break).
 * - Rebuilt the broken axis-only figure as a plain SVG right triangle DEF whose
 *   drawn side lengths match the triple every draw (opposite = EF, adjacent =
 *   DF, hypotenuse = DE), with a right-angle marker at F.
 */

export const generator_1366 = {
  metadata: {
    id: "1366",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Original: tan(A) = 21/20, so triangle is 20-21-29; sin(A) = 21/29.
    // Since triangle ABC ~ DEF with A corresponding to D, sin(D) = sin(A).
    // Right angle is at C (and F), so the hypotenuse is opposite that vertex.
    // For angle A/D: opposite leg = BC/EF, adjacent leg = AC/DF, hyp = AB/DE.
    //   tan(A) = opposite/adjacent,  sin(D) = sin(A) = opposite/hypotenuse.

    // Primitive Pythagorean triples [opposite, adjacent, hypotenuse].
    const triples = [
      [20, 21, 29],
      [12, 35, 37],
      [11, 60, 61],
      [13, 84, 85]
    ];

    // Before: the opposite leg was always the shorter leg, the figure labeled DEF
    // with the triple's numbers (the hypotenuse label gave the answer away, and
    // DEF's lengths are not given), and the explanation called the ratio numbers
    // the side lengths. Now either leg can be opposite D, the figure is shape only,
    // and the explanation works with lengths in that ratio.
    const triple = getRandomElement(triples) as [number, number, number];
    const swap = Math.random() < 0.5;
    const opposite = swap ? triple[1] : triple[0];
    const adjacent = swap ? triple[0] : triple[1];
    const hypotenuse = triple[2];
    const m = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // Reduce sin(D) = opposite/hypotenuse. (These triples are primitive, so the
    // fraction is already in lowest terms, but reduce defensively.)
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const g = gcd(opposite, hypotenuse);
    const reducedNum = opposite / g;
    const reducedDen = hypotenuse / g;

    // ── Figure: right triangle DEF, right angle at F ──────────────────────────
    // D = bottom-left, F = bottom-right (right angle), E = top-right.
    //   DF = adjacent (horizontal leg), EF = opposite (vertical leg),
    //   DE = hypotenuse.  tan(D) = EF/DF = opposite/adjacent as required.
    const W = 450, H = 300, pad = 55;
    const usableW = W - 2 * pad;
    const usableH = H - 2 * pad;
    // Scale so the triangle fills the drawing area while keeping proportions.
    const scale = Math.min(usableW / adjacent, usableH / opposite);
    const Dx = pad;
    const Dy = H - pad;
    const Fx = pad + adjacent * scale;
    const Fy = H - pad;
    const Ex = pad + adjacent * scale;
    const Ey = H - pad - opposite * scale;
    const ra = 14; // right-angle marker size (px)

    const figureCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${Dx},${Dy} ${Fx},${Fy} ${Ex},${Ey}" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      // right-angle marker at F
      `<path d="M ${Fx - ra} ${Fy} L ${Fx - ra} ${Fy - ra} L ${Fx} ${Fy - ra}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      // vertex labels
      `<text x="${Dx - 14}" y="${Dy + 5}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">D</text>` +
      `<text x="${Fx + 14}" y="${Fy + 5}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">F</text>` +
      `<text x="${Ex + 14}" y="${Ey + 5}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">E</text>` +
      `</svg></div>`;

    return {
      questionText: `Triangle $ABC$ is similar to triangle $DEF$, where $A$ corresponds to $D$ and $C$ corresponds to $F$. Angles $C$ and $F$ are right angles. If $\\tan(A) = \\frac{${opposite}}{${adjacent}}$, what is the value of $\\sin(D)$? (Enter your answer as a fraction or decimal.)`,
      figureCode,
      options: [], // Fill in the blank
      correctAnswer: `${reducedNum}/${reducedDen}`,
      explanation: `The correct answer is ${reducedNum}/${reducedDen}. Since triangle $ABC$ is similar to triangle $DEF$ and $A$ corresponds to $D$, angles $A$ and $D$ have the same measure, so $\\tan(D) = \\tan(A) = \\frac{${opposite}}{${adjacent}}$. In right triangle $DEF$ with the right angle at $F$, $\\tan(D) = \\frac{EF}{DF}$, so the legs can be written as $EF = ${opposite}k$ and $DF = ${adjacent}k$ for some positive number $k$. By the Pythagorean theorem, $DE = \\sqrt{(${opposite}k)^2 + (${adjacent}k)^2} = \\sqrt{${m(opposite * opposite + adjacent * adjacent)}k^2} = ${hypotenuse}k$. Therefore $\\sin(D) = \\frac{EF}{DE} = \\frac{${opposite}k}{${hypotenuse}k} = \\frac{${reducedNum}}{${reducedDen}}$.`
    };
  }
};
