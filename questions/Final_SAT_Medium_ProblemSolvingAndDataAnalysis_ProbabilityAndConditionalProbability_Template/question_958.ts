import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 958
 *
 * FIXES:
 * - Changed \\\\frac to \\frac
 * - Updated table styling
 * - Fixed issue where plain text was being latexed in the explanation
 *
 * FIXES (this pass):
 * - "shown in the table above" -> "The table shows".
 * - Wrong choices had no reasons; each now says how far its count is from the target,
 *   and the type a student would pick by reading the Total column is called out.
 * - The target was rounded ("approximately 61"); now the column total is a multiple
 *   of the denominator so the target is exact.
 * - It always asked about females and 1/3 (so the answer was nearly always
 *   Chinstrap or Gentoo); now it asks about females or males, and 1/3 or 1/4.
 */

export const generator_958 = {
  metadata: {
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const names = ['Chinstrap', 'Emperor', 'Gentoo', 'Macaroni'];
    const gender = getRandomInt(0, 1) === 0 ? 'female' : 'male';
    const k = getRandomInt(3, 4);

    let male: number[] = [], female: number[] = [];
    let col: number[] = [], colTotal = 0, target = 0;
    let order: number[] = [];
    let tries = 0;
    do {
      tries++;
      // Emperor penguins are kept in smaller numbers; the others vary widely.
      male = names.map(n => n === 'Emperor' ? getRandomInt(6, 30) : getRandomInt(25, 65));
      female = names.map(n => n === 'Emperor' ? getRandomInt(6, 30) : getRandomInt(25, 65));
      col = gender === 'female' ? female : male;
      colTotal = col.reduce((a, b) => a + b, 0);
      target = colTotal / k;
      order = [0, 1, 2, 3].sort((a, b) => Math.abs(col[a] - target) - Math.abs(col[b] - target));
    } while (
      tries < 500 &&
      (colTotal % k !== 0 ||
        Math.abs(col[order[1]] - target) - Math.abs(col[order[0]] - target) < 2)
    );

    const totals = names.map((_, i) => male[i] + female[i]);
    const maleTotal = male.reduce((a, b) => a + b, 0);
    const femaleTotal = female.reduce((a, b) => a + b, 0);
    const grand = maleTotal + femaleTotal;

    const ci = order[0];
    const dc = Math.abs(col[ci] - target);
    // The slip of reading the Total column: the type whose total is closest to 1/k of all penguins.
    const slip = [0, 1, 2, 3].sort((a, b) => Math.abs(totals[a] - grand / k) - Math.abs(totals[b] - grand / k))[0];

    const fracTex = `$\\frac{1}{${k}}$`;
    const reasonFor = (i: number): string => {
      const d = Math.abs(col[i] - target);
      const base = `${names[i]} has ${col[i]} ${gender} penguins, which is ${d} away from ${target}, while ${names[ci]} has ${col[ci]}, which is ${dc === 0 ? `exactly ${target}` : `only ${dc} away`}`;
      if (i === slip) {
        return `${base}, and ${names[i]} is what a student gets by using the Total column instead of the ${gender === 'female' ? 'Female' : 'Male'} column, since its total of ${totals[i]} penguins is the closest to ${fracTex} of all ${grand} penguins`;
      }
      return base;
    };

    const td = 'border: 1px solid currentColor; padding: 8px;';
    const rows = names.map((n, i) => `    <tr>
      <td style="${td}">${n}</td>
      <td style="${td}">${male[i]}</td>
      <td style="${td}">${female[i]}</td>
      <td style="${td}">${totals[i]}</td>
    </tr>`).join('\n');
    const tableCode = `<table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent; width: 100%; max-width: 450px;">
  <thead>
    <tr>
      <th style="${td}">Type of penguin</th>
      <th style="${td}">Male</th>
      <th style="${td}">Female</th>
      <th style="${td}">Total</th>
    </tr>
  </thead>
  <tbody>
${rows}
    <tr>
      <td style="${td}">Total</td>
      <td style="${td}">${maleTotal}</td>
      <td style="${td}">${femaleTotal}</td>
      <td style="${td}">${grand}</td>
    </tr>
  </tbody>
</table>`;

    const optionsData = names.map((n, i) => ({
      text: n,
      isCorrect: i === ci,
      reason: i === ci ? '' : reasonFor(i)
    }));

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);
    const closeness = dc === 0 ? 'exactly that number' : `${dc} away from ${target}`;

    return {
      questionText: `The table shows the number of penguins in a zoo exhibit, sorted by gender and type of penguin. Which type of penguin has a ${gender} population that is the closest to being ${fracTex} of the total ${gender} penguin population in the exhibit?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: names[ci],
      explanation: `Choice ${correctLetter} is correct. The table shows ${colTotal} ${gender} penguins in all, and ${fracTex} of ${colTotal} is $\\frac{${colTotal}}{${k}} = ${target}$. ${names[ci]} has ${col[ci]} ${gender} penguins, which is ${closeness}, closer than any other type. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
