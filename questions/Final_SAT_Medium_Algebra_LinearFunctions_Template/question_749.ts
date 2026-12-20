import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 749
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [j(x) = mx + b, j(x1) given, find j(x2)]
 * - Difficulty factors: [Two-step: find m from a point, evaluate at new point]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [m must be a negative integer; b positive intercept]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_749 = {
  metadata: {
    id: "749",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: the stem ran the equation into the next sentence ("mx + 181$ For the ..."), the
  // explanation did not start with "The correct answer is N." and skipped the step of undoing
  // the intercept, and every draw had a negative slope, a positive intercept, the name j and a
  // second input below the first. Now the stem reads as sentences, the slope and intercept
  // signs, the function name and the direction of the second input vary, and the explanation
  // starts with the answer and shows each step.
  generate: (): QuestionData => {
    const fn = getRandomElement(['f', 'g', 'h', 'j', 'k']);
    const signed = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);

    // STEP 1: Generate random values (answer-first, so m is always an integer).
    // Redraw until the intercept, both outputs and the second input are nonzero.
    let m = -12, x1 = 13, j1 = 25, b = 181, x2 = 12, j2 = 37;
    do {
      m = getRandomInt(2, 15) * getRandomElement([1, -1]);
      x1 = getRandomInt(5, 15);
      j1 = getRandomInt(-30, 40);
      // j1 = m*x1 + b  ->  b = j1 - m*x1
      b = j1 - m * x1;
      x2 = x1 + getRandomInt(1, 4) * getRandomElement([1, -1]);
      j2 = m * x2 + b;
    } while (b === 0 || j1 === 0 || j2 === 0);

    // STEP 2: Steps for m. Undo the intercept with the natural step.
    const mx1 = j1 - b;
    const undoB = b > 0
      ? `Subtracting $${b}$ from both sides gives $${x1}m = ${j1} - ${b} = ${mx1}$`
      : `Adding $${-b}$ to both sides gives $${x1}m = ${j1} + ${-b} = ${mx1}$`;
    const findM = `Substituting $${x1}$ for $x$ and $${j1}$ for $${fn}(x)$ in $${fn}(x) = mx ${signed(b)}$ gives $${j1} = ${x1}m ${signed(b)}$. ${undoB}, so $m = \\frac{${mx1}}{${x1}} = ${m}$.`;
    const evalJ2 = `Then $${fn}(${x2}) = ${m}(${x2}) ${signed(b)} = ${m * x2} ${signed(b)} = ${j2}$.`;

    // STEP 3: Return question data
    return {
      questionText: `The linear function $${fn}$ is defined by $${fn}(x) = mx ${signed(b)}$, where $m$ is a constant. If $${fn}(${x1}) = ${j1}$, what is the value of $${fn}(${x2})$?`,
      figureCode: null,
      options: [],
      correctAnswer: j2.toString(),
      explanation: `The correct answer is $${j2}$. ${findM} ${evalJ2}`
    };
  }
};
