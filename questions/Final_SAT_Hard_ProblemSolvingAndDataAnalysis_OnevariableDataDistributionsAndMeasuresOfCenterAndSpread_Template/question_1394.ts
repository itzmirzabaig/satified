import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1394
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [7 states with percentages 19.5-36.4, national median 26.95]
 * - Difficulty factors: [Finding median of small data set, subtracting from reference value]
 * - Distractor patterns: [Student may calculate mean instead of median, or wrong subtraction order]
 * - Constraints: [Must order 7 values to find 4th (median), then subtract 26.95]
 * - Question type: [Table→Multiple Choice Text]
 */

export const generator_1394 = {
  metadata: {
    id: "1394",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Fixed: the wrong choices were the answer minus 0.9, plus 0.27 and plus 6.5 (no student
    // slip behind them) and had no reasons; the table was nearly in order already, so the
    // median was just the middle row; the medians could be equal (difference 0); the stem
    // read "The results from 7 states asking if ..." Now every value is an exact tenth
    // (worked in integer tenths), the table is shuffled so its middle row is not the median,
    // and the wrong choices are real slips: middle row without ordering, mean instead of
    // median, and the median itself without subtracting.
    const t = (v: number) => (v / 10).toFixed(1);
    const states = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

    let national = 0, tableVals: number[] = [], sorted: number[] = [];
    let median = 0, mean = 0, sum = 0, diff = 0, midDiff = 0, meanDiff = 0;
    for (let tries = 0; tries < 2000; tries++) {
      // Percents of state residents with a bachelor's degree run from about 21% to 47%.
      national = getRandomInt(290, 360);
      const set = new Set<number>();
      while (set.size < 7) set.add(getRandomInt(210, 470));
      tableVals = shuffle([...set]);
      sorted = [...tableVals].sort((a, b) => a - b);
      median = sorted[3];
      sum = tableVals.reduce((a, b) => a + b, 0);
      if (sum % 7 !== 0) continue;           // mean must be an exact tenth
      mean = sum / 7;
      diff = Math.abs(median - national);
      midDiff = Math.abs(tableVals[3] - national);
      meanDiff = Math.abs(mean - national);
      if (diff === 0 || midDiff === 0 || meanDiff === 0) continue;
      if (tableVals[3] === median || mean === median) continue;
      const vals = [diff, midDiff, meanDiff, median];
      if (new Set(vals).size !== 4) continue;
      break;
    }

    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">State</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Percent of residents</th>
    </tr>
  </thead>
  <tbody>
    ${states.map((s, i) => `
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${s}</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${t(tableVals[i])}%</td>
    </tr>`).join('')}
  </tbody>
</table>`;

    const hi = Math.max(median, national), lo = Math.min(median, national);
    const sub = (a: number, b: number) => `$${t(Math.max(a, b))} - ${t(Math.min(a, b))} = ${t(Math.abs(a - b))}$`;

    const optionsData = [
      { text: `${t(diff)}%`, isCorrect: true, reason: '' },
      { text: `${t(midDiff)}%`, isCorrect: false, reason: `${t(midDiff)}% comes from ${t(tableVals[3])}%, the value for state D in the middle row of the table, giving ${sub(tableVals[3], national)}; the percentages must be put in order before the middle value is taken` },
      { text: `${t(meanDiff)}%`, isCorrect: false, reason: `${t(meanDiff)}% comes from the mean of the 7 percentages, $${t(sum)} \\div 7 = ${t(mean)}$, giving ${sub(mean, national)}; the question asks about the median, not the mean` },
      { text: `${t(median)}%`, isCorrect: false, reason: `${t(median)}% is the median for the 7 states itself, not its difference from the median of ${t(national)}% for all 50 states` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The table shows the percent of residents who have earned a bachelor's degree in each of 7 states. The median of this percent for all 50 states is ${t(national)}%. What is the positive difference between the median for these 7 states and the median for all 50 states?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Listed from least to greatest, the 7 percentages are ${sorted.map(p => t(p) + '%').join(', ')}. With 7 values, the median is the 4th value in this list, ${t(median)}%. The median for all 50 states is ${t(national)}%, so the positive difference is $${t(hi)} - ${t(lo)} = ${t(diff)}$, or ${t(diff)}%. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
