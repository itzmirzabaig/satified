import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 750
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(x) = 2x + 3, parallel line has same slope 2]
 * - Difficulty factors: [Understanding parallel lines have equal slopes]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [None - straightforward concept]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_750 = {
  metadata: {
    id: "750",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: the explanation did not start with "The correct answer is N.", left the final slope
  // outside math and used the hyphenated phrase "slope-intercept form", the stem read awkwardly
  // ("For the given function ..."), and every draw had a positive whole number slope written as
  // mx + b with the names f and j. Now the slope can be negative or a fraction, the function can
  // be written with the constant first, the names vary, and the explanation shows each step.
  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const fn = getRandomElement(['f', 'g', 'h']);
    const line = getRandomElement(['j', 'k', 'p', 'q']);

    // STEP 1: Generate random values. The slope is a whole number or a reduced fraction.
    const sign = getRandomElement([1, -1]);
    let num = 1, den = 1;
    if (getRandomElement([true, false])) {
      num = getRandomInt(1, 9);
    } else {
      do {
        den = getRandomInt(2, 5);
        num = getRandomInt(1, 7);
      } while (gcd(num, den) !== 1);
    }
    const b = getRandomInt(1, 12) * getRandomElement([1, -1]);
    const constantFirst = getRandomElement([true, false]);

    // TeX for the slope's size times x (never "1x"), and the slope itself.
    const absTerm = den === 1 ? (num === 1 ? 'x' : `${num}x`) : `\\frac{${num}}{${den}}x`;
    const slopeTex = `${sign < 0 ? '-' : ''}${den === 1 ? num : `\\frac{${num}}{${den}}`}`;
    const slopeAnswer = `${sign < 0 ? '-' : ''}${den === 1 ? num : `${num}/${den}`}`;

    // STEP 2: Write the function, either as mx + b or with the constant first.
    const standard = `${sign < 0 ? '-' : ''}${absTerm} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
    const rule = constantFirst ? `${b} ${sign < 0 ? '-' : '+'} ${absTerm}` : standard;
    const rewrite = constantFirst
      ? `Rewriting $${fn}(x) = ${rule}$ with the $x$ term first gives $${fn}(x) = ${standard}$. `
      : '';

    // STEP 3: Return question data
    return {
      questionText: `The function $${fn}$ is defined by $${fn}(x) = ${rule}$. In the $xy$-plane, line $${line}$ is parallel to the graph of $y = ${fn}(x)$. What is the slope of line $${line}$?`,
      figureCode: null,
      options: [],
      correctAnswer: slopeAnswer,
      explanation: `The correct answer is $${slopeTex}$. ${rewrite}The graph of $y = mx + b$ is a line with slope $m$, so the graph of $y = ${fn}(x)$ has slope $${slopeTex}$. Parallel lines have equal slopes, so the slope of line $${line}$ is also $${slopeTex}$.`
    };
  }
};
