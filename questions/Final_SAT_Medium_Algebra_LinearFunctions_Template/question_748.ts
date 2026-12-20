import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 748
 *
 * The graph of a linear function has slope m and passes through (x1, y1).
 * Which equation defines the function? Answer: y = m x + b with b = y1 - m x1.
 *
 * Wrong choices (all with the right slope) are real slips in finding b:
 * - b = y1: the y-coordinate of the point used as the constant term
 * - b = y1 + m x1: added m x1 instead of subtracting it
 * - b = y1 - x1: subtracted only x1, forgetting to multiply it by the slope
 */
export const generator_748 = {
  metadata: {
    id: "748",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: choices were plain text, one wrong choice was the right intercept minus 10 (no
  // real slip), reasons named no values, the explanation had numbers and "y" outside math,
  // the intercept could be negative or zero and print as "+-8" or "+0", and the slope and
  // point were always positive. Now signs vary, every constant is written with its own sign,
  // choices are typeset, each wrong choice is a real slip whose reason names its value, and
  // the explanation shows each step.
  generate: (): QuestionData => {
    const term = (c: number) => (c < 0 ? ` - ${-c}` : ` + ${c}`);

    for (let attempt = 0; attempt < 500; attempt++) {
      const f = getRandomElement(['f', 'g', 'h']);
      const m = getRandomElement([1, -1]) * getRandomInt(2, 6);
      const x1 = getRandomElement([1, -1]) * getRandomInt(1, 5);
      const b = getRandomElement([1, -1]) * getRandomInt(1, 15);
      const P = m * x1;                 // m times x1
      const y1 = P + b;
      const bAdded = y1 + P;            // added m*x1 instead of subtracting it
      const bForgot = y1 - x1;          // subtracted x1 alone
      if (y1 === 0 || Math.abs(y1) > 30) continue;
      if (bAdded === 0 || bForgot === 0) continue;
      if (new Set([b, y1, bAdded, bForgot]).size < 4) continue;

      const eq = (c: number) => `$${f}(x) = ${m}x${term(c)}$`;
      const mx1 = `${m}(${x1})`;

      const optionsData = [
        { text: eq(b), isCorrect: true, reason: '' },
        { text: eq(y1), isCorrect: false,
          reason: `its constant term, $${y1}$, is the $y$-coordinate of the given point, but that point is not on the $y$-axis because its $x$-coordinate is $${x1}$, not $0$` },
        { text: eq(bAdded), isCorrect: false,
          reason: `its constant term, $${bAdded}$, results from adding $${mx1} = ${P}$ to $${y1}$ instead of subtracting it when solving for the constant term` },
        { text: eq(bForgot), isCorrect: false,
          reason: `its constant term, $${bForgot}$, results from subtracting only the $x$-coordinate, $${x1}$, from $${y1}$ instead of subtracting $${mx1} = ${P}$` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const solution = `Since the slope of the graph is $${m}$, the function can be written as $${f}(x) = ${m}x + b$ for some constant $b$. The graph passes through $(${x1}, ${y1})$, so $${f}(${x1}) = ${y1}$. Substituting $${x1}$ for $x$ gives $${y1} = ${mx1} + b$, or $${y1} = ${P} + b$. Solving for $b$ gives $b = ${y1}${term(-P)} = ${b}$. Therefore, $${f}(x) = ${m}x${term(b)}$.`;

      return {
        questionText: `For the linear function $${f}$, the graph of $y = ${f}(x)$ in the $xy$-plane has a slope of $${m}$ and passes through the point $(${x1}, ${y1})$. Which equation defines $${f}$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_748: no valid draw');
  }
};
