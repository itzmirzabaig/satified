import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 573
 *
 * ORIGINAL ANALYSIS:
 * - Type: Cubic equation x-intercepts
 * - Number ranges: Roots from -8 to 15 (three distinct integer roots)
 * - Difficulty: Medium - reading roots off a factored cubic
 * - Fill-in requires a single answer, so the question asks for the GREATEST
 *   x-coordinate of an x-intercept; root3 (9..15) is always strictly greater
 *   than root1 (2..8) and root2 (negative), so the answer is unique.
 */

export const generator_573 = {
  metadata: {
    id: "573",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Three distinct integer roots; root3 is always strictly the greatest.
    const root1 = getRandomInt(2, 8);
    const root2 = getRandomInt(-8, -2);
    const root3 = getRandomInt(9, 15);
    const leading = getRandomInt(2, 5); // nonzero constant factor

    // Format factors cleanly (root2 is always negative, so it shows as "+")
    // Fixed: the greatest root was always the last factor, and the explanation
    // printed negative roots as plain text with a hyphen (-6). Now the factor
    // order is shuffled and every number in the explanation is in math.
    const factorOf = (r: number) => (r < 0 ? `(x + ${Math.abs(r)})` : `(x - ${r})`);
    const roots = shuffle([root1, root2, root3]);
    const factors = roots.map(factorOf);

    const questionText = `In the $xy$-plane, the graph of $y=${leading}${factors.join('')}$ has three $x$-intercepts. What is the greatest $x$-coordinate of an $x$-intercept of the graph?`;

    const correctAnswer = `${root3}`;

    const steps = roots.map((r, i) => `$${factors[i]} = 0$ gives $x = ${r}$`);
    const explanation = `The correct answer is ${root3}. The $x$-intercepts of the graph are the points where $y = 0$. Because the constant factor $${leading}$ is never zero, the product equals zero exactly when one of the other factors equals zero. Setting each factor equal to zero, ${steps[0]}, ${steps[1]} and ${steps[2]}. So the $x$-coordinates of the $x$-intercepts are $${root2}$, $${root1}$ and $${root3}$, and the greatest of these is $${root3}$.`;
    
    return {
      questionText,
      figureCode: null,
      options: [], // Fill-in-the-blank
      correctAnswer,
      explanation
    };
  }
};
