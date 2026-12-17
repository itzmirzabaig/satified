import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 548
 *
 * ORIGINAL ANALYSIS:
 * - Type: Exponential decay table matching
 * - Number ranges: Initial 5, halving each step
 * - Difficulty: Medium - identifying exponential decay pattern
 *
 * Fixed: the stem said "table above"; the base was always 2; two wrong choices
 * shared the reason "represents growth, not decay" and no reason named a value.
 * Now the base is 2, 4 or 5 (terminating decimals only), and the wrong choices
 * are three real slips (positive exponent, exponent shifted by 1, a linear model
 * fitted to the first two rows), each with the value it gets wrong.
 */

// Exact for these values (denominators are powers of 2 and 5); strips float noise.
const fmt = (v: number): string => String(parseFloat(v.toFixed(6)));

export const generator_548 = {
  metadata: {
    id: "548",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const b = getRandomElement([2, 4, 5]);
    let a: number;
    if (b === 2) a = getRandomInt(3, 8) * 2 - 1;              // odd 5 to 15
    else if (b === 4) a = 4 * getRandomInt(2, 5);              // 8 to 20
    else a = getRandomElement([2, 3, 4, 6, 7, 8, 9]);          // not a multiple of 5
    const f = (x: number) => a / Math.pow(b, x);
    const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const rows = [0, 1, 2, 3].map(x => `<tr><td style="${cell}">${x}</td><td style="${cell}">${fmt(f(x))}</td></tr>`).join('');
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;"><thead><tr><th style="border: 1px solid currentColor; padding: 8px;">$x$</th><th style="border: 1px solid currentColor; padding: 8px;">$f(x)$</th></tr></thead><tbody>${rows}</tbody></table>`;

    const questionText = `The table gives the values of the function $f$ for some values of $x$. Which of the following equations could define $f$?`;

    const correctAnswer = `$f(x)=${a}\\left(${b}^{-x}\\right)$`;
    // Linear model through the first two rows: slope f(1) - f(0).
    const d = a - f(1);
    const lin2 = a - 2 * d;

    const optionsData = [
      { text: `$f(x)=${a}\\left(${b}^{x}\\right)$`, isCorrect: false, reason: `this equation gives $f(1)=${a * b}$, not $${fmt(f(1))}$, since a positive exponent multiplies by $${b}$ each time $x$ increases by 1 instead of dividing by $${b}$` },
      { text: `$f(x)=${a}\\left(${b}^{-(x+1)}\\right)$`, isCorrect: false, reason: `this equation gives $f(0)=${fmt(f(1))}$, not $${a}$, since the extra 1 in the exponent divides by $${b}$ one more time than the table does` },
      { text: `$f(x)=${a}-${fmt(d)}x$`, isCorrect: false, reason: `this linear equation fits only the first two rows; it gives $f(2)=${fmt(lin2)}$, not $${fmt(f(2))}$, since the table's values are divided by $${b}$ each time rather than decreased by the same amount` },
      { text: correctAnswer, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. In the table, each time $x$ increases by 1, $f(x)$ is divided by $${b}$: $${a}\\div ${b}=${fmt(f(1))}$, $${fmt(f(1))}\\div ${b}=${fmt(f(2))}$ and $${fmt(f(2))}\\div ${b}=${fmt(f(3))}$. So $f$ starts at $${a}$ when $x=0$ and is multiplied by $${b}^{-1}$ for each increase of 1 in $x$, which gives $f(x)=${a}\\left(${b}^{-x}\\right)$. Checking: $f(0)=${a}\\left(${b}^{0}\\right)=${a}$, $f(1)=${a}\\left(${b}^{-1}\\right)=\\frac{${a}}{${b}}=${fmt(f(1))}$ and $f(3)=${a}\\left(${b}^{-3}\\right)=\\frac{${a}}{${Math.pow(b, 3)}}=${fmt(f(3))}$, which match the table. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};
