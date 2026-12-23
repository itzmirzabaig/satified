import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 961
 *
 * Two-way table (coat color x eye color) of Himalayan kittens. Asks for a
 * conditional fraction such as: of the kittens with a chocolate coat, what fraction
 * have deep blue eyes? Fractions are shown unsimplified, straight from the table,
 * for every choice alike.
 *
 * FIXES (this pass):
 * - "summarized in the table above" -> "The table summarizes".
 * - Hyphenated "chocolate-colored" and "Cream-tortoiseshell" -> "with a chocolate
 *   coat" and "Cream tortoiseshell".
 * - The explanation had no reasons for the wrong choices; each is now a real slip
 *   (ignored the condition, reversed the condition, wrong category, wrong group)
 *   with a reason naming its values.
 * - It always asked chocolate coat -> deep blue eyes; now the condition is either a
 *   coat color or an eye color and the target is either category of the other.
 */

export const generator_961 = {
  metadata: {
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const coatLabel = ['Cream tortoiseshell', 'Chocolate'];
    const coatPhrase = ['a cream tortoiseshell coat', 'a chocolate coat'];
    const eyeLabel = ['Deep blue', 'Light brown'];
    const eyePhrase = ['deep blue eyes', 'light brown eyes'];

    let cells: number[][] = [];
    let rowT: number[] = [], colT: number[] = [], total = 0;
    let axis: 'row' | 'col' = 'row';
    let r = 0, c = 0;
    let condTotal = 0;
    let pool: { num: number; den: number; reason: string }[] = [];

    let tries = 0;
    do {
      tries++;
      // rows: coat [cream tortoiseshell, chocolate]; columns: eyes [deep blue, light brown]
      cells = [
        [getRandomInt(12, 20), getRandomInt(12, 20)],
        [getRandomInt(8, 16), getRandomInt(3, 8)]
      ];
      rowT = [cells[0][0] + cells[0][1], cells[1][0] + cells[1][1]];
      colT = [cells[0][0] + cells[1][0], cells[0][1] + cells[1][1]];
      total = rowT[0] + rowT[1];
      axis = getRandomInt(0, 1) === 0 ? 'row' : 'col';
      r = getRandomInt(0, 1);
      c = getRandomInt(0, 1);
      const cell = cells[r][c];
      const cellDesc = `kittens with ${coatPhrase[r]} and ${eyePhrase[c]}`;

      if (axis === 'row') {
        // Condition: a coat color. Target: an eye color.
        condTotal = rowT[r];
        pool = [
          { num: cell, den: total, reason: `divides the ${cell} ${cellDesc} by all ${total} kittens instead of by the ${rowT[r]} kittens with ${coatPhrase[r]}` },
          { num: cell, den: colT[c], reason: `divides the ${cell} ${cellDesc} by the ${colT[c]} kittens with ${eyePhrase[c]}, which reverses the condition` },
          { num: cells[r][1 - c], den: rowT[r], reason: `is the fraction of the ${rowT[r]} kittens with ${coatPhrase[r]} that have ${eyePhrase[1 - c]}, not ${eyePhrase[c]}` },
          { num: cells[1 - r][c], den: rowT[1 - r], reason: `is the fraction of the ${rowT[1 - r]} kittens with ${coatPhrase[1 - r]} that have ${eyePhrase[c]}, which uses the wrong row of the table` }
        ];
      } else {
        // Condition: an eye color. Target: a coat color.
        condTotal = colT[c];
        pool = [
          { num: cell, den: total, reason: `divides the ${cell} ${cellDesc} by all ${total} kittens instead of by the ${colT[c]} kittens with ${eyePhrase[c]}` },
          { num: cell, den: rowT[r], reason: `divides the ${cell} ${cellDesc} by the ${rowT[r]} kittens with ${coatPhrase[r]}, which reverses the condition` },
          { num: cells[1 - r][c], den: colT[c], reason: `is the fraction of the ${colT[c]} kittens with ${eyePhrase[c]} that have ${coatPhrase[1 - r]}, not ${coatPhrase[r]}` },
          { num: cells[r][1 - c], den: colT[1 - c], reason: `is the fraction of the ${colT[1 - c]} kittens with ${eyePhrase[1 - c]} that have ${coatPhrase[r]}, which uses the wrong column of the table` }
        ];
      }
      pool = shuffle(pool).slice(0, 3);
    } while (
      tries < 200 &&
      new Set([cells[r][c] / condTotal, ...pool.map(p => p.num / p.den)]).size !== 4
    );

    const cell = cells[r][c];
    const fracTex = (n: number, d: number) => `$\\frac{${n}}{${d}}$`;
    const correctText = fracTex(cell, condTotal);

    const td = 'border: 1px solid currentColor; padding: 8px;';
    const tableCode = `<table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent; width: 100%; max-width: 450px;">
  <thead>
    <tr>
      <th style="${td}">Coat color</th>
      <th style="${td}">${eyeLabel[0]}</th>
      <th style="${td}">${eyeLabel[1]}</th>
      <th style="${td}">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="${td}">${coatLabel[0]}</td>
      <td style="${td}">${cells[0][0]}</td>
      <td style="${td}">${cells[0][1]}</td>
      <td style="${td}">${rowT[0]}</td>
    </tr>
    <tr>
      <td style="${td}">${coatLabel[1]}</td>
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
      { text: correctText, isCorrect: true, reason: '' },
      ...pool.map(p => ({ text: fracTex(p.num, p.den), isCorrect: false, reason: `${fracTex(p.num, p.den)} ${p.reason}` }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const ask = axis === 'row'
      ? `What fraction of the kittens with ${coatPhrase[r]} have ${eyePhrase[c]}?`
      : `What fraction of the kittens with ${eyePhrase[c]} have ${coatPhrase[r]}?`;
    const groupText = axis === 'row'
      ? `${rowT[r]} kittens with ${coatPhrase[r]}`
      : `${colT[c]} kittens with ${eyePhrase[c]}`;
    const targetText = axis === 'row' ? `have ${eyePhrase[c]}` : `have ${coatPhrase[r]}`;

    return {
      questionText: `Data on the coat color and eye color of ${total} Himalayan kittens available for adoption were collected. The table summarizes the data. ${ask}`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctLetter} is correct. The table shows ${groupText}, and ${cell} of them ${targetText}. Therefore, the fraction is ${correctText}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
