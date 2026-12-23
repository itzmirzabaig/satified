import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 959
 *
 * Simple (joint) probability from a two-way frequency table of cars by type
 * (nonhybrid or hybrid) and price (no more than $25,000 or greater than $25,000).
 *
 * FIXES (earlier):
 * - Currency escaped as \$ everywhere it is user-visible (stem, explanation, table).
 * - correctAnswer exactly equals the correct option string (with $...$).
 *
 * FIXES (this pass):
 * - "The table above shows" -> "The table shows".
 * - The explanation printed "2/13 = 2/13" when the fraction did not reduce; the
 *   reduction step now appears only when it changes the fraction.
 * - Reasons now name their values, and "low-priced" (hyphenated) is gone.
 * - It always asked for a hybrid priced at no more than $25,000; now the asked cell
 *   is any of the four type and price combinations.
 */

const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

// Reduced-fraction TeX plus a numeric value for collision checks.
const frac = (num: number, den: number): { tex: string; value: number } => {
  const g = gcd(Math.abs(num), Math.abs(den)) || 1;
  return { tex: `$\\frac{${num / g}}{${den / g}}$`, value: num / den };
};

export const generator_959 = {
  metadata: {
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const typeSing = ['nonhybrid car', 'hybrid car'];
    const typePl = ['nonhybrid cars', 'hybrid cars'];
    const priceText = ['priced at no more than \\$25,000', 'priced greater than \\$25,000'];

    let cells: number[][] = [];
    let rowT: number[] = [], colT: number[] = [], total = 0;
    let r = 0, c = 0;
    let correct = frac(0, 1);
    let pool: { f: { tex: string; value: number }; reason: string }[] = [];

    let tries = 0;
    do {
      tries++;
      // rows: [nonhybrid, hybrid]; columns: [no more than $25,000, greater than $25,000]
      cells = [
        [getRandomInt(3, 7), getRandomInt(2, 5)],
        [getRandomInt(2, 4), getRandomInt(2, 5)] // every cell at least 2, so no "1 cars"
      ];
      rowT = [cells[0][0] + cells[0][1], cells[1][0] + cells[1][1]];
      colT = [cells[0][0] + cells[1][0], cells[0][1] + cells[1][1]];
      total = rowT[0] + rowT[1];
      r = getRandomInt(0, 1);
      c = getRandomInt(0, 1);
      const cell = cells[r][c];

      correct = frac(cell, total);
      const fRow = frac(rowT[r], total);
      const fCondRow = frac(cell, rowT[r]);
      const fCondCol = frac(cell, colT[c]);
      const fOtherRow = frac(cells[1 - r][c], total);
      pool = shuffle([
        { f: fRow, reason: `${fRow.tex} counts all ${rowT[r]} ${typePl[r]}, not just the ${cell} ${priceText[c]}` },
        { f: fCondRow, reason: `${fCondRow.tex} divides the ${cell} cars by the ${rowT[r]} ${typePl[r]} instead of by all ${total} cars, which is the probability that a ${typeSing[r]} is ${priceText[c]}` },
        { f: fCondCol, reason: `${fCondCol.tex} divides the ${cell} cars by the ${colT[c]} cars ${priceText[c]} instead of by all ${total} cars` },
        { f: fOtherRow, reason: `${fOtherRow.tex} uses the ${cells[1 - r][c]} ${typePl[1 - r]} ${priceText[c]}, which is the wrong row of the table` }
      ]).slice(0, 3);
    } while (
      tries < 200 &&
      new Set([correct.value, ...pool.map(p => p.f.value)]).size !== 4
    );

    const cell = cells[r][c];
    const g = gcd(cell, total);
    const reducedStep = g > 1 ? ` = \\frac{${cell / g}}{${total / g}}` : '';

    const td = 'border: 1px solid currentColor; padding: 8px;';
    const tableCode = `<table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent; width: 100%; max-width: 500px;">
  <thead>
    <tr>
      <th style="${td}">Type of car</th>
      <th style="${td}">Priced at no more than \\$25,000</th>
      <th style="${td}">Priced greater than \\$25,000</th>
      <th style="${td}">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="${td}">Nonhybrid</td>
      <td style="${td}">${cells[0][0]}</td>
      <td style="${td}">${cells[0][1]}</td>
      <td style="${td}">${rowT[0]}</td>
    </tr>
    <tr>
      <td style="${td}">Hybrid</td>
      <td style="${td}">${cells[1][0]}</td>
      <td style="${td}">${cells[1][1]}</td>
      <td style="${td}">${rowT[1]}</td>
    </tr>
    <tr>
      <td style="${td}">Total</td>
      <td style="${td}">${colT[0]}</td>
      <td style="${td}">${colT[1]}</td>
      <td style="${td}">${total}</td>
    </tr>
  </tbody>
</table>`;

    const optionsData = [
      { text: correct.tex, isCorrect: true, reason: '' },
      ...pool.map(p => ({ text: p.f.tex, isCorrect: false, reason: p.reason }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The table shows information about ${total} cars listed for sale on an auto dealership's website. If one of the cars listed for sale is selected at random, what is the probability that the car selected will be a ${typeSing[r]} ${priceText[c]}?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correct.tex,
      explanation: `Choice ${correctLetter} is correct. The car is selected from all ${total} cars, and the table shows that ${cell} of them are ${typePl[r]} ${priceText[c]}. So the probability is $\\frac{${cell}}{${total}}${reducedStep}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
