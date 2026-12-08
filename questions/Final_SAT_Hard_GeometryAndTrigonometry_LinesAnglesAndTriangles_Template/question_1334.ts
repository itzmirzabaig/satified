import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1334
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [BC=162, ratio CE=2AE (specific values), answer: 54]
 * - Difficulty factors: [Similar triangles, parallel lines, ratio reasoning]
 * - Distractor patterns: [N/A - fill in the blank]
 * - Constraints: [DE || BC creates similar triangles ADE and ABC]
 * - Question type: [Text→Fill in the blank]
 */

export const generator_1334 = {
  metadata: {
    id: "1334",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate base values.
    // Before: BC was drawn first and DE rounded, and the explanation used \\\\ (four
    // backslashes), so every \triangle and \frac showed as the italic words "triangle"
    // and "frac". Now DE is drawn first so BC = (1 + ratio) * DE is exact by construction,
    // and the explanation starts with the answer.
    const ratio = getRandomInt(2, 4);
    const finalDE = getRandomInt(30, 60);
    const finalBC = finalDE * (1 + ratio);

    return {
      questionText: `In right triangle $ABC$, angle $C$ is the right angle and $BC = ${finalBC}$. Point $D$ on side $AB$ is connected by a line segment with point $E$ on side $AC$ such that line segment $DE$ is parallel to side $BC$ and $CE = ${ratio}AE$. What is the length of line segment $DE$?`,
      figureCode: null,
      options: [],
      correctAnswer: finalDE.toString(),
      explanation: `The correct answer is ${finalDE}. It's given that $DE$ is parallel to $BC$, so angle $ADE$ and angle $ABC$ are corresponding angles and are congruent. Triangles $ADE$ and $ABC$ also share angle $A$, so by angle angle similarity, $\\triangle ADE \\sim \\triangle ABC$. Since $CE = ${ratio}AE$ and $AC = AE + CE$, it follows that $AC = AE + ${ratio}AE = ${1 + ratio}AE$. Therefore $\\frac{AE}{AC} = \\frac{1}{${1 + ratio}}$. Corresponding sides of similar triangles are proportional, so $\\frac{DE}{BC} = \\frac{AE}{AC} = \\frac{1}{${1 + ratio}}$. Substituting $BC = ${finalBC}$ gives $\\frac{DE}{${finalBC}} = \\frac{1}{${1 + ratio}}$, so $DE = \\frac{${finalBC}}{${1 + ratio}} = ${finalDE}$.`
    };
  }
};
