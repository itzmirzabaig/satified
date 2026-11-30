import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1208
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [first day: 430 (triple-digit), additional: 215 (triple-digit), max days: 10 (single-digit)]
 * - Difficulty factors: [Piecewise linear cost function, proper simplification]
 * - Constraints: [y = 430 + 215(x-1) for x ≤ 10, simplified to y = 215x + 215]
 * - Question type: [Word problem → Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1208 = {
  metadata: {
    id: "1208",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: one reason read "because it a common distractor", the other reasons only
    // named a rate, one wrong choice came from no real slip, and the additional day
    // always cost half of the first day.
    const firstDayCost = getRandomInt(70, 110) * 5; // 350 to 550
    const additionalCost = getRandomInt(30, Math.floor(firstDayCost * 0.7 / 5)) * 5;
    const maxDays = getRandomInt(8, 15);
    const intercept = firstDayCost - additionalCost;
    const sum = firstDayCost + additionalCost;

    const optionsData = [
      { text: `$y = ${additionalCost}x + ${intercept}$`, isCorrect: true, reason: '' },
      { text: `$y = ${additionalCost}x + ${firstDayCost}$`, isCorrect: false, reason: `it charges \\$${additionalCost} for all $x$ days, including the first, on top of the \\$${firstDayCost}, so the first day would cost \\$${sum}` },
      { text: `$y = ${firstDayCost}x + ${additionalCost}$`, isCorrect: false, reason: `it switches the roles of the two prices, charging \\$${firstDayCost} for every day and adding the \\$${additionalCost} only once` },
      { text: `$y = ${additionalCost}x + ${sum}$`, isCorrect: false, reason: `it comes from a sign error when distributing in $${firstDayCost} + ${additionalCost}(x - 1)$, adding ${additionalCost} to ${firstDayCost} instead of subtracting it` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The cost of renting a large canopy tent for up to ${maxDays} days is \\$${firstDayCost} for the first day and \\$${additionalCost} for each additional day. Which of the following equations gives the cost $y$, in dollars, of renting the tent for $x$ days, where $x$ is a positive integer and $x \\le ${maxDays}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The first day costs \\$${firstDayCost}, and each additional day costs \\$${additionalCost}. Renting the tent for $x$ days includes $x - 1$ additional days, so $y = ${firstDayCost} + ${additionalCost}(x - 1)$. Distributing gives $y = ${firstDayCost} + ${additionalCost}x - ${additionalCost}$, and combining the constants gives $y = ${additionalCost}x + ${intercept}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
