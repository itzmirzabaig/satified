import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 916
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [ages: 18-30, frequencies: 1-9]
 * - Difficulty factors: [Comparing mean, median, mode from frequency table]
 * - Distractor patterns: [Wrong ordering of measures]
 * - Constraints: [Must create clear distinction with unique mode < median < mean]
 * - Question type: [Table→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 */

export const generator_916 = {
  metadata: {
    id: "916",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // FIXED: before, the stem said "table above", the explanation stated the
    // median with no work and wrote "20 < 21 < 21.9" outside math, and every
    // draw had the same answer (mode < median < mean) because the data were
    // always skewed toward high ages. Now half the draws use quiz scores with
    // a long tail of LOW scores (answer mean < median < mode), the median is
    // found from the positions in the ordered list, all values are typeset,
    // and each wrong ordering names the pair of measures it gets backward.
    const ordinal = (k: number) => {
      const s = k % 100 >= 11 && k % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[k % 10] || 'th';
      return `${k}${s}`;
    };

    const lowTail = Math.random() < 0.5; // quiz scores skewed toward low values

    let values: number[] = [];
    let frequencies: number[] = [];
    let mode = 0;
    let median = 0;
    let meanExact = 0;
    let meanShown = 0;
    let total = 0;
    let weightedSum = 0;
    let expanded: number[] = [];

    let ok = false;
    let tries = 0;
    while (!ok && tries++ < 500) {
      // Frequencies from the most common value outward toward the tail.
      const f = [
        getRandomInt(7, 9),
        getRandomInt(3, 5),
        getRandomInt(3, 5),
        getRandomInt(2, 4),
        getRandomInt(1, 3),
        1,
        1
      ];
      if (lowTail) {
        // Scores out of 20: many perfect scores, one very low score.
        const outlier = 20 - getRandomInt(10, 14);
        values = [outlier, 15, 16, 17, 18, 19, 20];
        frequencies = [f[6], f[5], f[4], f[3], f[2], f[1], f[0]];
      } else {
        // Ages in a college class: most are young, one is much older.
        const base = getRandomInt(18, 21);
        values = [base, base + 1, base + 2, base + 3, base + 4, base + 5, base + getRandomInt(10, 15)];
        frequencies = f;
      }

      const maxFreq = Math.max(...frequencies);
      if (frequencies.filter(x => x === maxFreq).length !== 1) continue;
      mode = values[frequencies.indexOf(maxFreq)];

      total = frequencies.reduce((a, b) => a + b, 0);
      expanded = [];
      values.forEach((v, i) => { for (let k = 0; k < frequencies[i]; k++) expanded.push(v); });
      const n = expanded.length;
      median = n % 2 === 1 ? expanded[(n - 1) / 2] : (expanded[n / 2 - 1] + expanded[n / 2]) / 2;
      weightedSum = values.reduce((s, v, i) => s + v * frequencies[i], 0);
      meanExact = weightedSum / total;
      meanShown = Math.round(meanExact * 10) / 10;

      // The shown (rounded) mean must keep the strict ordering.
      ok = lowTail
        ? meanShown < median && median < mode
        : mode < median && median < meanShown;
    }

    const meanIsExact = Number.isInteger(Math.round(meanExact * 1000) / 100);
    const meanStr = meanIsExact && Number.isInteger(meanShown) ? `${meanShown}` : meanShown.toFixed(1);
    const medStr = Number.isInteger(median) ? `${median}` : median.toFixed(1);
    const valueOf: Record<string, number> = { mean: meanShown, median, mode };
    const shown: Record<string, string> = { mean: meanStr, median: medStr, mode: `${mode}` };

    const label = lowTail ? 'Score' : 'Age';
    const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
      <thead>
        <tr>
          <th style="${cell}">${label}</th>
          <th style="${cell}">Frequency</th>
        </tr>
      </thead>
      <tbody>
        ${values.map((v, i) => `
        <tr>
          <td style="${cell}">${v}</td>
          <td style="${cell}">${frequencies[i]}</td>
        </tr>`).join('')}
      </tbody>
    </table>`;

    // STEP 3: Options are orderings of the three measures.
    const correctOrder = lowTail ? ['mean', 'median', 'mode'] : ['mode', 'median', 'mean'];
    const mirrorOrder = [...correctOrder].reverse();
    const others = shuffle([
      ['mode', 'mean', 'median'],
      ['median', 'mode', 'mean'],
      ['mean', 'mode', 'median'],
      ['median', 'mean', 'mode']
    ]).slice(0, 2);

    const tailWord = lowTail ? 'low' : 'high';
    const extreme = lowTail ? values[0] : values[6];
    const reasonFor = (order: string[]): string => {
      if (order.join() === mirrorOrder.join()) {
        return `that is the order for data with a long tail of ${lowTail ? 'high' : 'low'} values; here the extreme value, $${extreme}$, is ${tailWord}, so it pulls the mean ${lowTail ? 'below' : 'above'} the median, and the mode, $${mode}$, is the ${lowTail ? 'greatest' : 'least'} of the three`;
      }
      // Name every pair this ordering puts backward (one pair for a swap of
      // neighbors, two pairs sharing a measure for a rotation), so no two
      // wrong choices get the same reason.
      const inv: [string, string][] = [];
      for (let i = 0; i < 3; i++) {
        for (let j = i + 1; j < 3; j++) {
          if (valueOf[order[i]] > valueOf[order[j]]) inv.push([order[i], order[j]]);
        }
      }
      const v = (m: string) => `the ${m}, $${shown[m]}$,`;
      if (inv.length === 1) {
        const [a, b] = inv[0];
        return `${v(a)} is greater than ${v(b).slice(0, -1)}, so the ${a} cannot come before the ${b}`;
      }
      if (inv[0][1] === inv[1][1]) {
        const b = inv[0][1];
        return `${v(inv[0][0])} and ${v(inv[1][0])} are both greater than ${v(b).slice(0, -1)}, so the ${b} cannot come last`;
      }
      const a = inv[0][0];
      return `${v(a)} is greater than both ${v(inv[0][1])} and ${v(inv[1][1]).slice(0, -1)}, so the ${a} cannot come first`;
    };

    const optionsData = [correctOrder, mirrorOrder, ...others].map((order, idx) => ({
      text: order.join(' < '),
      isCorrect: idx === 0,
      reason: idx === 0 ? '' : reasonFor(order)
    }));

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // Median work from the positions in the ordered list.
    const n = total;
    let medianWork = '';
    if (n % 2 === 1) {
      const k = (n + 1) / 2;
      medianWork = `There are $${n}$ values, so the median is the ${ordinal(k)} value when they are listed in order, which is $${medStr}$.`;
    } else {
      const k = n / 2;
      const lo = expanded[k - 1], hi = expanded[k];
      medianWork = lo === hi
        ? `There are $${n}$ values, so the median is the mean of the ${ordinal(k)} and ${ordinal(k + 1)} values when they are listed in order. Both of these values are $${lo}$, so the median is $${medStr}$.`
        : `There are $${n}$ values, so the median is the mean of the ${ordinal(k)} and ${ordinal(k + 1)} values when they are listed in order. These values are $${lo}$ and $${hi}$, so the median is $\\frac{${lo} + ${hi}}{2} = ${medStr}$.`;
    }

    const what = lowTail ? 'score' : 'age';
    const stem = lowTail
      ? `The table shows the distribution of the scores, out of $20$ points, of the $${total}$ students in a class on a quiz. Which of the following gives the correct order of the mean, median, and mode of the scores?`
      : `The table shows the distribution of the ages of the $${total}$ students enrolled in a college class. Which of the following gives the correct order of the mean, median, and mode of the ages?`;

    const orderSentence = lowTail
      ? `Since $${meanStr} < ${medStr} < ${mode}$, the mean is less than the median, and the median is less than the mode.`
      : `Since $${mode} < ${medStr} < ${meanStr}$, the mode is less than the median, and the median is less than the mean.`;

    return {
      questionText: stem,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The mode is the ${what} with the greatest frequency, which is $${mode}$. ${medianWork} The mean is the sum of all the values divided by the number of values: $\\frac{${weightedSum}}{${total}} ${meanIsExact ? '=' : '\\approx'} ${meanStr}$. ${orderSentence} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
