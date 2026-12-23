import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 806
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 2, 8, 4, results: 198, 98 (triple-digit)]
 * - Difficulty factors: [Subtraction method, solve for b]
 * - Distractor patterns: [Fill in blank]
 * - Constraints: [Clean subtraction gives 4b = 100]
 * - Question type: [Fill in the blank]
 * - Figure generation: [None]
 */

export const generator_806 = {
  metadata: {
    id: "806",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1277): the explanation did not start with "The correct answer is", wrapped every number
    // in extra parentheses ("((1)a - (1)a)", "((3))b"), left a number outside math, and a coefficient of
    // 1 printed as "1a"; it also always shared the a coefficient, always put the larger b coefficient
    // first and always asked for b. Now the shared variable, the equation order and the variable asked
    // for all vary, a coefficient of 1 prints as a bare letter, and the explanation shows each step,
    // including substituting back when the asked variable is the one that cancels.
    const term = (coef: number, v: string): string => (coef === 1 ? v : `${coef}${v}`);

    const shared = getRandomElement(['a', 'b'] as const);   // variable with the same coefficient in both equations
    const other = shared === 'a' ? 'b' : 'a';
    const sharedCoeff = getRandomInt(1, 4);
    const bigCoeff = getRandomInt(6, 10);
    const smallCoeff = getRandomInt(2, 4); // at most 4, so the difference is never 1 (no "1a" or "dividing by 1")
    const sharedValue = getRandomInt(10, 50);
    const otherValue = getRandomInt(10, 40);
    const asked = getRandomElement([shared, other]);

    const rightBig = sharedCoeff * sharedValue + bigCoeff * otherValue;
    const rightSmall = sharedCoeff * sharedValue + smallCoeff * otherValue;

    // Write the equation with a in front of b, whichever variable is shared.
    const lhs = (otherCoeff: number): string =>
      shared === 'a'
        ? `${term(sharedCoeff, 'a')} + ${term(otherCoeff, 'b')}`
        : `${term(otherCoeff, 'a')} + ${term(sharedCoeff, 'b')}`;
    const eqBig = `${lhs(bigCoeff)} = ${rightBig}`;
    const eqSmall = `${lhs(smallCoeff)} = ${rightSmall}`;
    const bigFirst = Math.random() < 0.5;
    const first = bigFirst ? eqBig : eqSmall;
    const second = bigFirst ? eqSmall : eqBig;

    const questionText = `$$\\begin{cases} ${first} \\\\ ${second} \\end{cases}$$\n\nThe solution to the given system of equations is $(a, b)$. What is the value of $${asked}$?`;

    const diffCoeff = bigCoeff - smallCoeff;
    const diffRight = rightBig - rightSmall;
    const answer = asked === other ? otherValue : sharedValue;

    let explanation =
      `The correct answer is ${answer}. ` +
      `Subtracting the ${bigFirst ? 'second equation from the first' : 'first equation from the second'} gives ` +
      `$(${lhs(bigCoeff)}) - (${lhs(smallCoeff)}) = ${rightBig} - ${rightSmall}$. ` +
      `The $${term(sharedCoeff, shared)}$ terms cancel, so this simplifies to $${term(diffCoeff, other)} = ${diffRight}$. ` +
      `Dividing both sides by $${diffCoeff}$ gives $${other} = ${otherValue}$.`;
    if (asked === shared) {
      const known = bigCoeff * otherValue;
      const sharedTotal = sharedCoeff * sharedValue;
      const substituted = shared === 'a'
        ? `${term(sharedCoeff, 'a')} + ${bigCoeff}(${otherValue}) = ${rightBig}`
        : `${bigCoeff}(${otherValue}) + ${term(sharedCoeff, 'b')} = ${rightBig}`;
      const simplified = shared === 'a'
        ? `${term(sharedCoeff, 'a')} + ${known} = ${rightBig}`
        : `${known} + ${term(sharedCoeff, 'b')} = ${rightBig}`;
      explanation +=
        ` Substituting $${otherValue}$ for $${other}$ in the equation $${eqBig}$ gives $${substituted}$, or $${simplified}$. ` +
        `Subtracting $${known}$ from both sides gives $${term(sharedCoeff, shared)} = ${sharedTotal}$` +
        (sharedCoeff === 1 ? `.` : `, and dividing both sides by $${sharedCoeff}$ gives $${shared} = ${sharedValue}$.`);
    }

    return {
      questionText: questionText,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: explanation
    };
  }
};
