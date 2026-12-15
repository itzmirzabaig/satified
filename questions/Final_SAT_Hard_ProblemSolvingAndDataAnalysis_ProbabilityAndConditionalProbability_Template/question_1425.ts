import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1425
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: Large numbers (millions), probability as decimal (0.43), rounding to nearest integer
 * - Difficulty factors: Setting up proportion from probability statement, working with large numbers/millions, rounding
 * - Distractor patterns: Not applicable (fill-in-the-blank)
 * - Constraints: Must ensure p rounds to a specific integer, probability should be a clean decimal
 * - Question type: Word problem → Fill-in-the-blank
 * - Figure generation: None
 *
 * Fixed: the stem named Nigeria and its real providers (MTN, Globacom, ...) but drew random
 * subscriber counts and an MTN share each time, which states false real-world figures; the
 * x.5 check compared floats (0.45 * 90 may not be exactly 40.5) and an integer product was
 * printed as 40.00 then "rounded"; the explanation did not start with the answer. Now the
 * setting is an unnamed country and its largest provider, the product is computed in
 * hundredths with integers (no .00 or .50 cases), and the explanation opens with the answer.
 */

export const generator_1425 = {
  metadata: {
    id: "1425",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // probability = probHundredths / 100, so 100p = probHundredths * finalSubscribers exactly.
    let finalSubscribers = 0, probHundredths = 0, pHundredths = 0;
    let guard = 0;
    do {
      finalSubscribers = getRandomInt(85, 115);
      probHundredths = getRandomElement([38, 39, 41, 42, 43, 44, 46, 47]);
      pHundredths = probHundredths * finalSubscribers;
    } while ((pHundredths % 100 === 0 || pHundredths % 100 === 50) && guard++ < 100);

    const probability = probHundredths / 100;
    const pExact = pHundredths / 100;
    const pRounded = Math.round(pExact);

    // Earlier count (less than final), extra information as in the original question
    const initialSubscribers = getRandomInt(finalSubscribers - 20, finalSubscribers - 5);

    const correctAnswer = pRounded.toString();

    return {
      questionText: `On May 10 of a certain year, there were $${initialSubscribers}$ million Internet subscribers in a certain country. By September 30 of the same year, the number of Internet subscribers in that country had increased to $${finalSubscribers}$ million. If an Internet subscriber in the country on September 30 is selected at random, the probability that the person selected was a subscriber of the country's largest Internet provider is $${probability}$. There were $p$ million subscribers of that provider on September 30. To the nearest integer, what is the value of $p$?`,
      figureCode: null,
      options: [],
      correctAnswer: correctAnswer,
      explanation: `The correct answer is ${correctAnswer}. The probability of selecting a subscriber of the largest provider equals the number of that provider's subscribers divided by the total number of subscribers on September 30, so $\\frac{p}{${finalSubscribers}} = ${probability}$. The May 10 count of ${initialSubscribers} million is not needed. Multiplying both sides by ${finalSubscribers} gives $p = (${probability})(${finalSubscribers}) = ${pExact}$, and to the nearest integer, $p \\approx ${correctAnswer}$.`
    };
  }
};
