import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1472
 * 
 * ANALYSIS:
 * - Context: Exponential Decay.
 * - Equation: f(x) = Initial * (1 - rate)^x.
 * - Given: Initial value, rate %.
 * - Find: Correct equation.
 *
 * FIXED (options displayed as plain text, no LaTeX — same as Q1470/Q1455):
 * the four option strings had no $...$ delimiters, so the renderer showed
 * raw "f(x) = 3000(0.98)^x" with a caret. All four are now wrapped in $...$  * with an explicit ^{x} superscript. correctAnswer references
 * correctOption.text, so it stays in sync automatically. Nothing else in
 * the file changed.
 */
export const generator_1472 = {
  metadata: {
    id: "1472",
    assessment: "AdvancedMath",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the explanation was a markdown list ("1. **Identify Model
    // Type:**", "- Initial amount") with no reasons for the wrong choices;
    // populations of 1,000+ had no comma; factors kept a trailing zero (0.90,
    // 1.10); the choice $f(x) = N(1 - px)$ was not a real slip. Now the
    // linear choice is "subtract p% of the starting population each year",
    // every wrong choice has a reason with its values, and numbers are
    // formatted with commas and without trailing zeros.

    // 1. Math Setup
    const initial = getRandomInt(10, 50) * 100; // e.g. 3,000 (so p% of it is a whole number)
    const percent = getRandomInt(2, 15); // e.g. 2%

    const factor = String((100 - percent) / 100); // e.g. 0.98
    const growthFactor = String((100 + percent) / 100); // e.g. 1.02
    const rateBase = String(percent / 100); // e.g. 0.02
    const yearlyDrop = (initial * percent) / 100; // whole number
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const initM = fmt(initial);

    // 2. Options
    const optionsData = [
      { text: `$f(x) = ${initM}(${factor})^{x}$`, isCorrect: true, reason: '' },
      {
        text: `$f(x) = ${initM}(${growthFactor})^{x}$`,
        isCorrect: false,
        reason: `the factor ${growthFactor} is $1 + ${rateBase}$, which models an increase of ${percent}% each year, not a decrease`
      },
      {
        text: `$f(x) = ${initM}(${rateBase})^{x}$`,
        isCorrect: false,
        reason: `the factor ${rateBase} is the ${percent}% that is lost each year, so this model keeps only ${percent}% of the population each year instead of ${100 - percent}%`
      },
      {
        text: `$f(x) = ${initM} - ${fmt(yearlyDrop)}x$`,
        isCorrect: false,
        reason: `subtracting ${yearlyDrop.toLocaleString('en-US')}, which is ${percent}% of ${initial.toLocaleString('en-US')}, every year is a linear decrease; a decrease of ${percent}% each year is ${percent}% of the current population, which gets smaller each year`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A population of ${initial.toLocaleString('en-US')} organisms decreases by ${percent}% each year. Which function $f$ models the population of the organisms $x$ years after the population starts decreasing?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. A population that decreases by the same percent each year is modeled by an exponential function $f(x) = a(b)^{x}$, where $a$ is the starting population and $b$ is the factor kept each year. Here $a = ${initM}$, and each year ${100 - percent}% of the population remains, so $b = 1 - ${rateBase} = ${factor}$. Therefore $f(x) = ${initM}(${factor})^{x}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
