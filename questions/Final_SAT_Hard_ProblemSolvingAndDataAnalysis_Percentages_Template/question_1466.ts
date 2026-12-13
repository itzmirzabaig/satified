import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1466
 * 
 * ANALYSIS:
 * - Context: Chained Percentages.
 * - Given: 
 *   - a is X% of b.
 *   - b is Y% of c.
 * - Find: a is what percent of c?
 * - Logic: 
 *   a = (X/100) * b
 *   b = (Y/100) * c
 *   a = (X/100) * (Y/100) * c
 *   Percentage = (X*Y)/100.
 */

export const generator_1466 = {
  metadata: {
    id: "1466",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // 1. Math Setup
    // a = (pct1/100) * b
    // b = (pct2/100) * c
    // a = (pct1/100) * (pct2/100) * c = (pct1 * pct2 / 10000) * c
    // Percent = (pct1 * pct2) / 100
    //
    // The distractors are derived from pct1/pct2, so for some draws one of them can
    // land exactly on the correct value (e.g. pct1=150, pct2=60 gives finalPct = 90
    // and the subtraction distractor pct1 - pct2 = 90 — a duplicated option). Redraw
    // with a bounded loop until all four option values are numerically distinct.
    //
    // Before: the wrong choices were pct1 - pct2 (no real slip) and Math.round(finalPct / 10)
    // (a rounded "decimal error"), none of them had a reason, and the explanation used
    // markdown (**bold**, numbered list) with \times outside math. Now every wrong choice is a
    // real slip with its reason, and the explanation is plain sentences with math in $...$.
    let pct1 = 0, pct2 = 0, P = 0, finalPct = 0, sum = 0, decPct = 0;
    const draw = () => {
      pct1 = getRandomInt(120, 250); // e.g. 230%
      pct2 = getRandomInt(20, 80);   // e.g. 60%
      P = pct1 * pct2;               // product of the percent numbers
      finalPct = P / 100;            // correct percent
      sum = pct1 + pct2;             // slip: added the percents
      decPct = P / 10000;            // slip: left the decimal product unconverted
    };
    draw();
    let guard = 0;
    while (new Set([finalPct, sum, P, decPct]).size < 4 && guard++ < 50) draw();

    const d1 = pct1 / 100;
    const d2 = pct2 / 100;
    const fmtMath = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    const optionsData = [
      { text: `${finalPct}%`, isCorrect: true, reason: '' },
      { text: `${sum}%`, isCorrect: false, reason: `${sum}% is the sum of ${pct1}% and ${pct2}%; taking a percent of a percent multiplies the two, it does not add them` },
      { text: `${P.toLocaleString('en-US')}%`, isCorrect: false, reason: `${P.toLocaleString('en-US')}% is the product $${pct1} \\times ${pct2} = ${fmtMath(P)}$ of the percent numbers themselves, without first writing each percent as a decimal` },
      { text: `${decPct}%`, isCorrect: false, reason: `${decPct}% is the decimal ${decPct} with a percent sign attached; that decimal still has to be multiplied by 100 to become a percent` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `If $a$ is ${pct1}% of $b$, and $b$ is ${pct2}% of $c$, then $a$ is what percent of $c$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $a$ is ${pct1}% of $b$, $a = \\frac{${pct1}}{100}b = ${d1}b$. Since $b$ is ${pct2}% of $c$, $b = \\frac{${pct2}}{100}c = ${d2}c$. Substituting the second equation into the first gives $a = ${d1}(${d2}c) = ${decPct === 1 ? '' : decPct}c$. Multiplying ${decPct} by 100 converts it to a percent, so $a$ is ${finalPct}% of $c$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
