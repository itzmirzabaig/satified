import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 799
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient: -2, result: 40 (double-digit)]
 * - Difficulty factors: [Substitution, straightforward solve for x]
 * - Distractor patterns: [Fill in blank - no distractors to analyze]
 * - Constraints: [Integer answer]
 * - Question type: [Fill in the blank]
 * - Figure generation: [None]
 */

export const generator_799 = {
  metadata: {
    id: "799",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1270): the explanation did not start "The correct answer is N.", read as a
    // run-together numbered list ("1. $y = -2x$ 2. ..."), said "Dividing both sides by $1$"
    // when nothing needed dividing, and ended by restating the answer as plain text. The
    // second equation was always 3x + y and it always asked for x. Now the coefficient a in
    // ax + y varies, it asks for x or y, the steps are full sentences with every value typeset,
    // and the divide step appears only when the x coefficient is not 1.

    // y = k x with k negative, and a x + y = result. Substituting gives (a + k) x = result,
    // so a + k must not be 0 (otherwise the system has no unique solution).
    let k = 0;
    let a = 0;
    do {
      k = -getRandomElement([1, 2, 3, 4, 5]);
      a = getRandomInt(2, 7);
    } while (a + k === 0);
    const xValue = getRandomInt(10, 40);
    const yValue = k * xValue;
    const combined = a + k;
    const result = combined * xValue;
    const askX = Math.random() < 0.5;
    const answer = askX ? xValue : yValue;

    // Coefficient times a variable, never showing 1x or -1x.
    const kx = (c: number): string => (c === 1 ? 'x' : c === -1 ? '-x' : `${c}x`);
    const p = (v: number): string => (v < 0 ? `(${v})` : `${v}`);
    const yRhs = kx(k);
    const minusTerm = k === -1 ? '- x' : `- ${Math.abs(k)}x`;

    const questionText = `The solution to the given system of equations is $(x, y)$. What is the value of $${askX ? 'x' : 'y'}$?\n\n$$\\begin{cases} y = ${yRhs} \\\\ ${a}x + y = ${result} \\end{cases}$$`;

    const solveX = combined === 1
      ? `Combining like terms gives $x = ${result}$.`
      : `Combining like terms gives $${kx(combined)} = ${result}$. Dividing both sides by $${combined}$ gives $x = ${xValue}$.`;
    const check = `Substituting both values into the second equation confirms the solution: $${a}(${xValue}) + ${p(yValue)} = ${a * xValue} - ${Math.abs(yValue)} = ${result}$.`;
    const findY = `Substituting $${xValue}$ for $x$ in the first equation gives $y = ${k === -1 ? '-' : k}(${xValue}) = ${yValue}$.`;
    const finish = `${findY} ${check} Therefore, the value of $${askX ? 'x' : 'y'}$ is $${answer}$.`;
    const explanation = `The correct answer is ${answer}. The first equation gives $y$ in terms of $x$, so substitute $${yRhs}$ for $y$ in the second equation: $${a}x + (${yRhs}) = ${result}$, or $${a}x ${minusTerm} = ${result}$. ${solveX} ${finish}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation
    };
  }
};
