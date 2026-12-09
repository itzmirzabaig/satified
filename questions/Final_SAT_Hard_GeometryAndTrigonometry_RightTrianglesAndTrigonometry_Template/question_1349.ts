import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1349
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [tan(A) = numerator/denominator, numerator in [20,60], denominator in [5,15]]
 * - Difficulty factors: [Similar triangles, complementary angles, reciprocal tangent]
 * - Constraints: [tan(E) = 1/tan(D) = 1/tan(A) since D and E are complementary]
 * - Question type: [Figure -> Fill in the blank]
 * - Figure generation: [Right triangle with labeled vertices]
 *
 * MATH: Triangle ABC ~ triangle DEF with A<->D, C<->F, and C, F right angles.
 *   Similarity preserves angle measures, so tan D = tan A = numerator/denominator.
 *   In right triangle DEF the right angle is at F, so D and E are complementary
 *   (D + E = 90 degrees). Hence tan E = 1/tan D = denominator/numerator.
 *   Since numerator >= 20 > 15 >= denominator for every draw, numerator > denominator
 *   always, so the reduced answer denominator/numerator is a proper fraction < 1
 *   (never an integer) -> valid plain a/b fill-in.
 *
 * FIXED:
 * - `getGCD` was undefined (THROWS on every draw) -> inlined a local `gcd`.
 * - correctAnswer was LaTeX `\frac{..}{..}` (FILLIN_FORMAT: students type the
 *   answer) -> now a plain `a/b` fraction string; question text tells the
 *   student to enter a fraction or decimal.
 * - `\\\\tan` / `\\\\frac` (render as a MathJax line break) -> `\\tan` / `\\frac`.
 * - Rebuilt the broken nested-IIFE figure (which drew only axes and mislabeled
 *   vertices, never the triangle) as a plain proportional SVG right triangle
 *   DEF with a right-angle mark at F and leg labels consistent with tan A.
 */

export const generator_1349 = {
  metadata: {
    id: "1349",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => {
      a = Math.abs(a); b = Math.abs(b);
      while (b) { const t = b; b = a % b; a = t; }
      return a || 1;
    };

    // FIXED (review of site question 876): tan A was always above 1 (so the answer was
    // always below 1) and could be shown unreduced (such as 40/10); the legs could be
    // in a ratio up to 12 to 1, a sliver of a triangle; the figure labeled the legs of
    // DEF with the numbers of tan A, which gave the answer away without using the
    // similarity; the explanation did not start with the answer. Now tan A is a reduced
    // fraction above or below 1 with the legs at most 5 to 1, the figure shows the
    // shape of DEF without lengths, and the explanation starts with the answer.
    let p = 0, q = 0;
    for (let guard = 0; guard < 500; guard++) {
      p = getRandomInt(13, 40);
      q = getRandomInt(5, 13);
      if (gcd(p, q) === 1 && p <= 5 * q) break;
    }
    const tanAbove1 = Math.random() < 0.5;
    const numerator = tanAbove1 ? p : q;     // opposite leg (EF) of angle D
    const denominator = tanAbove1 ? q : p;   // adjacent leg (DF) of angle D

    // tan A = tan D = numerator/denominator (lowest terms). tan E = denominator/numerator.
    const ansNum = denominator;          // numerator of tan E
    const ansDen = numerator;            // denominator of tan E (never 1, since p, q >= 5)

    // ── Figure: proportional right triangle DEF, right angle at F ────────────
    // F bottom-left (right-angle vertex), D bottom-right (DF horizontal =
    // adjacent to D), E above F (EF vertical = opposite D). Legs are scaled so
    // EF : DF = numerator : denominator, matching tan A = numerator/denominator.
    const W = 420, H = 300, P = 46;
    const spanX = W - 2 * P, spanY = H - 2 * P;
    const k = Math.min(spanX / denominator, spanY / numerator);
    const legX = denominator * k; // horizontal leg DF
    const legY = numerator * k;   // vertical leg EF
    const fx = P, fy = H - P;             // F (right-angle vertex)
    const dx = P + legX, dy = fy;         // D
    const ex = P, ey = fy - legY;         // E
    const rm = 16;                        // right-angle square size
    const vbTop = Math.floor(ey - 28);   // crop the empty space above a flat triangle
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 ${vbTop} ${W} ${H - vbTop}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${fx},${fy} ${dx.toFixed(1)},${dy} ${ex},${ey.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="M ${fx + rm} ${fy} L ${fx + rm} ${fy - rm} L ${fx} ${fy - rm}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${fx - 12}" y="${fy + 18}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">F</text>` +
      `<text x="${(dx + 12).toFixed(1)}" y="${dy + 18}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">D</text>` +
      `<text x="${ex - 12}" y="${(ey - 6).toFixed(1)}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">E</text>` +
      `</svg></div>`;

    return {
      questionText: `Triangle $ABC$ is similar to triangle $DEF$, where angle $A$ corresponds to angle $D$ and angle $C$ corresponds to angle $F$. Angles $C$ and $F$ are right angles. If $\\tan (A) = \\frac{${numerator}}{${denominator}}$, what is the value of $\\tan (E)$? (Enter your answer as a fraction or decimal.)`,
      figureCode: figureCode,
      options: [], // Fill in the blank
      correctAnswer: `${ansNum}/${ansDen}`,
      explanation: `The correct answer is $\\frac{${ansNum}}{${ansDen}}$. Because the triangles are similar and angle $A$ corresponds to angle $D$, these angles have the same measure, so $\\tan D = \\tan A = \\frac{${numerator}}{${denominator}}$. In right triangle $DEF$, the right angle is at $F$, so $\\tan D = \\frac{EF}{DF}$ (opposite over adjacent for angle $D$) and $\\tan E = \\frac{DF}{EF}$ (opposite over adjacent for angle $E$). So $\\tan E$ is the reciprocal of $\\tan D$: $\\tan E = \\frac{1}{\\tan D} = \\frac{${ansNum}}{${ansDen}}$.`
    };
  }
};
