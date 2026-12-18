import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 556
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Quadratic equation from product condition
 * - Number ranges: [difference: 5-12, targetProduct: 150-250]
 * - Difficulty: Medium - setting up and solving quadratic
 */

export const generator_556 = {
  metadata: {
    id: "556",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Generate values that give a nice solution
    // x(x+d) = p => x² + dx - p = 0
    // We want x to be a positive integer
    // Fixed: wrong choices were x - 3 ("a calculation error") and 2x ("twice the
    // value of x"), not real slips, and a collision was dodged by nudging the
    // difference by 1. Now the wrong choices are the larger number x + d, the
    // negative root -(x + d), and the result of reading "product" as "sum"
    // (x + (x + d) = p). Both x and d are even so that slip gives a whole number.
    // No two choices can collide: x + d > x, -(x + d) < 0, and (p - d)/2 > x + d.
    const solution = 2 * getRandomInt(3, 8);   // 6 to 16, even
    const difference = 2 * getRandomInt(2, 6); // 4 to 12, even
    const targetProduct = solution * (solution + difference);
    const sumSlip = (targetProduct - difference) / 2;

    const questionText = `The product of a positive number $x$ and the number that is ${difference} more than $x$ is ${targetProduct}. What is the value of $x$?`;

    const correctAnswer = `$${solution}$`;

    const optionsData = [
      { text: `$${sumSlip}$`, isCorrect: false, reason: `${sumSlip} comes from adding the two numbers instead of multiplying them: $x+(x+${difference})=${targetProduct}$ gives $2x=${targetProduct - difference}$, so $x=${sumSlip}$` },
      { text: correctAnswer, isCorrect: true, reason: `` },
      { text: `$${solution + difference}$`, isCorrect: false, reason: `${solution + difference} is the larger of the two numbers, $x + ${difference} = ${solution + difference}$, not $x$` },
      { text: `$-${solution + difference}$`, isCorrect: false, reason: `$-${solution + difference}$ is the other solution of the quadratic equation, but $x$ is given to be positive` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. Set up the equation: $x(x+${difference}) = ${targetProduct}$. This becomes $x^2 + ${difference}x - ${targetProduct} = 0$. Factoring gives $(x+${solution + difference})(x-${solution}) = 0$, so $x = -${solution + difference}$ or $x = ${solution}$. Since $x$ is positive, $x = ${solution}$. Check: $${solution}(${solution}+${difference})=${solution}(${solution + difference})=${targetProduct}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};
