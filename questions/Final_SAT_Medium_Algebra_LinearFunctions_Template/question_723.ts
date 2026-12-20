import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 723
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(x) = -9x + 9]
 * - Difficulty factors: [Identifying y-intercept from slope-intercept form]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [None - straightforward identification]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_723 = {
  metadata: {
    id: "723",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values
    // Slope: -10 to -3 or 3 to 10
    const m = getRandomInt(3, 10) * (Math.random() > 0.5 ? 1 : -1);
    // Fixed: the intercept was always positive (3 to 15), the function was
    // always f written as mx + b, and it always asked for the intercept; now
    // the intercept can be negative, the name and term order vary, and it asks
    // for the y-coordinate of the y-intercept or the slope.
    let b = 0;
    while (b === 0 || Math.abs(b) === Math.abs(m)) b = getRandomInt(-15, 15);
    const fn = getRandomElement(['f', 'g', 'h']);
    const constantFirst = Math.random() < 0.5;
    const askSlope = Math.random() < 0.4;

    const mTerm = `${m}x`;
    const rule = constantFirst
      ? `${b} ${m < 0 ? '-' : '+'} ${Math.abs(m)}x`
      : `${mTerm} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
    const atZero = constantFirst
      ? `${b} ${m < 0 ? '-' : '+'} ${Math.abs(m)}(0)`
      : `${m}(0) ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;

    const answer = askSlope ? m : b;
    const ask = askSlope
      ? `What is the slope of the graph of $y = ${fn}(x)$ in the $xy$-plane?`
      : `What is the $y$-coordinate of the $y$-intercept of the graph of $y = ${fn}(x)$ in the $xy$-plane?`;
    const slopeForm = `$${fn}(x) = ${m}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}$`;
    const reasoning = askSlope
      ? `${constantFirst ? `Rewriting $${fn}(x) = ${rule}$ as ${slopeForm}` : `The rule ${slopeForm}`} ${constantFirst ? 'puts it in' : 'has'} the form $${fn}(x) = mx + b$, where $m$ is the slope of the graph of $y = ${fn}(x)$. The coefficient of $x$ is $${m}$, so the slope of the graph is $${m}$.`
      : `The $y$-intercept of the graph of $y = ${fn}(x)$ is the point where $x = 0$. Substituting $0$ for $x$ gives $${fn}(0) = ${atZero} = ${b}$. So the $y$-intercept is $(0, ${b})$, and its $y$-coordinate is $${b}$.`;

    // STEP 2: Return question data
    return {
      questionText: `The function $${fn}$ is defined by $${fn}(x) = ${rule}$. ${ask}`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      // Fixed: the explanation did not start with "The correct answer is" and
      // wrote y-intercept as plain text with the number outside math.
      explanation: `The correct answer is ${answer}. ${reasoning}`
    };
  }
};
