import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1385
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Set A: 60-90 buildings, mean 25-40; Set B: 40-60 buildings, mean 25-35 higher]
 * - Difficulty factors: [Weighted average calculation]
 * - Distractor patterns: [Simple average of the two means, or wrong weighting]
 * - Constraints: [Combined mean must be a whole number]
 * - Question type: [Text -> Fill in the blank]
 *
 * Review fix: the combined mean was usually not a whole number (6,098/118 = 51.68...), but the
 * answer was the rounded value with no rounding asked for in the stem, and the explanation showed
 * "51.68" as if exact, with times signs and large numbers outside math and without commas. Now
 * the counts and means are redrawn until the combined mean is an exact whole number, and the
 * work is written in math with {,} separators.
 */

const fmtMath = (n: number): string => n.toLocaleString('en-US').replace(/,/g, '{,}');

export const generator_1385 = {
  metadata: {
    id: "1385",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    let countA = 75;
    let meanA = 32;
    let countB = 50;
    let meanB = 62;
    let found = false;

    for (let attempts = 0; attempts < 20000 && !found; attempts++) {
      const cA = getRandomInt(60, 90);
      const mA = getRandomInt(25, 40);
      const cB = getRandomInt(40, 60);
      const mB = mA + getRandomInt(25, 35);
      // Set A must be the larger set, so the explanation's weighting remark holds.
      if (cA <= cB) continue;
      const total = cA * mA + cB * mB;
      // Keep only draws whose combined mean is an exact whole number.
      if (total % (cA + cB) !== 0) continue;
      countA = cA; meanA = mA; countB = cB; meanB = mB;
      found = true;
    }
    // Fallback (75 x 32 + 50 x 62 = 5,500 and 5,500 / 125 = 44) is used only if no draw works.

    const sumA = countA * meanA;
    const sumB = countB * meanB;
    const countC = countA + countB;
    const sumC = sumA + sumB;
    const combinedMean = sumC / countC;

    return {
      questionText: `Data set A consists of the heights of ${countA} buildings and has a mean of ${meanA} meters. Data set B consists of the heights of ${countB} buildings and has a mean of ${meanB} meters. Data set C consists of the heights of the ${countC} buildings from data sets A and B. What is the mean, in meters, of data set C?`,
      figureCode: null,
      options: [],
      correctAnswer: combinedMean.toString(),
      explanation: `The correct answer is ${combinedMean}. The mean of a data set is the sum of the values divided by the number of values, so the sum of the values equals the mean multiplied by the number of values. The sum of the heights in data set A is $${countA} \\times ${meanA} = ${fmtMath(sumA)}$ meters. The sum of the heights in data set B is $${countB} \\times ${meanB} = ${fmtMath(sumB)}$ meters. Data set C contains all ${countC} buildings, so the sum of its heights is $${fmtMath(sumA)} + ${fmtMath(sumB)} = ${fmtMath(sumC)}$ meters, and its mean is $\\frac{${fmtMath(sumC)}}{${countC}} = ${combinedMean}$ meters. Averaging the two means, $\\frac{${meanA} + ${meanB}}{2}$, would be wrong here, because data set A has more buildings than data set B, so the combined mean is closer to ${meanA} than to ${meanB}.`
    };
  }
};
