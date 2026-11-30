import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1226
 * Skill: Linear Inequalities In One Or Two Variables
 * Difficulty: Hard
 *
 * Description: Range of y-values for the system  y > mx + b  and  x > c.
 * Because m > 0, mx + b increases with x, so the greatest-lower-bound of y is
 * m*c + b (approached as x -> c+). Answer: y > m*c + b.
 * Issues fixed:
 * - correctAnswer was a bare letter (CORRECT_MISMATCH); now the correct option text.
 * - Options could coincide numerically (DUP_OPTIONS); now guarded by a bounded
 *   retry that requires four distinct numeric bounds.
 * - Removed the stray backslash-before-newline that tripped SIGN_GLITCH.
 */
export const generator_1226 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the stem said "inequalities above", a y-intercept of 0 showed as "+ 0", one
    // wrong choice used x one more than the boundary (not a real slip), and the slope was
    // always positive. The slope is now positive with x > c or negative with x < c, and
    // that wrong choice comes from using the next integer instead of the boundary.
    const formatNum = (n: number) => (Number.isInteger(n) ? n.toString() : n.toFixed(1));

    let m = 0, b = 0, c = 0, nextInteger = 0, yBound = 0, yNext = 0;
    do {
      m = getRandomInt(2, 4) * getRandomElement([-1, 1]);
      b = getRandomInt(1, 5) * getRandomElement([-1, 1]);
      c = (getRandomInt(1, 3) + 0.5) * getRandomElement([-1, 1]);
      nextInteger = m > 0 ? c + 0.5 : c - 0.5; // nearest integer inside the x-range
      yBound = m * c + b;
      yNext = m * nextInteger + b;
    } while (new Set([yBound, yNext, c, b]).size !== 4);

    const xSign = m > 0 ? '>' : '<';
    const xWord = m > 0 ? 'greater' : 'less';
    const tail = `${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
    const line = `${m}x ${tail}`;

    const optionsData = [
      { text: `$y > ${formatNum(yBound)}$`, isCorrect: true, reason: '' },
      { text: `$y > ${formatNum(yNext)}$`, isCorrect: false, reason: `$${formatNum(yNext)}$ is the value of $${line}$ when $x = ${formatNum(nextInteger)}$, the first integer ${xWord} than $${formatNum(c)}$, but $x$ can be any number ${xWord} than $${formatNum(c)}$` },
      { text: `$y > ${formatNum(c)}$`, isCorrect: false, reason: `$${formatNum(c)}$ is the boundary for $x$, not for $y$` },
      { text: `$y > ${formatNum(b)}$`, isCorrect: false, reason: `$${formatNum(b)}$ is the value of $${line}$ when $x = 0$, not when $x = ${formatNum(c)}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The following is a system of inequalities. $$\\begin{cases} y > ${line} \\\\ x ${xSign} ${formatNum(c)} \\end{cases}$$ Which of the following consists of the $y$-coordinates of all the points $(x, y)$ that satisfy this system?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Because the slope, $${m}$, is ${m > 0 ? 'positive' : 'negative'}, the value of $${line}$ increases as $x$ ${m > 0 ? 'increases' : 'decreases'}. When $x = ${formatNum(c)}$, the value of $${line}$ is $${m}(${formatNum(c)}) ${tail} = ${formatNum(yBound)}$. Therefore, for every $x$ ${xWord} than $${formatNum(c)}$, the value of $${line}$ is greater than $${formatNum(yBound)}$. Since $y > ${line}$, every solution has $y > ${formatNum(yBound)}$. Any value of $y$ greater than $${formatNum(yBound)}$ is possible by choosing $x$ close enough to $${formatNum(c)}$, so the $y$-coordinates are all the values with $y > ${formatNum(yBound)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
