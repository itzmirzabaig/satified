import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 674
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [fraction coefficient: 6/7, constant: 18, result: 54, answer: 294]
 * - Difficulty factors: [Working with fractions, solving for coefficient×variable]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Target den*p requires clearing the fraction after finding p]
 * - Question type: [Fill-in-the-blank]
 *
 * Intent: present a proper-fraction linear equation (num/den) p + c = d and ask
 * for the value of (den) p. Answer-first construction guarantees every displayed
 * number is an integer and the equation holds exactly for every draw.
 */

export const generator_674 = {
  metadata: {
    id: "674",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Proper fraction num/den in lowest terms.
    // Fixed: the fraction was sometimes not reduced, as in 6/8 or 3/9.
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    let num = 2, den = 3;
    do {
      num = getRandomInt(2, 8);
      den = getRandomInt(num + 1, 9);
    } while (gcd(num, den) !== 1);
    const pStep = den;                // p must be a multiple of den so (num/den)p is an integer

    // Fixed: p was kept at 12 or less, so it was nearly always equal to den and the answer
    // was den squared. Now p is another multiple of den and can be negative.
    const k = getRandomElement([-4, -3, -2, 2, 3, 4, 5]);
    const pValue = pStep * k;

    const rhs = (num * pValue) / den; // = d - c, guaranteed integer by construction
    const c = getRandomInt(5, 20);
    const d = c + rhs;                 // integer

    const answer = den * pValue;      // the value of (den) p, integer

    return {
      questionText: `If \\( \\frac{${num}}{${den}} p+${c}=${d} \\), what is the value of \\( ${den}p \\)?`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. Subtracting ${c} from each side of the given equation yields \\( \\frac{${num}}{${den}} p=${rhs} \\). Multiplying each side of this equation by \\( \\frac{${den}}{${num}} \\) yields \\( p=${pValue} \\). Multiplying each side of this equation by ${den} yields \\( ${den}p=${answer} \\).`
    };
  }
};
