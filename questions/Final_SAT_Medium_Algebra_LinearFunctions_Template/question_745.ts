import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 745
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(0)=18, f(1)=20, slope=2]
 * - Difficulty factors: [Finding slope from two function values]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [None - straightforward calculation]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_745 = {
  metadata: {
    id: "745",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: the explanation did not start with "The correct answer is N.", every draw gave
  // f(0) and f(1) with a positive slope (so m was just f(1) - f(0)), and it always asked for m.
  // Now the two inputs, their gap, the slope's sign and the function name vary, it asks for
  // either m or b, and the explanation starts with the answer and shows each step.
  generate: (): QuestionData => {
    const p = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const fn = getRandomElement(['f', 'g', 'h']);
    const askB = getRandomElement([true, false]);

    // STEP 1: Generate random values. Redraw until both outputs are nonzero and, when b is
    // asked for, neither input is 0 (otherwise b would be printed in the stem).
    let x1 = 0, x2 = 1, m = 2, b = 18, y1 = 18, y2 = 20;
    do {
      x1 = getRandomInt(askB ? 1 : 0, 5);
      x2 = x1 + getRandomInt(1, 4);
      m = getRandomInt(-9, 9);
      b = getRandomInt(-20, 30);
      y1 = m * x1 + b;
      y2 = m * x2 + b;
    } while (m === 0 || b === 0 || y1 === 0 || y2 === 0);

    // STEP 2: Steps for the slope
    const dx = x2 - x1;
    const dy = y2 - y1;
    const denom = x1 === 0 ? `${x2}` : `${x2} - ${x1}`;
    // When the inputs are 1 apart the quotient step would repeat the answer, so skip it.
    const frac = dx === 1 ? '' : ` = \\frac{${dy}}{${dx}}`;
    const slopeSteps = `Since $${fn}$ is linear, $m$ is the slope of its graph, which passes through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$. So $m = \\frac{${y2} - ${p(y1)}}{${denom}}${frac} = ${m}$.`;

    const stem = `The function $${fn}$ is defined by $${fn}(x) = mx + b$, where $m$ and $b$ are constants. If $${fn}(${x1}) = ${y1}$ and $${fn}(${x2}) = ${y2}$, what is the value of $${askB ? 'b' : 'm'}$?`;

    if (askB) {
      const mx = m * x1;
      // Undo the term with the natural step: subtract a positive term, add back a negative one.
      const solveB = mx > 0
        ? `Subtracting $${mx}$ from both sides gives $b = ${y1} - ${mx} = ${b}$.`
        : `Adding $${-mx}$ to both sides gives $b = ${y1} + ${-mx} = ${b}$.`;
      return {
        questionText: stem,
        figureCode: null,
        options: [],
        correctAnswer: b.toString(),
        explanation: `The correct answer is $${b}$. ${slopeSteps} Substituting $${m}$ for $m$ and $${x1}$ for $x$ in $${fn}(x) = mx + b$ gives $${y1} = ${m}(${x1}) + b$, or $${y1} = ${mx} + b$. ${solveB}`
      };
    }

    // STEP 3: Return question data
    return {
      questionText: stem,
      figureCode: null,
      options: [],
      correctAnswer: m.toString(),
      explanation: `The correct answer is $${m}$. ${slopeSteps}`
    };
  }
};
