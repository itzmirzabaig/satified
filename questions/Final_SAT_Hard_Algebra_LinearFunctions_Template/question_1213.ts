import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1213
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [unstretched length: 30 (double-digit), rate: 2 (single-digit)]
 * - Difficulty factors: [Interpreting slope in real-world context]
 * - Constraints: [l = 30 + 2w, interpret 2 as stretch per unit weight]
 * - Question type: [Word problem → Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1213 = {
  metadata: {
    id: "1213",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: "one-newton increase" phrasing, a reason that read "because it 30
    // represents", and a draw (25 and 5) where the weight choice was also true, since a
    // weight of 5 newtons stretches the spring by 25 centimeters. It also always asked
    // about the same number; it can now ask about either one.
    let unstretchedLength = 0, stretchRate = 0;
    do {
      unstretchedLength = getRandomInt(20, 40);
      stretchRate = getRandomInt(2, 5);
    } while (unstretchedLength === stretchRate * stretchRate);

    const askRate = getRandomInt(0, 1) === 1;
    const asked = askRate ? stretchRate : unstretchedLength;

    const optionsData = [
      {
        text: `The length, in centimeters, of the spring with no weight attached`,
        isCorrect: !askRate,
        reason: askRate ? `the length of the spring with no weight attached is the value of $\\ell$ when $w = 0$, which is ${unstretchedLength} centimeters, not ${stretchRate}` : ''
      },
      {
        text: `The weight, in newtons, of an object that will stretch the spring by ${unstretchedLength} centimeters`,
        isCorrect: false,
        reason: `an object stretches the spring by ${unstretchedLength} centimeters when $${stretchRate}w = ${unstretchedLength}$, which gives a weight of $\\frac{${unstretchedLength}}{${stretchRate}}$ newtons, not ${asked}`
      },
      {
        text: `The increase in the weight, in newtons, of the object for each increase of 1 centimeter in the length of the spring`,
        isCorrect: false,
        reason: `this reverses the relationship, since each increase of 1 centimeter in length corresponds to an increase of $\\frac{1}{${stretchRate}}$ newton in weight, not ${asked}`
      },
      {
        text: `The increase in the length, in centimeters, of the spring for each increase of 1 newton in the weight of the object`,
        isCorrect: askRate,
        reason: askRate ? '' : `the increase in length for each increase of 1 newton in weight is the coefficient of $w$, which is ${stretchRate} centimeters, not ${unstretchedLength}`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const solution = askRate
      ? `In the formula $\\ell=${unstretchedLength}+${stretchRate}w$, the number ${stretchRate} is the coefficient of $w$. Each time the weight $w$ increases by 1 newton, the length $\\ell$ increases by ${stretchRate} centimeters. Therefore, ${stretchRate} is the increase in the length, in centimeters, of the spring for each increase of 1 newton in the weight of the object.`
      : `In the formula $\\ell=${unstretchedLength}+${stretchRate}w$, the number ${unstretchedLength} is the constant term. When no weight is attached, $w = 0$ and $\\ell=${unstretchedLength}+${stretchRate}(0)=${unstretchedLength}$. Therefore, ${unstretchedLength} is the length, in centimeters, of the spring with no weight attached.`;

    return {
      questionText: `An object hangs from a spring. The formula $\\ell=${unstretchedLength}+${stretchRate}w$ relates the length $\\ell$, in centimeters, of the spring to the weight $w$, in newtons, of the object. Which of the following describes the meaning of the ${asked} in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
