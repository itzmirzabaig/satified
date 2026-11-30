import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1204
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [first day: $52, additional: $26]
 * - Difficulty factors: [Piecewise pricing, proper algebraic simplification]
 * - Constraints: [C(d) = 52 + 26(d-1) = 26d + 26]
 * - Question type: [Word problem → Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1204 = {
  metadata: {
    id: "1204",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the reasons wrote money as a bare $52, which opened math mode and
    // swallowed the text after it; the additional day always cost half of the first
    // day; two wrong choices came from no real slip.
    const firstDayCost = getRandomInt(40, 70);
    const additionalCost = getRandomInt(20, firstDayCost - 12);
    const intercept = firstDayCost - additionalCost;
    const sum = firstDayCost + additionalCost;

    const optionsData = [
      { text: `$C(d)=${additionalCost}d+${intercept}$`, isCorrect: true, reason: '' },
      { text: `$C(d)=${additionalCost}d+${firstDayCost}$`, isCorrect: false, reason: `it charges \\$${additionalCost} for all $d$ days, including the first, on top of the \\$${firstDayCost}, so the first day would cost \\$${sum}` },
      { text: `$C(d)=${sum}d-${additionalCost}$`, isCorrect: false, reason: `it comes from $${firstDayCost}d+${additionalCost}(d-1)$, which charges \\$${firstDayCost} for every day instead of only the first day` },
      { text: `$C(d)=${firstDayCost}d-${intercept}$`, isCorrect: false, reason: `it comes from $${additionalCost}+${firstDayCost}(d-1)$, which switches the two prices, so the first day would cost \\$${additionalCost}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The cost of renting a carpet cleaner is \\$${firstDayCost} for the first day and \\$${additionalCost} for each additional day. Which of the following functions gives the cost $C(d)$, in dollars, of renting the carpet cleaner for $d$ days, where $d$ is a positive integer?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Renting for $d$ days means paying \\$${firstDayCost} for the first day and \\$${additionalCost} for each of the remaining $d-1$ days. Therefore, $C(d)=${firstDayCost}+${additionalCost}(d-1)$. Distributing gives $C(d)=${firstDayCost}+${additionalCost}d-${additionalCost}$, and combining the constants gives $C(d)=${additionalCost}d+${intercept}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
