import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 800
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 3, 4, 2, constants: 6, 4]
 * - Difficulty factors: [Subtraction method, solve for y]
 * - Distractor patterns: [Fill in blank]
 * - Constraints: [Clean subtraction gives (c1 - c2) = (b1 - b2)*y]
 * - Question type: [Fill in the blank]
 * - Figure generation: [None]
 */

export const generator_800 = {
  metadata: {
    id: "800",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1271): the stem could show "1y" (b2 = 1) and the explanation could show "1y" and
    // "Divide both sides by $1$" when b1 - b2 = 1; the explanation did not start "The correct
    // answer is N."; and it always asked for y. Now coefficients of 1 are written as y, the
    // divide step appears only when it is needed, the explanation starts with the answer, and it
    // asks for x or y (x is a whole number by construction, found by substituting y back).
    //
    // Answer-first construction:
    //   a*x + c1 = b1*y
    //   a*x + c2 = b2*y
    // Subtracting the second from the first eliminates a*x: c1 - c2 = (b1 - b2)*y.
    // Choose x, y, a, b1 > b2, then set c1 = b1*y - a*x and c2 = b2*y - a*x.
    let a = 0, b1 = 0, b2 = 0, xValue = 0, yValue = 0, c1 = 0, c2 = 0;
    do {
      yValue = getRandomInt(2, 6);
      xValue = getRandomInt(-6, 9);
      a = getRandomInt(2, 5);
      b2 = getRandomInt(1, 4);
      b1 = b2 + getRandomInt(1, 4);
      c1 = b1 * yValue - a * xValue;
      c2 = b2 * yValue - a * xValue;
    } while (xValue === 0 || c1 === 0 || c2 === 0);
    const askY = Math.random() < 0.5;
    const answer = askY ? yValue : xValue;

    // Sign-aware formatters: "+ c" or "- c", and a coefficient times a variable with no 1y.
    const term = (c: number): string => (c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`);
    const cv = (c: number, v: string): string => (c === 1 ? v : `${c}${v}`);

    const questionText = `$$\\begin{cases} ${a}x ${term(c1)} = ${cv(b1, 'y')} \\\\ ${a}x ${term(c2)} = ${cv(b2, 'y')} \\end{cases}$$ \n\nThe solution to the given system of equations is $(x, y)$. What is the value of $${askY ? 'y' : 'x'}$?`;

    const lhsConst = c1 - c2;        // = (b1 - b2) * y > 0
    const yCoeff = b1 - b2;          // 1 to 4
    const solveY = yCoeff === 1
      ? `The $${a}x$ terms cancel, leaving $${lhsConst} = y$, so $y = ${yValue}$.`
      : `The $${a}x$ terms cancel, leaving $${lhsConst} = ${yCoeff}y$. Dividing both sides by $${yCoeff}$ gives $y = ${yValue}$.`;
    // Substitute y into the second equation and solve for x.
    const rhs2 = b2 * yValue;
    const ax = rhs2 - c2;            // = a * x
    const rhs2Text = b2 === 1 ? `${yValue}` : `${b2}(${yValue}) = ${rhs2}`;
    const solveX = askY
      ? ''
      : ` Substituting $${yValue}$ for $y$ in the second equation gives $${a}x ${term(c2)} = ${rhs2Text}$. ${c2 > 0 ? `Subtracting $${c2}$ from` : `Adding $${Math.abs(c2)}$ to`} both sides gives $${a}x = ${ax}$, and dividing both sides by $${a}$ gives $x = ${xValue}$.`;
    const explanation = `The correct answer is ${answer}. Both equations contain the term $${a}x$, so subtract the second equation from the first to eliminate $x$: $(${a}x ${term(c1)}) - (${a}x ${term(c2)}) = ${cv(b1, 'y')} - ${cv(b2, 'y')}$. ${solveY}${solveX} Therefore, the value of $${askY ? 'y' : 'x'}$ is $${answer}$.`;

    return {
      questionText: questionText,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: explanation
    };
  }
};
