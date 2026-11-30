import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1205
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Functions
 * - Concept: Linear transformation / Rate of change.
 * - Function: F(x) = (9/5)(x - 273.15) + 32.
 * - Logic: The slope is 9/5. A change in x results in a change in F of (9/5) * delta_x.
 */

export const generator_1205 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: increases in hundredths (like 2.11) gave answers with three decimals
    // that were rounded but shown as exact, one wrong choice was a rounded 5/9
    // multiple, and no wrong choice had a reason. The increase is now in whole tenths,
    // so every value below is exact in hundredths.
    const tenths = getRandomInt(11, 99);
    const hundredths = (n: number) => (n / 100).toFixed(2);
    const kelvin = hundredths(tenths * 10);
    const fahrenheit = hundredths(tenths * 18);
    const plus32 = hundredths(tenths * 18 + 3200);
    const kelvinPlus32 = hundredths(tenths * 10 + 3200);

    const optionsData = [
      { text: `$${fahrenheit}$`, isCorrect: true, reason: '' },
      { text: `$${plus32}$`, isCorrect: false, reason: `${plus32} is the result of adding 32 to the increase of ${fahrenheit}, but the constant 32 is part of every temperature in degrees Fahrenheit and does not affect the difference between two temperatures` },
      { text: `$${kelvin}$`, isCorrect: false, reason: `${kelvin} is the increase in kelvins, which was not multiplied by $\\frac{9}{5}$` },
      { text: `$${kelvinPlus32}$`, isCorrect: false, reason: `${kelvinPlus32} is the result of adding 32 to the increase in kelvins instead of multiplying that increase by $\\frac{9}{5}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The function $F(x) = \\frac{9}{5}(x - 273.15) + 32$ gives the temperature, in degrees Fahrenheit, that corresponds to a temperature of $x$ kelvins. If a temperature increased by ${kelvin} kelvins, by how much did the temperature increase, in degrees Fahrenheit?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The function $F$ is linear, and the coefficient of $x$ is $\\frac{9}{5}$, so each increase of 1 kelvin corresponds to an increase of $\\frac{9}{5}$ degrees Fahrenheit. The constants 273.15 and 32 are the same for both temperatures, so they cancel when one temperature is subtracted from the other. An increase of ${kelvin} kelvins therefore corresponds to an increase of $\\frac{9}{5}(${kelvin}) = 1.8(${kelvin}) = ${fahrenheit}$ degrees Fahrenheit. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
