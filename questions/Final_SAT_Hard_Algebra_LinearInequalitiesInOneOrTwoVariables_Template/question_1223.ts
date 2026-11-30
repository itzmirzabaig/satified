import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1223
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sides: 6 and 12]
 * - Difficulty factors: [Triangle inequality theorem, compound inequality]
 * - Distractor patterns: [A: only upper bound, B: wrong direction, D: impossible values]
 * - Constraints: [Sum of any two sides > third side, x > 0]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1223 = {
  metadata: {
    id: "1223",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: a reason used a dash, and the reasons named neither the values nor a
    // length that shows why the choice fails.
    const sideA = getRandomInt(5, 9);
    const sideB = sideA * 2 + getRandomInt(-1, 2); // roughly 2x first side

    // difference < x < sum
    const difference = sideB - sideA;
    const sum = sideA + sideB;

    const optionsData = [
      { text: `$x < ${sum}$`, isCorrect: false, reason: `$x < ${sum}$ leaves out the condition that $x$ must be greater than $${difference}$. For example, a third side of length $1$ is not possible, since $${sideA} + 1$ is not greater than $${sideB}$` },
      { text: `$x > ${sum}$`, isCorrect: false, reason: `$x > ${sum}$ reverses the first inequality. The third side must be less than the sum of the other two sides, $${sum}$` },
      { text: `$${difference} < x < ${sum}$`, isCorrect: true, reason: '' },
      { text: `$x < ${difference}$ or $x > ${sum}$`, isCorrect: false, reason: `$x < ${difference}$ or $x > ${sum}$ reverses both inequalities, so it gives lengths that are not possible for the third side` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The triangle inequality theorem states that the sum of any two sides of a triangle must be greater than the length of the third side. If a triangle has side lengths of $${sideA}$ and $${sideB}$, which inequality represents the possible lengths, $x$, of the third side of the triangle?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. By the triangle inequality theorem, the sum of the two given sides must be greater than the third side, so $${sideA} + ${sideB} > x$, or $x < ${sum}$. The sum of $${sideA}$ and $x$ must be greater than $${sideB}$, so $${sideA} + x > ${sideB}$, or $x > ${difference}$. The sum of $${sideB}$ and $x$ must be greater than $${sideA}$, which is always true, since $${sideB}$ is greater than $${sideA}$. Combining $x > ${difference}$ and $x < ${sum}$ gives $${difference} < x < ${sum}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
