import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1395
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [values 70, 80, 90, 100 with varying frequencies]
 * - Difficulty factors: [Recognizing symmetry vs skew in frequency tables, calculating weighted means mentally]
 * - Distractor patterns: [Student may calculate all four means instead of recognizing symmetry pattern]
 * - Constraints: [Tables B, C, D are symmetric with mean 85; Table A is skewed right with higher mean]
 * - Question type: [Table→Multiple Choice Text]
 */

export const generator_1395 = {
  metadata: {
    id: "1395",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Fixed: the answer was always Table A; the table cells read "74: 5" with no column for
    // the values; the explanation stated a rounded mean (90.7 for 2448/27) as exact; the
    // wrong choices had no reasons. Now one table lists the values with a frequency column
    // per data set, the data set with the greatest mean is a random letter, one other data
    // set is skewed toward the low values (mean below the center) and two are symmetric
    // (mean equal to the center), the skewed means are shown as fractions with \approx when
    // they are not exact, and every wrong choice has a reason.
    const startValue = getRandomInt(60, 80);
    const step = getRandomInt(8, 12);
    const values = [0, 1, 2, 3].map(i => startValue + i * step);
    const middle = (values[0] + values[3]) / 2;

    const sumOf = (f: number[]) => values.reduce((acc, v, i) => acc + v * f[i], 0);
    const countOf = (f: number[]) => f.reduce((a, b) => a + b, 0);
    const key = (f: number[]) => f.join('-');

    // Two distinct symmetric sets [a, b, b, a]: mean exactly equals the middle value.
    const symmetric: number[][] = [];
    while (symmetric.length < 2) {
      const a = getRandomInt(3, 8), b = getRandomInt(3, 8);
      const f = [a, b, b, a];
      if (!symmetric.some(s => key(s) === key(f))) symmetric.push(f);
    }

    // High skew: larger frequencies at the two greatest values (mean above the middle).
    let high: number[];
    do {
      high = [getRandomInt(2, 6), getRandomInt(3, 7), getRandomInt(6, 9), getRandomInt(7, 11)];
    } while (sumOf(high) / countOf(high) <= middle || high[2] + high[3] <= high[0] + high[1]);
    // Low skew: larger frequencies at the two least values (mean below the middle).
    let low: number[];
    do {
      low = [getRandomInt(7, 11), getRandomInt(6, 9), getRandomInt(3, 7), getRandomInt(2, 6)];
    } while (sumOf(low) / countOf(low) >= middle || low[0] + low[1] <= low[2] + low[3] || key(low) === key([...high].reverse()));

    // Assign the four frequency lists to the letters A to D at random.
    const kinds = shuffle([
      { kind: 'high', freqs: high },
      { kind: 'low', freqs: low },
      { kind: 'sym', freqs: symmetric[0] },
      { kind: 'sym', freqs: symmetric[1] }
    ]).map((d, i) => ({ ...d, name: 'ABCD'[i] }));

    const meanTex = (f: number[]) => {
      const s = sumOf(f), c = countOf(f);
      const exact = Number.isInteger((s * 10) / c);
      return `$\\frac{${s}}{${c}} ${exact ? '=' : '\\approx'} ${exact ? String(s / c) : (s / c).toFixed(1)}$`;
    };

    const th = (t: string) => `<th style="border: 1px solid currentColor; padding: 8px;">${t}</th>`;
    const td = (t: string | number) => `<td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${t}</td>`;
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
  <thead>
    <tr>${th('Value')}${kinds.map(k => th(`Frequency in data set ${k.name}`)).join('')}</tr>
  </thead>
  <tbody>
    ${values.map((v, i) => `<tr>${td(v)}${kinds.map(k => td(k.freqs[i])).join('')}</tr>`).join('\n    ')}
  </tbody>
</table>`;

    const highSet = kinds.find(k => k.kind === 'high')!;
    const lowSet = kinds.find(k => k.kind === 'low')!;
    const symSets = kinds.filter(k => k.kind === 'sym');

    const optionsData = kinds.map(k => {
      let reason = '';
      if (k.kind === 'low') {
        reason = `data set ${k.name} has more of its values at ${values[0]} and ${values[1]} (${k.freqs[0] + k.freqs[1]} values) than at ${values[2]} and ${values[3]} (${k.freqs[2] + k.freqs[3]} values), so its mean, ${meanTex(k.freqs)}, is less than ${middle}`;
      } else if (k.kind === 'sym') {
        reason = `the frequencies in data set ${k.name} are the same for ${values[0]} and ${values[3]} (${k.freqs[0]} each) and for ${values[1]} and ${values[2]} (${k.freqs[1]} each), so its mean is exactly ${middle}`;
      }
      return { text: `Data set ${k.name}`, isCorrect: k.kind === 'high', reason };
    });

    const shuffledOptions = optionsData.map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The table shows the frequency of each value in four data sets, A, B, C, and D. Which data set has the greatest mean?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The four values ${values.join(', ')} are evenly spaced, so they are balanced around ${middle}, the value halfway between ${values[0]} and ${values[3]}. A data set whose frequencies are the same for ${values[0]} and ${values[3]} and the same for ${values[1]} and ${values[2]} has a mean of exactly ${middle}; this is true for data sets ${symSets[0].name} and ${symSets[1].name}. Data set ${lowSet.name} has more of its values at ${values[0]} and ${values[1]}, so its mean is less than ${middle}. Data set ${highSet.name} has more of its values at ${values[2]} and ${values[3]}, so its mean is greater than ${middle}: the sum of its values is $${values.map((v, i) => `${v} \\times ${highSet.freqs[i]}`).join(' + ')} = ${sumOf(highSet.freqs)}$ and it has ${countOf(highSet.freqs)} values, so its mean is ${meanTex(highSet.freqs)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
