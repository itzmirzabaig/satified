import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 957
 *
 * Conditional probability from a two-way frequency table (weekday or weekend day
 * by rain or no rain).
 *
 * FIXES (earlier):
 * - Removed personal name ("Anka") -> generic student role with "they".
 * - correctAnswer exactly equals the correct option string (with $...$).
 *
 * FIXES (this pass):
 * - The row totals contradicted the stem: 12 weeks has 60 weekdays and 24 weekend
 *   days, but the table showed e.g. 61 and 28. Now the rows add to 5 x weeks and
 *   2 x weeks exactly.
 * - "the table below" -> "The table summarizes".
 * - Wrong choices had no per choice reasons; now each is a real slip (ignored the
 *   condition, used the marginal total, used the other group, reversed the
 *   condition) with a reason naming its values.
 * - It always asked P(weekend | no rain); now the condition is a random row or
 *   column and the target is a random category of the other variable.
 */

const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

// Reduced-fraction TeX plus a numeric value for collision checks.
const frac = (num: number, den: number): { tex: string; value: number } => {
  const g = gcd(Math.abs(num), Math.abs(den)) || 1;
  return { tex: `$\\frac{${num / g}}{${den / g}}$`, value: num / den };
};

export const generator_957 = {
  metadata: {
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const rowSing = ['weekday', 'weekend day'];
    const rowPl = ['weekdays', 'weekend days'];
    const colWord = ['rain', 'no rain'];

    let weeks = 0;
    let cells: number[][] = [];
    let rowT: number[] = [], colT: number[] = [], grand = 0;
    let axis: 'col' | 'row' = 'col';
    let r = 0, c = 0;
    let correct = frac(0, 1);
    let pool: { f: { tex: string; value: number }; reason: string }[] = [];
    let condTotal = 0, condGroup = '', targetPred = '';

    let tries = 0;
    do {
      tries++;
      weeks = getRandomInt(10, 14);
      const wd = 5 * weeks, we = 2 * weeks;
      const wdRain = getRandomInt(Math.round(0.15 * wd), Math.round(0.35 * wd));
      const weRain = getRandomInt(Math.round(0.2 * we), Math.round(0.45 * we));
      cells = [[wdRain, wd - wdRain], [weRain, we - weRain]];
      rowT = [wd, we];
      colT = [wdRain + weRain, wd - wdRain + we - weRain];
      grand = wd + we;

      axis = getRandomInt(0, 1) === 0 ? 'col' : 'row';
      r = getRandomInt(0, 1);
      c = getRandomInt(0, 1);
      const cell = cells[r][c];
      const cellDesc = `${rowPl[r]} with ${colWord[c]}`;

      let targetTotal: number, targetGroup: string, other: number, otherDesc: string, wrongPred: string;
      if (axis === 'col') {
        // Condition: a column (rain / no rain). Target: a row (weekday / weekend day).
        condTotal = colT[c];
        condGroup = `days with ${colWord[c]}`;
        targetPred = `was a ${rowSing[r]}`;
        targetTotal = rowT[r];
        targetGroup = rowPl[r];
        other = cells[1 - r][c];
        otherDesc = `${rowPl[1 - r]} with ${colWord[c]}`;
        wrongPred = `was a ${rowSing[1 - r]}`;
      } else {
        // Condition: a row. Target: a column.
        condTotal = rowT[r];
        condGroup = rowPl[r];
        targetPred = `had ${colWord[c]}`;
        targetTotal = colT[c];
        targetGroup = `days with ${colWord[c]}`;
        other = cells[r][1 - c];
        otherDesc = `${rowPl[r]} with ${colWord[1 - c]}`;
        wrongPred = `had ${colWord[1 - c]}`;
      }

      correct = frac(cell, condTotal);
      const fIgnore = frac(cell, grand);
      const fMarg = frac(targetTotal, grand);
      const fWrong = frac(other, condTotal);
      const fRev = frac(cell, targetTotal);
      pool = [
        { f: fIgnore, reason: `${fIgnore.tex} divides the ${cell} ${cellDesc} by all ${grand} days instead of by the ${condTotal} ${condGroup}, which ignores the condition` },
        { f: fMarg, reason: `${fMarg.tex} divides all ${targetTotal} ${targetGroup} by all ${grand} days, which ignores the condition that the selected day is one of the ${condGroup}` },
        { f: fWrong, reason: `${fWrong.tex} divides the ${other} ${otherDesc} by the ${condTotal} ${condGroup}, which is the probability that the day ${wrongPred} instead` },
        { f: fRev, reason: `${fRev.tex} divides the ${cell} ${cellDesc} by the ${targetTotal} ${targetGroup} instead of by the ${condTotal} ${condGroup}, which reverses the condition` }
      ];
      pool = shuffle(pool).slice(0, 3);
    } while (
      tries < 200 &&
      new Set([correct.value, ...pool.map(p => p.f.value)]).size !== 4
    );

    const cell = cells[r][c];
    const g = gcd(cell, condTotal);
    const reducedStep = g > 1 ? ` = \\frac{${cell / g}}{${condTotal / g}}` : '';
    const cellDesc = `${rowPl[r]} with ${colWord[c]}`;
    const line = axis === 'col' ? 'column' : 'row';
    const lineName = axis === 'col' ? `"${colWord[c] === 'rain' ? 'Rain' : 'No rain'}" column` : `"Number of ${rowPl[r]}" row`;

    const td = 'border: 1px solid currentColor; padding: 8px;';
    const tableCode = `<table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent; width: 100%; max-width: 400px;">
  <thead>
    <tr>
      <th style="${td}"></th>
      <th style="${td}">Rain</th>
      <th style="${td}">No rain</th>
      <th style="${td}">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="${td}">Number of weekdays</td>
      <td style="${td}">${cells[0][0]}</td>
      <td style="${td}">${cells[0][1]}</td>
      <td style="${td}">${rowT[0]}</td>
    </tr>
    <tr>
      <td style="${td}">Number of weekend days</td>
      <td style="${td}">${cells[1][0]}</td>
      <td style="${td}">${cells[1][1]}</td>
      <td style="${td}">${rowT[1]}</td>
    </tr>
    <tr>
      <td style="${td}">Total</td>
      <td style="${td}">${colT[0]}</td>
      <td style="${td}">${colT[1]}</td>
      <td style="${td}">${grand}</td>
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
      questionText: `For a science project, a student recorded whether it rained on each weekday and each weekend day for ${weeks} weeks. The table summarizes their results. If one of the ${condGroup} is selected at random, what is the probability that the day ${targetPred}?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correct.tex,
      explanation: `Choice ${correctLetter} is correct. The selected day is one of the ${condTotal} ${condGroup}, so only the ${lineName} of the table matters. In that ${line}, ${cell} of the ${condTotal} days were ${cellDesc}, so the probability is $\\frac{${cell}}{${condTotal}}${reducedStep}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
