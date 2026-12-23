import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 956
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [first color 10-20, second color 30-45]
 * - Difficulty factors: [Simple probability, simplify a fraction, fill-in-blank]
 * - Constraints: [Answer is asked/(total), fully reduced]
 * - Question type: [Word Problem->Fill in the Blank]
 *
 * FIX NOTES: before, every draw had red and blue pens and always asked for red, and the
 * sum in the explanation was outside math. Now the two colors vary, the asked color is
 * either one, and the sum is typeset.
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export const generator_956 = {
  metadata: {
    id: "956",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate counts and colors
    const colorPairs: [string, string][] = [
      ['red', 'blue'], ['black', 'blue'], ['green', 'red'], ['purple', 'black'], ['red', 'black']
    ];
    const [c1, c2] = getRandomElement(colorPairs);
    const n1 = getRandomInt(10, 20);
    const n2 = getRandomInt(30, 45);
    const total = n1 + n2;

    // Ask about either color (the numerator is at most 45 and the total at most 65,
    // so the typed fraction is never longer than 5 characters).
    const askFirst = getRandomInt(0, 1) === 0;
    const askedColor = askFirst ? c1 : c2;
    const asked = askFirst ? n1 : n2;

    // STEP 2: Reduce asked/total to lowest terms
    const g = gcd(asked, total);
    const num = asked / g;
    const den = total / g;
    const correctAnswer = `${num}/${den}`;

    const reductionText = g > 1
      ? `, which reduces to $\\frac{${num}}{${den}}$`
      : `, which is already in lowest terms`;

    return {
      questionText: `A box contains ${n1} ${c1} pens and ${n2} ${c2} pens. If one of these pens is selected at random, what is the probability of selecting a ${askedColor} pen? (Express your answer as a fraction or decimal, not as a percent.)`,
      figureCode: null,
      options: [],
      correctAnswer: correctAnswer,
      explanation: `The correct answer is $\\frac{${num}}{${den}}$. The total number of pens is $${n1} + ${n2} = ${total}$. Since ${asked} of them are ${askedColor}, the probability of selecting a ${askedColor} pen is $\\frac{${asked}}{${total}}$${reductionText}.`
    };
  }
};
