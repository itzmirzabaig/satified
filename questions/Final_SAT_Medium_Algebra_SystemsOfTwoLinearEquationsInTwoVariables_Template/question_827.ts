import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 827
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 1, 3, 0, 3, results: 29, 11]
 * - Difficulty factors: [Simple substitution, solve for x]
 * - Distractor patterns: [Fill in blank]
 * - Constraints: [Integer answer 18]
 * - Question type: [Fill in the blank]
 * - Figure generation: [None]
 */

export const generator_827 = {
  metadata: {
    id: "827",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1298): it always asked for x in x + ky = a with ky = b listed second, the
    // answer was always positive, the explanation used \( \) math with its numbers outside
    // math, and it opened with the clunky "It's given by ... that". Now the asked variable
    // (x or y), the term order, the equation order and the sign of the answer vary, all math
    // is in $...$, and the steps read plainly.
    const k = getRandomInt(2, 9);
    const askX = Math.random() < 0.5;
    const ask = askX ? 'x' : 'y';          // variable asked for (coefficient 1)
    const other = askX ? 'y' : 'x';        // variable in the shared term
    const shared = `${k}${other}`;
    const right2 = getRandomInt(5, 20);
    let answer = 0;
    while (answer === 0 || answer === right2) answer = getRandomInt(-12, 35);
    const right1 = answer + right2;

    const sharedFirst = Math.random() < 0.5;
    const eqLong = sharedFirst ? `${shared} + ${ask} = ${right1}` : `${ask} + ${shared} = ${right1}`;
    const afterSub = sharedFirst ? `${right2} + ${ask} = ${right1}` : `${ask} + ${right2} = ${right1}`;
    const eqShort = `${shared} = ${right2}`;
    const shortFirst = Math.random() < 0.5;
    const [eq1, eq2] = shortFirst ? [eqShort, eqLong] : [eqLong, eqShort];
    const shortPos = shortFirst ? 'first' : 'second';
    const longPos = shortFirst ? 'second' : 'first';

    const questionText = `The solution to the given system of equations is $(x, y)$. What is the value of $${ask}$?\n\n$$${eq1}$$\n$$${eq2}$$`;
    const subtractStep = `Subtracting $${right2}$ from both sides of this equation yields $${ask} = ${answer}$.`;

    return {
      questionText: questionText,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. The ${shortPos} equation in the system gives $${eqShort}$. Substituting $${right2}$ for $${shared}$ in the ${longPos} equation, $${eqLong}$, yields $${afterSub}$. ${subtractStep}`
    };
  }
};
