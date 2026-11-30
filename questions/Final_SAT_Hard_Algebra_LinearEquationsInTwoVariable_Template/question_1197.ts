import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1197
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [a in [2,8], b in [4,16], c in [2,12]]
 * - Difficulty factors: [Finding perpendicular slope from standard form]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Perpendicular slope is the negative reciprocal]
 * - Question type: [Text -> Fill in blank]
 * - Figure generation: [None]
 *
 * FIXES:
 *  1. MATH BUG: line p is a*y + b*x = c, so y = -(b/a)x + c/a and the slope of p
 *     is -b/a. The negative reciprocal is +a/b, NOT b/a.
 *  2. FILLIN_FORMAT: correctAnswer is a plain integer or an "a/b" string
 *     (no LaTeX) so the grader accepts what a student types.
 *  3. REVIEW FIX: the explanation did not open with "The correct answer is",
 *     showed unreduced fractions such as 8/2 and 8/4 as coefficients, and did
 *     not show how the negative reciprocal is found. a = b is also redrawn (it
 *     made the slope -1 and the answer 1).
 */

export const generator_1197 = {
  metadata: {
    id: "1197",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
    // n/d in lowest terms as TeX (n, d > 0).
    const fracTex = (n: number, d: number): string => {
      const g = gcd(n, d);
      return d / g === 1 ? `${n / g}` : `\\frac{${n / g}}{${d / g}}`;
    };

    // STEP 1: Generate random values
    const a = getRandomInt(2, 8);
    let b = getRandomInt(4, 16);
    while (b === a) b = getRandomInt(4, 16);
    const c = getRandomInt(2, 12);

    // STEP 2: slope of p is -b/a, so the slope of r is a/b.
    const g = gcd(a, b);
    const num = a / g;
    const den = b / g;
    const correctAnswer = den === 1 ? `${num}` : `${num}/${den}`;
    const answerTex = fracTex(a, b);
    const slopeP = fracTex(b, a);

    return {
      questionText: `Line $p$ is defined by $${a}y + ${b}x = ${c}$. Line $r$ is perpendicular to line $p$ in the $xy$-plane. What is the slope of line $r$? (Enter your answer as a fraction or decimal.)`,
      figureCode: null,
      options: [],
      correctAnswer,
      explanation: `The correct answer is $${answerTex}$. Subtracting $${b}x$ from both sides of the equation of line $p$ gives $${a}y = -${b}x + ${c}$. Dividing both sides by $${a}$ gives $y = -${slopeP}x + ${fracTex(c, a)}$, so the slope of line $p$ is $-${slopeP}$. The slopes of two perpendicular lines that are not vertical or horizontal have a product of $-1$. If $m$ is the slope of line $r$, then $-${slopeP}m = -1$. Dividing both sides by $-${slopeP}$ gives $m = ${answerTex}$. Therefore, the slope of line $r$ is $${answerTex}$.`
    };
  }
};
