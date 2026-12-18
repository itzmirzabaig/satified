import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1474
 *
 * ANALYSIS:
 * - Context: Literal Equations.
 * - Task: Solve for variable n in P = an + b.
 * - Logic: n = (P - b) / a.
 *
 * REVIEW FIX:
 * - The explanation was a numbered list with no reason for any wrong choice;
 *   it is now plain sentences in the standard format, with a reason that
 *   starts with its expression for each wrong choice.
 * - The choice aP - b was plain text next to three choices set in math (and
 *   mixed two slips). It is now a(P - b), and all choices are in $...$.
 * - The letters were always P and n and the constant was always added; both
 *   now vary.
 */
export const generator_1474 = {
  metadata: {
    id: "1474",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Equation: P = an + b or P = an - b
    const a = getRandomInt(2, 12);
    let b = getRandomInt(2, 15);
    while (b === a) b = getRandomInt(2, 15);
    const isPlus = getRandomInt(0, 1) === 1;
    const [P, n] = getRandomElement([['P', 'n'], ['C', 't'], ['R', 'h'], ['T', 'm'], ['y', 'x']]);

    const s = isPlus ? '+' : '-';        // sign in the equation
    const undo = isPlus ? '-' : '+';     // sign that undoes it
    const undoing = isPlus ? 'subtracting' : 'adding';
    const repeating = isPlus ? 'adding' : 'subtracting';
    const prep = (verb: string) => (verb === 'adding' ? 'to' : 'from');

    const equation = `${P} = ${a}${n} ${s} ${b}`;
    const solution = `\\dfrac{${P} ${undo} ${b}}{${a}}`;

    // One slip each
    const wrongSign = `\\dfrac{${P} ${s} ${b}}{${a}}`;
    const onlyPDivided = `\\dfrac{${P}}{${a}} ${undo} ${b}`;
    const multiplied = `${a}(${P} ${undo} ${b})`;

    const optionsData = [
      { text: `$${solution}$`, isCorrect: true, reason: '' },
      { text: `$${wrongSign}$`, isCorrect: false, reason: `$${wrongSign}$ is the result of ${repeating} $${b}$ ${prep(repeating)} both sides instead of ${undoing} $${b}$` },
      { text: `$${onlyPDivided}$`, isCorrect: false, reason: `$${onlyPDivided}$ is the result of dividing $${P}$ by $${a}$ but not dividing $${b}$ by $${a}$` },
      { text: `$${multiplied}$`, isCorrect: false, reason: `$${multiplied}$ is the result of multiplying $${P} ${undo} ${b}$ by $${a}$ instead of dividing it by $${a}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);
    const Undoing = isPlus ? 'Subtracting' : 'Adding';

    return {
      questionText: `The equation $${equation}$ gives the value of $${P}$ in terms of $${n}$. Which of the following gives the value of $${n}$ in terms of $${P}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. To write $${n}$ in terms of $${P}$, solve the equation for $${n}$. ${Undoing} $${b}$ ${prep(undoing)} both sides of $${equation}$ gives $${P} ${undo} ${b} = ${a}${n}$. Dividing both sides by $${a}$ gives $${solution} = ${n}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
