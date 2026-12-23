import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 962
 *
 * FIXES:
 * - Changed \\\\frac to \\frac
 * - Updated table styling
 * - Added local gcd function
 *
 * FIXES (this pass):
 * - The reduced answer was often too long to type (e.g. 37/119, whose decimal
 *   0.3109... does not fit either). Draws now redraw until the reduced fraction has
 *   at most 5 characters.
 * - The explanation printed "29/98 = 29/98" when the fraction did not reduce; the
 *   reduction step now appears only when it changes the fraction.
 * - It always asked for a red tile; now it asks for a tile of one color, a tile of
 *   one shape, or a tile of one color and shape.
 */

const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

export const generator_962 = {
  metadata: {
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const colors = ['red', 'blue', 'yellow'];
    const shapes = ['square', 'pentagon'];

    let cells: number[][] = [];
    let rowT: number[] = [], colT: number[] = [], total = 0;
    let favorable = 0;
    let event = '';
    let countText = '';
    let num = 0, den = 0;
    let tries = 0;
    do {
      tries++;
      // rows: shapes [square, pentagon]; columns: colors [red, blue, yellow]
      cells = [
        [getRandomInt(8, 15), getRandomInt(15, 25), getRandomInt(20, 30)],
        [getRandomInt(15, 25), getRandomInt(8, 15), getRandomInt(12, 20)]
      ];
      rowT = cells.map(row => row.reduce((s, x) => s + x, 0));
      colT = [0, 1, 2].map(j => cells[0][j] + cells[1][j]);
      total = rowT[0] + rowT[1];

      const mode = getRandomInt(0, 2);
      if (mode === 0) {
        const j = getRandomInt(0, 2);
        favorable = colT[j];
        event = `a ${colors[j]} tile`;
        countText = `the Total row shows ${favorable} ${colors[j]} tiles`;
      } else if (mode === 1) {
        const i = getRandomInt(0, 1);
        favorable = rowT[i];
        event = `a tile that is a ${shapes[i]}`;
        countText = `the Total column shows ${favorable} tiles that are ${shapes[i]}s`;
      } else {
        const i = getRandomInt(0, 1);
        const j = getRandomInt(0, 2);
        favorable = cells[i][j];
        event = `a ${colors[j]} ${shapes[i]}`;
        countText = `the table shows ${favorable} tiles that are ${colors[j]} ${shapes[i]}s`;
      }
      const g = gcd(favorable, total);
      num = favorable / g;
      den = total / g;
    } while (tries < 5000 && `${num}/${den}`.length > 5);

    const reducedStep = num !== favorable ? ` = \\frac{${num}}{${den}}` : '';

    const td = 'border: 1px solid currentColor; padding: 8px;';
    const tableCode = `<table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent; width: 100%; max-width: 500px;">
  <thead>
    <tr>
      <th style="${td}">Shape</th>
      <th style="${td}">Red</th>
      <th style="${td}">Blue</th>
      <th style="${td}">Yellow</th>
      <th style="${td}">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="${td}">Square</td>
      <td style="${td}">${cells[0][0]}</td>
      <td style="${td}">${cells[0][1]}</td>
      <td style="${td}">${cells[0][2]}</td>
      <td style="${td}">${rowT[0]}</td>
    </tr>
    <tr>
      <td style="${td}">Pentagon</td>
      <td style="${td}">${cells[1][0]}</td>
      <td style="${td}">${cells[1][1]}</td>
      <td style="${td}">${cells[1][2]}</td>
      <td style="${td}">${rowT[1]}</td>
    </tr>
    <tr>
      <td style="${td}">Total</td>
      <td style="${td}">${colT[0]}</td>
      <td style="${td}">${colT[1]}</td>
      <td style="${td}">${colT[2]}</td>
      <td style="${td}">${total}</td>
    </tr>
  </tbody>
</table>`;

    return {
      questionText: `The table summarizes the distribution of color and shape for tiles of equal area. If one of these tiles is selected at random, what is the probability of selecting ${event}? (Express your answer as a decimal or fraction, not as a percent.)`,
      figureCode: tableCode,
      options: [],
      correctAnswer: `${num}/${den}`,
      explanation: `The correct answer is $\\frac{${num}}{${den}}$. There are ${total} tiles in all, and ${countText}. Since each tile is equally likely to be selected, the probability is $\\frac{${favorable}}{${total}}${reducedStep}$.`
    };
  }
};
