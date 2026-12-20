import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 751
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [constant value: 39 (double digit)]
 * - Difficulty factors: [Understanding constant functions]
 * - Distractor patterns: [A = all zeros, C = linear pattern, D = decreasing pattern]
 * - Constraints: [None - conceptual]
 * - Question type: [Text→Multiple Choice with Tables in options]
 * - Figure generation: [Tables in options only]
 */

export const generator_751 = {
  metadata: {
    id: "751",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed (Q1222): the stem said "For the given linear function" with nothing given before it;
  // the reasons were joined with ";" instead of "because" and named no values; two wrong tables
  // (all zeros, and a made up decreasing pattern) were no real slips; the table entries were not
  // typeset; and x was always 0, 1, 2 with the same function name. Now the x values, the constant
  // and the function name vary, and each wrong table is a real slip: reading f(x) = c as cx, as
  // x + c, or putting c in the x column.
  generate: (): QuestionData => {
    const fn = getRandomElement(['f', 'g', 'h']);
    const c = getRandomInt(20, 80);
    const step = getRandomInt(1, 3);
    const x1 = getRandomInt(-2, 3);
    const xs = [x1, x1 + step, x1 + 2 * step];

    const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const table = (xCol: number[], yCol: number[]) =>
      `<table style="border-collapse: collapse; margin: 10px auto;"><thead><tr><th style="${cell}">$x$</th><th style="${cell}">$${fn}(x)$</th></tr></thead><tbody>` +
      xCol.map((x, i) => `<tr><td style="${cell}">$${x}$</td><td style="${cell}">$${yCol[i]}$</td></tr>`).join('') +
      `</tbody></table>`;

    // An x value that shows each slip clearly (cx = c when x = 1; x + c = c when x = 0).
    const xTimes = xs.find(x => x !== 0 && x !== 1)!;
    const xPlus = xs.find(x => x !== 0)!;

    const optionsData = [
      { text: table(xs, xs.map(() => c)), isCorrect: true, reason: '' },
      { text: table(xs, xs.map(x => c * x)), isCorrect: false,
        reason: `each value of $${fn}(x)$ in this table is $${c}$ times $x$, which matches $${fn}(x) = ${c}x$; for example, it gives $${fn}(${xTimes}) = ${c * xTimes}$ instead of $${c}$` },
      { text: table(xs, xs.map(x => x + c)), isCorrect: false,
        reason: `each value of $${fn}(x)$ in this table is $${c}$ more than $x$, which matches $${fn}(x) = x + ${c}$; for example, it gives $${fn}(${xPlus}) = ${xPlus + c}$ instead of $${c}$` },
      { text: table(xs.map(() => c), xs), isCorrect: false,
        reason: `this table puts $${c}$ in the $x$ column instead of the $${fn}(x)$ column; every value of $x$ being $${c}$ describes the vertical line $x = ${c}$, not the function $${fn}(x) = ${c}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The linear function $${fn}$ is defined by $${fn}(x) = ${c}$. Which table gives three values of $x$ and their corresponding values of $${fn}(x)$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $${fn}(x) = ${c}$ does not depend on $x$, the output is $${c}$ for every input. So $${fn}(${xs[0]}) = ${c}$, $${fn}(${xs[1]}) = ${c}$, and $${fn}(${xs[2]}) = ${c}$, and only one table shows $${c}$ as every value of $${fn}(x)$ for these values of $x$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
