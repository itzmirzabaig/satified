import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

export const generator_617 = {
  metadata: {
    id: "617",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the base was always a unit fraction, so the answer was always (1/n)^x; the choice
    // -n^x needed two slips at once; the explanation showed an exponent of 1, (b)^1; the table
    // printed -1 with a hyphen; and one reason had a semicolon.
    // Now the base is n or 1/n, and each wrong choice is one slip in reading the table: the
    // reciprocal base, the value at x = 2 used as the base, or the first value in the table
    // used as the coefficient. The four are different functions for every n >= 2.
    const n = getRandomInt(2, 6);
    const growth = getRandomInt(0, 1) === 1;

    const whole = (k: number) => ({ tex: `${k}`, pow: `${k}^x` });
    const unit = (k: number) => ({ tex: `\\frac{1}{${k}}`, pow: `\\left(\\frac{1}{${k}}\\right)^x` });
    const b = growth ? whole(n) : unit(n);            // g(1), the base
    const recip = growth ? unit(n) : whole(n);        // g(-1), the reciprocal of the base
    const bSq = growth ? whole(n * n) : unit(n * n);  // g(2)
    const paren = growth ? `(${n})^x` : b.pow;

    const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const rows = [['-1', recip.tex], ['0', '1'], ['1', b.tex], ['2', bSq.tex]];
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;"><thead><tr><th style="${cell}">$x$</th><th style="${cell}">$g(x)$</th></tr></thead><tbody>` +
      rows.map(([x, y]) => `<tr><td style="${cell}">$${x}$</td><td style="${cell}">$${y}$</td></tr>`).join('') +
      `</tbody></table>`;

    const questionText = `For the exponential function $g$, the table shows four values of $x$ and their corresponding values of $g(x)$. Which equation defines $g$?`;

    const eqRight = `g(x) = ${b.pow}`;
    const eqRecip = `g(x) = ${recip.pow}`;
    const eqSquare = `g(x) = ${bSq.pow}`;
    const eqFirst = `g(x) = ${recip.tex}${paren}`;

    const optionsData = [
      { text: `$${eqRight}$`, isCorrect: true, reason: '' },
      { text: `$${eqRecip}$`, isCorrect: false, reason: `$${eqRecip}$ uses $${recip.tex}$, the reciprocal of the base, and gives $g(1) = ${recip.tex}$, but the table shows $g(1) = ${b.tex}$` },
      { text: `$${eqSquare}$`, isCorrect: false, reason: `$${eqSquare}$ uses the value of $g(2)$ as the base and gives $g(1) = ${bSq.tex}$, but the table shows $g(1) = ${b.tex}$` },
      { text: `$${eqFirst}$`, isCorrect: false, reason: `$${eqFirst}$ uses the first value in the table, $g(-1) = ${recip.tex}$, as the coefficient and gives $g(0) = ${recip.tex}$, but the table shows $g(0) = 1$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Since $g$ is exponential, an equation defining $g$ can be written in the form $g(x) = a(b)^x$, where $a$ and $b$ are constants. The table shows that $g(0) = 1$. Substituting $x = 0$ gives $g(0) = a(b)^0 = a$, so $a = 1$ and the equation becomes $g(x) = b^x$. The table also shows that $g(1) = ${b.tex}$. Substituting $x = 1$ gives $g(1) = b$, so $b = ${b.tex}$. Therefore, $${eqRight}$. As a check, this equation also gives $g(-1) = ${recip.tex}$ and $g(2) = ${bSq.tex}$, which match the table. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
