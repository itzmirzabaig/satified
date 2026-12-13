import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1396
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [values: 30, 34, 38, 42, 46 - evenly spaced by 4, frequencies vary 2-9]
 * - Difficulty factors: [Weighted mean calculation, comparing two distributions with same values but different weights]
 * - Distractor patterns: [C: means equal (if student doesn't calculate), D: not enough info (if student is confused)]
 * - Constraints: [Must calculate weighted mean for both data sets]
 * - Question type: [Table→Multiple Choice Text]
 */

export const generator_1396 = {
  metadata: {
    id: "1396",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Fixed: the answer was always "A is greater than B" (A always skewed high, B low); the
    // explanation gave rounded means such as 43.27 as exact and put × outside math; the wrong
    // choices said only "is incorrect" with no reason; the stem read "each consist of values".
    // Now the case is random (A greater, A less, or equal means from two different symmetric
    // data sets), means are fractions shown with = or \approx, and every wrong choice has a reason.
    const startValue = getRandomInt(10, 40);
    const step = getRandomInt(3, 6);
    const values = [0, 1, 2, 3, 4].map(i => startValue + i * step);
    const middle = values[2];

    const sumOf = (f: number[]) => values.reduce((acc, v, i) => acc + v * f[i], 0);
    const countOf = (f: number[]) => f.reduce((a, b) => a + b, 0);
    const meanOf = (f: number[]) => sumOf(f) / countOf(f);

    const makeHigh = () => [getRandomInt(1, 3), getRandomInt(2, 4), getRandomInt(3, 5), getRandomInt(5, 8), getRandomInt(7, 11)];
    const makeSym = () => { const a = getRandomInt(2, 8), b = getRandomInt(2, 8), c = getRandomInt(2, 8); return [a, b, c, b, a]; };

    const kase = getRandomElement(['greater', 'less', 'equal'] as const);
    let freqA: number[], freqB: number[];
    if (kase === 'equal') {
      do { freqA = makeSym(); freqB = makeSym(); } while (freqA.join() === freqB.join());
    } else {
      const high = makeHigh();
      const low = [...makeHigh()].reverse();
      [freqA, freqB] = kase === 'greater' ? [high, low] : [low, high];
    }
    const meanA = meanOf(freqA), meanB = meanOf(freqB);

    const meanTex = (f: number[]) => {
      const s = sumOf(f), c = countOf(f);
      const exact = Number.isInteger((s * 10) / c);
      return `$\\frac{${s}}{${c}} ${exact ? '=' : '\\approx'} ${exact ? String(s / c) : (s / c).toFixed(1)}$`;
    };
    const sumTex = (f: number[]) => `$${values.map((v, i) => `${v} \\times ${f[i]}`).join(' + ')} = ${sumOf(f)}$`;

    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Value</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Data set A frequency</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Data set B frequency</th>
    </tr>
  </thead>
  <tbody>
    ${values.map((v, i) => `
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${v}</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${freqA[i]}</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${freqB[i]}</td>
    </tr>`).join('')}
  </tbody>
</table>`;

    const both = `the mean of data set A is ${meanTex(freqA)} and the mean of data set B is ${meanTex(freqB)}`;
    const symBoth = `both data sets have the same frequency for values the same distance above and below ${middle}, so both means are exactly ${middle}`;
    const optionsData = [
      {
        text: `The mean of data set A is greater than the mean of data set B.`,
        isCorrect: kase === 'greater',
        reason: kase === 'equal' ? `${symBoth}, so neither mean is greater` : `${both}, so the mean of data set A is less, not greater`
      },
      {
        text: `The mean of data set A is less than the mean of data set B.`,
        isCorrect: kase === 'less',
        reason: kase === 'equal' ? `${symBoth}, so neither mean is less` : `${both}, so the mean of data set A is greater, not less`
      },
      {
        text: `The mean of data set A is equal to the mean of data set B.`,
        isCorrect: kase === 'equal',
        reason: `the two data sets use the same values, but data set ${kase === 'greater' ? 'A' : 'B'} has more of its values at ${values[3]} and ${values[4]}, so its mean is greater; ${both}`
      },
      {
        text: `There is not enough information to compare the means of the data sets.`,
        isCorrect: false,
        reason: `the table gives every value and its frequency in each data set, so both means can be found exactly`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const conclusion = kase === 'equal'
      ? `Both means equal ${middle}, so the means are equal. This also follows from symmetry: in each data set, ${values[0]} and ${values[4]} occur equally often, as do ${values[1]} and ${values[3]}, so each data set is balanced around ${middle}.`
      : `Since ${meanA > meanB ? `${meanTex(freqA)} is greater than ${meanTex(freqB)}` : `${meanTex(freqA)} is less than ${meanTex(freqB)}`}, the mean of data set A is ${meanA > meanB ? 'greater' : 'less'} than the mean of data set B.`;

    return {
      questionText: "The table shows the frequency of each value in data set A and in data set B. Which of the following statements best compares the means of the two data sets?",
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The mean of a data set given in a frequency table is the sum of each value multiplied by its frequency, divided by the total frequency. For data set A, the sum is ${sumTex(freqA)} and there are ${countOf(freqA)} values, so the mean is ${meanTex(freqA)}. For data set B, the sum is ${sumTex(freqB)} and there are ${countOf(freqB)} values, so the mean is ${meanTex(freqB)}. ${conclusion} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
