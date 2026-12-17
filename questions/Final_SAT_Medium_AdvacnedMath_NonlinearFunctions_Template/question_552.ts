import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 552
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Exponential function interpretation
 * - Number ranges: [initial: 150-250, growthRate: 0.025-0.045, yearsAfter: 3-7]
 * - Difficulty: Medium - interpreting function notation in context
 * - Distractor patterns: Confusing input/output, linear vs exponential thinking
 */

export const generator_552 = {
  metadata: {
    id: "552",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    let initialValue: number, growthRate: number, yearsAfter: number;
    // Redraw when f(yearsAfter) sits within a cent of a half dollar, so the value to 2
    // decimals shown in the explanation always rounds to the same whole number.
    do {
      initialValue = getRandomInt(150, 250);
      growthRate = (getRandomInt(25, 45) / 1000);
      yearsAfter = getRandomInt(3, 7);
    } while (Math.abs((initialValue * Math.pow(1 + growthRate, yearsAfter)) % 1 - 0.5) < 0.01);
    const startYear = 1957;
    const targetYear = startYear + yearsAfter;
    // Fixed: the factor printed with a trailing zero (1.030); reasons named no values
    // and read "because it ..."; "the input x" sat outside math; the explanation never
    // showed f(yearsAfter) being computed.
    const growthFactor = String(parseFloat((1 + growthRate).toFixed(3)));
    const exactValue = initialValue * Math.pow(1 + growthRate, yearsAfter);
    const finalValue = Math.round(exactValue);

    const questionText = `The function $f(x)=${initialValue}(${growthFactor})^{x}$ models the value, in dollars, of a certain bank account by the end of each year from ${startYear} through 1972, where $x$ is the number of years after ${startYear}. Which of the following is the best interpretation of "$f(${yearsAfter})$ is approximately equal to ${finalValue}" in this context?`;

    const correctAnswer = `The value of the bank account is estimated to be approximately \\$${finalValue} in ${targetYear}.`;

    const optionsData = [
      { text: `The value of the bank account is estimated to be approximately \\$${yearsAfter} greater in ${targetYear} than in ${startYear}.`, isCorrect: false, reason: `this choice treats the input ${yearsAfter} as an increase of \\$${yearsAfter}, but ${yearsAfter} is the number of years after ${startYear}; the increase from ${startYear} to ${targetYear} is about \\$${finalValue - initialValue}, from \\$${initialValue} to \\$${finalValue}` },
      { text: correctAnswer, isCorrect: true, reason: '' },
      { text: `The value, in dollars, of the bank account is estimated to be approximately ${yearsAfter} times greater in ${targetYear} than in ${startYear}.`, isCorrect: false, reason: `this choice treats the input ${yearsAfter} as a multiplier, but the value grows by a factor of only $(${growthFactor})^{${yearsAfter}}\\approx ${(exactValue / initialValue).toFixed(2)}$ from ${startYear} to ${targetYear}` },
      { text: `The value of the bank account is estimated to increase by approximately \\$${finalValue} every ${yearsAfter} years between ${startYear} and 1972.`, isCorrect: false, reason: `this choice reads ${finalValue} as an amount added every ${yearsAfter} years, but ${finalValue} is the total value of the account in ${targetYear}, one point in time` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. In the function, $x$ represents the number of years after ${startYear}, and $f(x)$ gives the value of the account, in dollars, at the end of that year. Indeed, $f(${yearsAfter})=${initialValue}(${growthFactor})^{${yearsAfter}}\\approx ${exactValue.toFixed(2)}$, which is about ${finalValue}. So $f(${yearsAfter}) \\approx ${finalValue}$ means that ${yearsAfter} years after ${startYear}, that is, in ${targetYear}, the value of the bank account is approximately \\$${finalValue}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer,
      explanation
    };
  }
};
