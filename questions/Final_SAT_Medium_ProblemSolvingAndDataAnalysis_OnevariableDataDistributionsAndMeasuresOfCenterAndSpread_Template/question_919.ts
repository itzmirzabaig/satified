import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 919
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [prices: $3.60-$3.75]
 * - Difficulty factors: [Finding median of 5 decimal values]
 * - Distractor patterns: [Mean instead of median, mode instead of median]
 * - Constraints: [5 values, 3rd is median]
 * - Question type: [Table→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 */

export const generator_919 = {
  metadata: {
    id: "919",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // FIXED: before, the stem said "In the table above", the prices always
    // used the same fixed cent offsets in the same station order (Station 4
    // was always the median and Stations 3 and 5 always the mode), and one
    // wrong choice was "the second-lowest price", which is no real slip. Now
    // the gaps between prices, which end of the list repeats, and the station
    // order are random; the fourth choice is the price in the middle of the
    // table before sorting (a real slip); and the explanation shows the sum
    // behind the mean.
    const money = (c: number) => `\\$${(c / 100).toFixed(2)}`;

    let shown: number[] = [];
    let sorted: number[] = [];
    let median = 0, mean = 0, mode = 0, middleShown = 0, sum = 0;
    let tries = 0;
    do {
      tries++;
      const v1 = getRandomInt(300, 380);
      const v2 = v1 + getRandomInt(4, 14);
      const v3 = v2 + getRandomInt(4, 14);
      const v4 = v3 + getRandomInt(4, 14);
      const dupLow = Math.random() < 0.5;   // which end repeats (the mode)
      sorted = dupLow ? [v1, v1, v2, v3, v4] : [v1, v2, v3, v4, v4];
      median = sorted[2];
      mode = dupLow ? v1 : v4;
      sum = sorted.reduce((a, b) => a + b, 0);
      mean = sum / 5;
      // Station 3 (the middle of the table) gets a price that is neither the
      // median nor the mode, so reading the unsorted middle is a real slip.
      const others = [v1, v2, v3, v4].filter((v) => v !== median && v !== mode);
      middleShown = getRandomElement(others);
      const rest = [...sorted];
      rest.splice(rest.indexOf(middleShown), 1);
      const r = shuffle(rest);
      shown = [r[0], r[1], middleShown, r[2], r[3]];
    } while (
      tries < 500 &&
      (!Number.isInteger(mean) ||
        new Set([median, mean, mode, middleShown]).size < 4)
    );

    const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
      <thead>
        <tr>
          ${[1, 2, 3, 4, 5].map((k) => `<th style="${cell}">Station ${k}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        <tr>
          ${shown.map((c) => `<td style="${cell}">${money(c)}</td>`).join('')}
        </tr>
      </tbody>
    </table>`;

    const optionsData = [
      { text: money(median), isCorrect: true, reason: '' },
      {
        text: money(mean),
        isCorrect: false,
        reason: `${money(mean)} is the mean, not the median: the five prices add to ${money(sum)}, and ${money(sum)} divided by 5 is ${money(mean)}`
      },
      {
        text: money(mode),
        isCorrect: false,
        reason: `${money(mode)} is the mode, the price that appears twice, and it is the ${mode === sorted[0] ? 'lowest' : 'highest'} price, not the middle one`
      },
      {
        text: money(middleShown),
        isCorrect: false,
        reason: `${money(middleShown)} is the price at Station 3, the middle of the table, but the prices must be put in order before the middle one is chosen`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A driver recorded the price of one gallon of regular gas at five local gas stations on the same day. The table shows the prices. What is the median of these gas prices?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Listed from least to greatest, the five prices are ${sorted.map(money).join(', ')}. With five values, the median is the middle value, the 3rd one, which is ${money(median)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
