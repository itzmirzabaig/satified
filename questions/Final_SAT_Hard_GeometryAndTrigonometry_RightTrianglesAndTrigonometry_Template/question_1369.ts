import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1369
 *
 * FIXES:
 * - Replaced broken code with a proper SVG of a right triangle.
 * - Logic: Generate legs such that Hypotenuse = k * sqrt(d).
 *   Legs a, b. a^2 + b^2 = k^2 * d.
 *   Let a = k * x, b = k * y.
 *   Hypotenuse = k * sqrt(x^2 + y^2).
 *   So d = x^2 + y^2.
 *   We choose x, y such that x^2 + y^2 is not a perfect square (so d remains inside sqrt).
 *
 * FIXED (review):
 * - The explanation was a markdown numbered list with bold headings and line
 *   breaks; it is now plain sentences that open with the answer.
 * - The figure was one fixed triangle whatever the legs (6 drawn longer than
 *   half of 21); it is now drawn to the true leg ratio.
 * - The multiplier was always 3; it now varies (2 to 5), with more base pairs,
 *   and numbers of 1,000 or more inside math get a {,} separator.
 */

export const generator_1369 = {
  metadata: {
    id: "1369",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Multiplier m outside the radical, and base legs x, y with x^2 + y^2 = d,
    // where d is not a perfect square and has no square factor (so m is the
    // full coefficient, as in the original question with legs 24 and 21).
    const m = getRandomInt(2, 5);

    const basePairs = [
      [7, 8], // d=113
      [5, 8], // d=89
      [4, 7], // d=65
      [2, 7], // d=53
      [2, 5], // d=29
      [3, 5], // d=34
      [5, 6], // d=61
      [4, 9]  // d=97
    ];

    const pair = getRandomElement(basePairs) as [number, number];
    const [x, y] = Math.random() < 0.5 ? pair : [pair[1], pair[0]];

    const d = x * x + y * y;

    // Actual legs
    const leg1 = m * x; // vertical leg
    const leg2 = m * y; // horizontal leg
    const sumSq = leg1 * leg1 + leg2 * leg2;
    const f = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // Figure drawn to the true leg ratio, fitted in the box.
    const W = 360, H = 260, pad = 40;
    const sc = Math.min((W - 2 * pad) / leg2, (H - 2 * pad) / leg1);
    const cornerX = pad + 10, cornerY = H - pad;
    const topY = cornerY - leg1 * sc;
    const rightX = cornerX + leg2 * sc;
    const rm = 12;

    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">`
      + `<polygon points="${cornerX},${cornerY} ${rightX},${cornerY} ${cornerX},${topY}" fill="none" stroke="currentColor" stroke-width="2"/>`
      + `<polyline points="${cornerX},${cornerY - rm} ${cornerX + rm},${cornerY - rm} ${cornerX + rm},${cornerY}" fill="none" stroke="currentColor" stroke-width="1.5"/>`
      + `<text x="${cornerX - 10}" y="${(cornerY + topY) / 2}" font-size="15" fill="currentColor" text-anchor="end" dominant-baseline="middle">${leg1}</text>`
      + `<text x="${(cornerX + rightX) / 2}" y="${cornerY + 22}" font-size="15" fill="currentColor" text-anchor="middle">${leg2}</text>`
      + `</svg></div>`;

    return {
      questionText: `A right triangle has legs with lengths of ${leg1} centimeters and ${leg2} centimeters. If the length of this triangle's hypotenuse, in centimeters, can be written in the form $${m}\\sqrt{d}$, where $d$ is an integer, what is the value of $d$?`,
      figureCode: svgCode,
      options: [], // Fill in the blank
      correctAnswer: d.toString(),
      explanation: `The correct answer is ${d}. By the Pythagorean theorem, the hypotenuse $c$ satisfies $c^2 = ${leg1}^2 + ${leg2}^2 = ${f(leg1 * leg1)} + ${f(leg2 * leg2)} = ${f(sumSq)}$, so $c = \\sqrt{${f(sumSq)}}$. Each leg is a multiple of ${m}: $${leg1} = ${m} \\cdot ${x}$ and $${leg2} = ${m} \\cdot ${y}$. So $${f(sumSq)} = ${m}^2(${x}^2 + ${y}^2) = ${m * m} \\cdot ${d}$, and $c = \\sqrt{${m * m} \\cdot ${d}} = ${m}\\sqrt{${d}}$. Comparing this with the form $${m}\\sqrt{d}$ gives $d = ${d}$.`
    };
  }
};
