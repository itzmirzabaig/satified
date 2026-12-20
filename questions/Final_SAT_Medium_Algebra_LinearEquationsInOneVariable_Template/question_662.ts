import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 662
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Perimeter formula application with variables]
 * - Constraints: [Perimeter = 2(length + width) = 2(w + d + w) = 4w + 2d]
 * - Question type: [Multiple Choice Text]
 *
 * REVIEW FIX:
 * - One wrong choice was w^2 + d, which no real mistake gives. It is now
 *   4w + d (2 was not distributed to d).
 * - No wrong choice had a reason; each one now has its own.
 * - The explanation was one long chain of equalities; it now goes step by step.
 * - The length was always 4 to 10 feet longer than the width; there are now more
 *   differences, places and units.
 */

export const generator_662 = {
  metadata: {
    id: "662",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const diff = getRandomInt(3, 15);
    const place = getRandomElement(['dance floor', 'garden', 'patio', 'meeting room', 'swimming pool', 'parking lot']);
    const unit = getRandomElement(['feet', 'meters']);

    const optionsData = [
      { text: `$4w + ${2 * diff}$`, isCorrect: true, reason: '' },
      { text: `$2w + ${diff}$`, isCorrect: false, reason: `$2w + ${diff}$ is the sum of one length and one width, which is only half of the perimeter` },
      { text: `$4w + ${diff}$`, isCorrect: false, reason: `$4w + ${diff}$ is the result of multiplying only $2w$ by $2$ in $2(2w + ${diff})$ and not multiplying $${diff}$ by $2$` },
      { text: `$w^2 + ${diff}w$`, isCorrect: false, reason: `$w^2 + ${diff}w$ is the product of the length and the width, which is the area, in square ${unit}, not the perimeter` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The width is $w$ ${unit}, and the length is $${diff}$ ${unit} longer than the width, so the length is $w + ${diff}$ ${unit}. The perimeter of a rectangle is $2$ times the sum of its length and its width, so the perimeter is $2(w + ${diff} + w)$ ${unit}. Combining like terms gives $2(2w + ${diff})$, and distributing the $2$ gives $4w + ${2 * diff}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The width of a rectangular ${place} is $w$ ${unit}. The length of the ${place} is $${diff}$ ${unit} longer than its width. Which of the following expresses the perimeter, in ${unit}, of the ${place} in terms of $w$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
