import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 884
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [angles: 45-65 degrees]
 * - Difficulty factors: [Triangle sum, solving for variable in angle expression]
 * - Distractor patterns: [A: value of k/2, B: unrelated, D: doubled incorrectly]
 * - Constraints: [Sum = 180, solve for k]
 * - Question type: [No Figure->Multiple Choice Text]
 * - Figure generation: [null]
 *
 * CURRENT VERSION (after the Q1355 fix):
 * - Two given angles a and b (b is sometimes 90) and a third angle (k/n) degrees, n = 2 or 3,
 *   placed at random vertices. k = n(180 - a - b).
 * - Wrong choices: k/n itself, n(180 - a) (left angle b out of the sum), and a + b (stopped
 *   at the sum of the given angles). A redraw loop keeps all four values distinct.
 */

export const generator_884 = {
  metadata: {
    id: "884",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  // Fixed (Q1355): the wrong choice reasons started with "it" and never named their values, the
  // reason "adding instead of subtracting" did not describe how 90 plus the given angle arises
  // (it is the sum of the two given angles), and every draw used the same layout: angle A given,
  // a right angle at B, and angle C equal to k/2. Now the vertex roles, the second given angle
  // (sometimes a right angle) and the divisor of k (2 or 3) vary, the wrong choices are real
  // slips with reasons that name their values, and a redraw loop keeps all four values distinct.
  generate: (): QuestionData => {
    let a = 0, b = 0, n = 2, third = 0, k = 0;
    let dPart = 0, dOmit = 0, dSum = 0;
    do {
      a = getRandomInt(35, 75);
      b = getRandomInt(0, 2) === 0 ? 90 : getRandomInt(30, 95);
      n = getRandomInt(2, 3);
      third = 180 - a - b;            // measure of the third angle, equal to k/n
      k = n * third;                  // the answer
      dPart = third;                  // stopped at k/n, the third angle itself
      dOmit = n * (180 - a);          // left out the second given angle
      dSum = a + b;                   // stopped at the sum of the two given angles
    } while (third < 15 || new Set([k, dPart, dOmit, dSum]).size !== 4);

    // Random vertex roles: first given angle, second given angle, angle written with k.
    const roles = shuffle(['A', 'B', 'C']);
    const [vA, vB, vK] = roles;
    const expr = `\\left(\\frac{k}{${n}}\\right)^{\\circ}`;
    const kOverN = `\\frac{k}{${n}}`;
    // The two given angles in alphabetical vertex order, for the sums in the explanation.
    const g = [{ v: vA, m: a }, { v: vB, m: b }].sort((x, y) => x.v.localeCompare(y.v));

    // List the three angles in alphabetical vertex order in the stem.
    const measure: Record<string, string> = {
      [vA]: `$${a}^{\\circ}$`,
      [vB]: `$${b}^{\\circ}$`,
      [vK]: `$${expr}$`
    };
    const parts = ['A', 'B', 'C'].map(v => `the measure of angle $${v}$ is ${measure[v]}`);
    const stemList = `${parts[0]}, ${parts[1]}, and ${parts[2]}`;

    const optionsData = [
      { text: k.toString(), isCorrect: true, reason: '' },
      { text: dPart.toString(), isCorrect: false, reason: `$${dPart}$ is the value of $${kOverN}$, the measure of angle $${vK}$ in degrees, not the value of $k$` },
      { text: dOmit.toString(), isCorrect: false, reason: `$${dOmit}$ comes from leaving the $${b}^{\\circ}$ angle at $${vB}$ out of the angle sum, which gives $${a}+${kOverN}=180$` },
      { text: dSum.toString(), isCorrect: false, reason: `$${dSum}$ is the sum of the measures of angles $${g[0].v}$ and $${g[1].v}$, not the value of $k$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In triangle $ABC$, ${stemList}. What is the value of $k$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: k.toString(),
      explanation: `Choice ${correctOption.letter} is correct. The measures of the interior angles of a triangle sum to $180^{\\circ}$, so $${g[0].m}+${g[1].m}+${kOverN}=180$, or $${a + b}+${kOverN}=180$. Subtracting $${a + b}$ from each side gives $${kOverN}=${third}$, and multiplying each side by $${n}$ gives $k=${k}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
