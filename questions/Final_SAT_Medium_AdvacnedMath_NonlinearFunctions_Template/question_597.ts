import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 597
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Quadratic function vertex evaluation
 * - Number ranges: Coefficient 5, inner term (1/4 - x)², constant 11/4
 * - Difficulty: Medium - evaluating at vertex x-value
 */

export const generator_597 = {
  metadata: {
    id: "597",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: k ran 3 to 10, so the stem showed unreduced constants like 10/4 or even 8/4;
    // the numerator of the x value was always 1; the explanation did not start with "The
    // correct answer is", had a colon before the math and rendered mostly as math. Now k is
    // odd (k/4 is always reduced and never whole), the numerator varies (kept coprime with
    // the denominator), and the explanation is written in sentences.
    const gcd = (x: number, y: number): number => (y === 0 ? Math.abs(x) : gcd(y, x % y));
    const a = getRandomInt(2, 8);
    const hFractionDen = getRandomInt(2, 7);
    let hFractionNum: number;
    do {
      hFractionNum = getRandomInt(1, hFractionDen - 1);
    } while (gcd(hFractionNum, hFractionDen) !== 1);
    const kNum = getRandomElement([3, 5, 7, 9, 11, 13]); // odd, so kNum/4 is reduced
    const kDen = 4;
    const hTex = `\\frac{${hFractionNum}}{${hFractionDen}}`;
    const kTex = `\\frac{${kNum}}{${kDen}}`;

    const questionText = `The function $f$ is defined by $f(x)=${a}\\left(${hTex}-x\\right)^{2}+${kTex}$. What is the value of $f\\left(${hTex}\\right)$? (If the answer is not a whole number, it may be entered as a fraction or a decimal.)`;

    const correctAnswer = `${kNum}/${kDen}`;
    const decimal = (kNum / kDen).toString(); // k/4 with odd k ends in .25 or .75, exact

    const explanation = `The correct answer is $${kTex}$. To find $f\\left(${hTex}\\right)$, substitute $${hTex}$ for $x$ in the definition of $f$. This gives $f\\left(${hTex}\\right) = ${a}\\left(${hTex} - ${hTex}\\right)^{2} + ${kTex}$. The difference inside the parentheses is $0$, and $${a}$ times $0$ squared is $0$, so $f\\left(${hTex}\\right) = 0 + ${kTex} = ${kTex}$. Either ${correctAnswer} or its exact decimal ${decimal} may be entered.`;

    return {
      questionText,
      figureCode: null,
      options: [], // Fill-in-the-blank
      correctAnswer,
      explanation
    };
  }
};
