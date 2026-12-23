import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 867
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [numerator: 16, denominator: 15 (both double-digit, reasonable fractions)]
 * - Difficulty factors: [Radian to degree conversion, fraction simplification]
 * - Distractor patterns: [None - fill in the blank]
 * - Constraints: [Must simplify 180/15 = 12, then multiply]
 * - Question type: [Text→Fill in the blank]
 * - Figure generation: [None]
 */

export const generator_867 = {
  metadata: {
    id: "867",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },
  
  // Fixed (Q1338): the fraction kπ/n was not reduced (draws like 6π/12 or 12π/6), the
  // explanation did not start with "The correct answer is N." and left the answer outside math,
  // and every draw asked the same thing (radians to degrees). Now the fraction is always in
  // lowest terms (π/n when the numerator is 1), and a draw asks either radians to degrees or
  // degrees to radians (find a in aπ radians, entered as a reduced fraction).
  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    // STEP 1: Random angle kπ/n radians with n a divisor of 180, so the degree measure is a
    // whole number, and k/n in lowest terms and not a whole number (between 0.5π and 3π).
    const denominators = [3, 4, 5, 6, 9, 10, 12, 15, 18];
    let n = 0;
    let k = 0;
    do {
      n = getRandomElement(denominators);
      k = getRandomInt(Math.ceil(n * 0.5), 3 * n);
    } while (gcd(k, n) !== 1);
    const degrees = (k * 180) / n; // exact: n divides 180
    const per = 180 / n;
    const radTex = k === 1 ? `\\frac{\\pi}{${n}}` : `\\frac{${k}\\pi}{${n}}`;
    const degTex = `${degrees}`; // at most 540, so no thousands comma is needed

    // STEP 2: Pick the direction of the conversion
    if (getRandomInt(0, 1) === 0) {
      return {
        questionText: `An angle has a measure of $${radTex}$ radians. What is the measure of the angle, in degrees?`,
        figureCode: null,
        options: [],
        correctAnswer: degrees.toString(),
        explanation: `The correct answer is ${degrees}. Since $\\pi$ radians is equal to $180^{\\circ}$, convert from radians to degrees by multiplying by $\\frac{180^{\\circ}}{\\pi}$: $$${radTex} \\times \\frac{180^{\\circ}}{\\pi} = \\frac{${k} \\times 180^{\\circ}}{${n}} = ${k} \\times ${per}^{\\circ} = ${degTex}^{\\circ}$$ So the measure of the angle is $${degTex}$ degrees.`
      };
    }

    return {
      questionText: `An angle has a measure of $${degTex}^{\\circ}$. The measure of the angle is $a\\pi$ radians, where $a$ is a constant. What is the value of $a$?`,
      figureCode: null,
      options: [],
      correctAnswer: `${k}/${n}`,
      explanation: `The correct answer is $\\frac{${k}}{${n}}$. Since $180^{\\circ}$ is equal to $\\pi$ radians, convert from degrees to radians by multiplying by $\\frac{\\pi}{180^{\\circ}}$: $$${degTex}^{\\circ} \\times \\frac{\\pi}{180^{\\circ}} = \\frac{${degTex}}{180}\\pi = ${radTex}$$ So $a\\pi = ${radTex}$, which gives $a = \\frac{${k}}{${n}}$.`
    };
  }
};
