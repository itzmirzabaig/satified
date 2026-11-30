import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1211
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [first 25: $21, additional: $14, n >= 25]
 * - Difficulty factors: [Piecewise pricing, function simplification]
 * - Constraints: [f(n) = 21*25 + 14(n-25) = 14n + 175]
 * - Question type: [Word problem → Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1211 = {
  metadata: {
    id: "1211",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: one reason only said the choice "doesn't follow the structure", and
    // numbers of 1,000 or more had no comma.
    // additionalRate < firstRate keeps the intercept positive; the intercept must not
    // equal firstRate, or the last wrong choice would be the correct function.
    let threshold = 0, firstRate = 0, additionalRate = 0, intercept = 0;
    do {
      threshold = getRandomInt(15, 35);
      firstRate = getRandomInt(16, 30);
      additionalRate = getRandomInt(10, firstRate - 2);
      intercept = (firstRate - additionalRate) * threshold;
    } while (intercept === firstRate);

    const baseCost = firstRate * threshold;
    const coveredCost = additionalRate * threshold;
    const tex = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    const optionsData = [
      { text: `$f(n) = ${additionalRate}n + ${tex(intercept)}$`, isCorrect: true, reason: '' },
      { text: `$f(n) = ${additionalRate}n + ${tex(baseCost)}$`, isCorrect: false, reason: `it charges \\$${additionalRate} for all $n$ people, including the first ${threshold} people, whose total of \\$${baseCost.toLocaleString('en-US')} is already included` },
      { text: `$f(n) = ${firstRate + additionalRate}n - ${tex(coveredCost)}$`, isCorrect: false, reason: `it comes from $${firstRate}n + ${additionalRate}(n - ${threshold})$, which charges \\$${firstRate} for all $n$ people instead of only the first ${threshold} people` },
      { text: `$f(n) = ${additionalRate}n + ${firstRate}$`, isCorrect: false, reason: `it charges the \\$${firstRate} only once instead of once for each of the first ${threshold} people, and it charges \\$${additionalRate} for all $n$ people` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `For groups of ${threshold} or more people, a museum charges \\$${firstRate} per person for the first ${threshold} people and \\$${additionalRate} for each additional person. Which function $f$ gives the total charge, in dollars, for a tour group with $n$ people, where $n \\ge ${threshold}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The charge for the first ${threshold} people, in dollars, is $${threshold}(${firstRate}) = ${tex(baseCost)}$. The other $n - ${threshold}$ people are charged \\$${additionalRate} each, for a charge of $${additionalRate}(n - ${threshold})$ dollars. Therefore, $f(n) = ${tex(baseCost)} + ${additionalRate}(n - ${threshold})$. Distributing gives $f(n) = ${tex(baseCost)} + ${additionalRate}n - ${tex(coveredCost)}$, and combining the constants gives $f(n) = ${additionalRate}n + ${tex(intercept)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
