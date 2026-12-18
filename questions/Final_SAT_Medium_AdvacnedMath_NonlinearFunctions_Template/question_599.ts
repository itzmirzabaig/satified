import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_599 = {
  metadata: {
    id: "599",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Construct width-first so every draw yields a valid rectangle:
    // width = x - diff >= 2, length x1 = width + diff, area > 0.
    const diff = getRandomInt(10, 20);
    const width = getRandomInt(2, 8);
    const x1 = width + diff; // 12..28
    const area = x1 * width; // 24..224, always positive

    const questionText = `A rectangle has a length of $x$ units and a width of $(x-${diff})$ units. If the rectangle has an area of ${area} square units, what is the value of $x$?`;

    // Before: one wrong choice was x + diff with the vague reason "a sign error when solving the
    // quadratic", and the reasons began "this is" after "is incorrect;". Now that choice is
    // area + diff, from dropping the factor x and solving x - diff = area, and each reason names its value.
    // Distinctness across all draws (width 2..8, diff 10..20): width < x1 < area < area + diff,
    // since area = x1*width >= 2*x1 > x1. So the four options never collide.
    const optionsData = [
      { text: `$${width}$`, isCorrect: false, reason: `${width} is the width of the rectangle, $x - ${diff}$, not the length $x$` },
      { text: `$${x1}$`, isCorrect: true, reason: '' },
      { text: `$${area + diff}$`, isCorrect: false, reason: `${area + diff} comes from dropping the factor $x$ and solving $x - ${diff} = ${area}$` },
      { text: `$${area}$`, isCorrect: false, reason: `${area} is the given area of the rectangle, $x(x - ${diff})$, not the length $x$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `$${x1}$`;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The area of a rectangle is its length times its width, so $x(x-${diff}) = ${area}$. Expanding gives $x^2 - ${diff}x = ${area}$, and rearranging gives $x^2 - ${diff}x - ${area} = 0$. This factors as $(x-${x1})(x+${width}) = 0$, so $x = ${x1}$ or $x = -${width}$. Because $x$ represents the length of the rectangle, $x$ must be positive, so $x = ${x1}$. (Check: when $x = ${x1}$, the width is $x - ${diff} = ${width}$, and $x(x - ${diff}) = ${area}$.) ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
