import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1393
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Set A: 61-90 objects, mean 20-35; Set B: 40-60 objects, mean 55-75]
 * - Difficulty factors: [Weighted average of combined data sets with different sizes]
 * - Distractor patterns: [Simple average of the two means, or wrong weighting]
 * - Constraints: [Combined mean = (sumA + sumB) / (countA + countB), a whole number]
 * - Question type: [Text -> Fill in the blank]
 *
 * Review fix: the combined mean was usually not a whole number (4,428/120 = 36.9), but the answer
 * was the rounded value with no rounding asked for in the stem, and the explanation showed the
 * rounded quotient, times signs and large numbers outside math and without commas. Now the counts
 * and means are redrawn until the combined mean is an exact whole number, and the work is in math.
 */

const fmtMath = (n: number): string => n.toLocaleString('en-US').replace(/,/g, '{,}');

export const generator_1393 = {
  metadata: {
    id: "1393",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Fallback: 75 x 25 + 50 x 65 = 5,125 and 5,125 / 125 = 41.
    let countA = 75;
    let meanA = 25;
    let countB = 50;
    let meanB = 65;

    for (let attempts = 0; attempts < 20000; attempts++) {
      const cA = getRandomInt(60, 90);
      const mA = getRandomInt(20, 35);
      const cB = getRandomInt(40, 60);
      const mB = getRandomInt(55, 75);
      // Set A is the larger set, so the explanation's weighting remark holds.
      if (cA <= cB) continue;
      if ((cA * mA + cB * mB) % (cA + cB) !== 0) continue;
      countA = cA; meanA = mA; countB = cB; meanB = mB;
      break;
    }

    const sumA = countA * meanA;
    const sumB = countB * meanB;
    const countC = countA + countB;
    const sumC = sumA + sumB;
    const combinedMean = sumC / countC;

    return {
      questionText: `Data set A consists of the heights of ${countA} objects and has a mean of ${meanA} meters. Data set B consists of the heights of ${countB} objects and has a mean of ${meanB} meters. Data set C consists of the heights of the ${countC} objects from data sets A and B. What is the mean, in meters, of data set C?`,
      figureCode: null,
      options: [],
      correctAnswer: combinedMean.toString(),
      explanation: `The correct answer is ${combinedMean}. The mean of a data set is the sum of the values divided by the number of values, so the sum of the values equals the mean multiplied by the number of values. The sum of the heights in data set A is $${countA} \\times ${meanA} = ${fmtMath(sumA)}$ meters. The sum of the heights in data set B is $${countB} \\times ${meanB} = ${fmtMath(sumB)}$ meters. Data set C contains all ${countC} objects, so the sum of its heights is $${fmtMath(sumA)} + ${fmtMath(sumB)} = ${fmtMath(sumC)}$ meters, and its mean is $\\frac{${fmtMath(sumC)}}{${countC}} = ${combinedMean}$ meters. Averaging the two means, $\\frac{${meanA} + ${meanB}}{2}$, would be wrong here, because data set A has more objects than data set B, so the combined mean is closer to ${meanA} than to ${meanB}.`
    };
  }
};
