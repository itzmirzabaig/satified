import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 590
 *
 * ORIGINAL ANALYSIS:
 * - Type: Exponential function value interpretation (f(k) ~ v in context)
 * - Number ranges: initial 40-100, growth 1.02-1.05, years 5-10 (within the
 *   declared domain 0 <= x <= 10), value = round(initial * growth^years)
 * - Difficulty: Medium - interpreting a function value in context
 */

export const generator_590 = {
  metadata: {
    id: "590",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    let initial: number, growthFactor: number, time: number, finalValue: number;
    // Redraw when the increase equals the number of years, so two wrong choices never show the same dollar amount.
    do {
      initial = getRandomInt(4, 10) * 10;
      growthFactor = 1 + getRandomInt(2, 5) / 100;
      time = getRandomInt(5, 10); // stays inside the declared domain 0 <= x <= 10
      finalValue = Math.round(initial * Math.pow(growthFactor, time));
    } while (finalValue - initial === time);

    const questionText = `A collector purchased a certain rare coin on January 1. The function $f(x)=${initial}(${growthFactor.toFixed(2)})^{x}$, where $\\,0 \\leq x \\leq 10$, gives the predicted value, in dollars, of the rare coin $x$ years after the collector purchased it. What is the best interpretation of the statement "$f(${time})$ is approximately equal to ${finalValue}" in this context?`;

    const correctText = `${time} years after the collector purchased the rare coin, its predicted value is approximately \\$${finalValue}.`;

    // Before: one wrong choice said the value is 1.04 times the value a year earlier, which is
    // actually TRUE for this function, and the reasons named no values. Now that choice is the
    // real slip of swapping the input and the output, and each reason names its values.
    const gf = growthFactor.toFixed(2);
    const increase = finalValue - initial;
    const optionsData = [
      { text: `When the rare coin's predicted value is approximately \\$${finalValue}, it is greater than the predicted value, in dollars, on January 1 of the previous year.`, isCorrect: false, reason: `it only compares the value of about \\$${finalValue} with the value one year earlier and never says when that value occurs, but $f(${time}) \\approx ${finalValue}$ says the value is about \\$${finalValue} when $x = ${time}$` },
      { text: `${finalValue} years after the collector purchased the rare coin, its predicted value is approximately \\$${time}.`, isCorrect: false, reason: `it swaps the input and the output, but ${time} is the number of years $x$ and ${finalValue} is the predicted value $f(${time})$ in dollars` },
      { text: `From the day the collector purchased the rare coin to ${time} years after the collector purchased the coin, its predicted value increased by a total of approximately \\$${increase}.`, isCorrect: false, reason: `\\$${increase} is $${finalValue} - ${initial}$, the increase from the purchase value of \\$${initial}, but $f(${time})$ is the predicted value itself, not the change in value` },
      { text: correctText, isCorrect: true, reason: "" }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const correctAnswer = correctText;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The function $f(x)=${initial}(${gf})^{x}$ gives the predicted value, in dollars, $x$ years after purchase. In $f(${time})$, the input is $x = ${time}$ years, and the output is $f(${time}) = ${initial}(${gf})^{${time}} \\approx ${(initial * Math.pow(growthFactor, time)).toFixed(2)}$, which is approximately $${finalValue}$ dollars. Therefore, the statement means that ${time} years after the collector purchased the rare coin, its predicted value is approximately \\$${finalValue}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};
