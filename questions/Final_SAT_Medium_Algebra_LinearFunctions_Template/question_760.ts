import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 760
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(x) = 2x + 2w, find width w]
 * - Difficulty factors: [Connecting linear function to geometric formula]
 * - Distractor patterns: [coefficient (2), full constant term (2w), doubled constant]
 * - Constraints: [x-coefficient must be 2 so P = 2l + 2w is consistent]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED:
 * - x-coefficient forced to 2 (was random 1-4, which broke the P = 2l + 2w premise).
 * - Balanced the explanation's $...$ (the "= 2w" term was outside math delimiters).
 * - Dropped unused getRandomElement import.
 */

export const generator_760 = {
  metadata: {
    id: "760",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed (Q1231): reasons did not start with or name their values, one wrong choice (four times
  // the width, "incorrectly doubles the constant term") was no real slip, choices were not
  // typeset, the stem mixed "centimeters" and "cm", and every draw asked for the width in
  // centimeters. Now the varying side can be the length or the width (so it asks for the other
  // one), the unit varies, the wrong choice four times the width is replaced by half the width
  // (dividing the constant term by 4 as if all four sides were the fixed side), choices are
  // typeset, and each reason names its value and the slip.
  generate: (): QuestionData => {
    // Fixed side: even, 100-150, so half of it is a whole number for the divide by 4 slip.
    const side = 2 * getRandomInt(50, 75);
    // Perimeter of a rectangle: P = 2l + 2w. With the varying side x, f(x) = 2x + 2(fixed side),
    // so the x-coefficient is fixed at 2 and the constant term is twice the fixed side.
    const coef = 2;
    const constant = 2 * side;
    const varies = getRandomElement(['length', 'width']);
    const fixed = varies === 'length' ? 'width' : 'length';
    const unit = getRandomElement(['centimeters', 'inches']);
    const formula = varies === 'length' ? 'P = 2l + 2w' : 'P = 2w + 2l';
    const sym = fixed === 'width' ? 'w' : 'l';

    // All four values are distinct for every draw: 2, side/2 in [50, 75], side in [100, 150],
    // constant = 2*side in [200, 300].
    const optionsData = [
      { value: side, isCorrect: true, reason: '' },
      { value: coef, isCorrect: false,
        reason: `$${coef}$ is the coefficient of $x$, which shows that the perimeter includes $2$ sides of ${varies} $x$, not the ${fixed}` },
      { value: constant, isCorrect: false,
        reason: `$${constant}$ is the constant term, which is twice the ${fixed}, not the ${fixed} itself` },
      { value: side / 2, isCorrect: false,
        reason: `$${side / 2}$ results from dividing the constant term $${constant}$ by $4$, as if all $4$ sides of the rectangle were the ${fixed}, but only $2$ of the sides are` }
    ].map(o => ({ ...o, text: `$${o.value}$` }));

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The function $f(x) = ${coef}x + ${constant}$ gives the perimeter, in ${unit}, of a rectangle that has a ${varies} of $x$ ${unit} and a fixed ${fixed}. What is the ${fixed}, in ${unit}, of the rectangle?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The perimeter of a rectangle with length $l$ and width $w$ is $${formula}$. Here the ${varies} is $x$, so $f(x) = ${coef}x + ${constant}$ matches $${coef}x + 2${sym}$, and the constant term $${constant}$ is twice the ${fixed}. So $2${sym} = ${constant}$, and the ${fixed} is $${sym} = \\frac{${constant}}{2} = ${side}$ ${unit}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
