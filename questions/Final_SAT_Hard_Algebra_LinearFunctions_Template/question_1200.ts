import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1200
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Functions
 * - Concept: Inverse functions / Solving for a variable.
 * - Equation: h = (9(v - 273.15))/5 + 32
 *
 * REVIEW FIX: the explanation was a stack of display equations without "The
 * correct answer is", and numbers of 1,000 or more had no comma. All decimals
 * are now built from whole hundredths, so every printed value is exact.
 */

export const generator_1200 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const kelvin = getRandomInt(300, 500);

    // Exact value of a whole number of hundredths, with {,} for use in math.
    const dec = (hundredths: number): string =>
      (hundredths / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/,/g, '{,}');

    const h = 180 * kelvin - 45967;       // h = 1.8K - 459.67, in hundredths
    const minus32 = h - 3200;             // h - 32
    const times5 = minus32 * 5;           // 5(h - 32)
    const diff = 100 * kelvin - 27315;    // v - 273.15

    return {
      questionText: `The equation $h = \\frac{9(v - 273.15)}{5} + 32$ gives the corresponding temperature $h$, in degrees Fahrenheit, of any substance that has a temperature of $v$ kelvins, where $v > 0$. If a substance has a temperature of $${dec(h)}$ degrees Fahrenheit, what is the corresponding temperature, in kelvins, of this substance?`,
      figureCode: null,
      options: [],
      correctAnswer: kelvin.toString(),
      explanation: `The correct answer is ${kelvin}. Substituting $${dec(h)}$ for $h$ in the given equation gives $${dec(h)} = \\frac{9(v - 273.15)}{5} + 32$. Subtracting $32$ from both sides gives $${dec(minus32)} = \\frac{9(v - 273.15)}{5}$. Multiplying both sides by $5$ gives $${dec(times5)} = 9(v - 273.15)$. Dividing both sides by $9$ gives $${dec(diff)} = v - 273.15$. Adding $273.15$ to both sides gives $v = ${kelvin}$. Therefore, the temperature of the substance is ${kelvin} kelvins.`
    };
  }
};
