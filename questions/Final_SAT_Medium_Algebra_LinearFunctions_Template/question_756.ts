import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 756
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [initial weight: 241 (triple digit), rate: 3 (single digit)]
 * - Difficulty factors: [Interpreting linear model parameters in context]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [None - straightforward identification]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_756 = {
  metadata: {
    id: "756",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed (Q1227): every draw asked for a, so the rate b was never tested, and the explanation
  // did not show why a is the weight at birth. Now it asks for a or for b, and the explanation
  // shows f(0) = a, or that f(x) grows by b each time x grows by 1.
  generate: (): QuestionData => {
    // Initial weight: triple digit (200-300 range)
    const a = getRandomInt(200, 300);
    // Rate of gain: single digit (2-5)
    const b = getRandomInt(2, 5);
    const ask = getRandomElement(['a', 'b']);

    const explanation = ask === 'a'
      ? `The correct answer is ${a}. In the model $f(x) = a + bx$, the animal's weight at birth is the predicted weight when $x = 0$, and $f(0) = a + b(0) = a$. So $a$ is the predicted weight at birth. Since the model predicts that the animal weighed $${a}$ pounds when it was born, $a = ${a}$.`
      : `The correct answer is ${b}. In the model $f(x) = a + bx$, each time $x$ increases by $1$, the value of $f(x)$ increases by $b$. So $b$ is the predicted weight gain, in pounds, for each day after birth. Since the model predicts that the animal gained $${b}$ pounds per day, $b = ${b}$.`;

    return {
      questionText: `A model predicts that a certain animal weighed ${a} pounds when it was born and that the animal gained ${b} pounds per day in its first year of life. This model is defined by an equation in the form $f(x) = a + bx$, where $f(x)$ is the predicted weight, in pounds, of the animal $x$ days after it was born, and $a$ and $b$ are constants. What is the value of $${ask}$?`,
      figureCode: null,
      options: [],
      correctAnswer: (ask === 'a' ? a : b).toString(),
      explanation
    };
  }
};
