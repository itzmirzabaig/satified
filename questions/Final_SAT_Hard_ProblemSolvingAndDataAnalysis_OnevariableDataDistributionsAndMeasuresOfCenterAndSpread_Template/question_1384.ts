import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1384
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [weights baseWeight..baseWeight+7 with baseWeight 10-25, frequencies 5-15,
 *                   high outlier = maxWeight + 15..25 or low outlier = minWeight - 6..9]
 * - Difficulty factors: [Effect of an extreme value on mean vs median]
 * - Distractor patterns: [Student thinks both change, that the mean stays the same, or swaps the effects]
 * - Constraints: [Odd original count; retry until the median is unchanged after adding the value]
 * - Question type: [Table -> Multiple Choice Text]
 *
 * Review fix: the added value was always a high outlier, so the correct statement was the same
 * text every draw; the explanation printed ordinals such as "31th" and "42th", gave no reason for
 * each wrong choice, and showed means to one decimal (two draws could look equal). Now the added
 * value is high or low, each wrong choice has its own reason with values, ordinals are correct,
 * and the sums and means are shown in math (with \approx only when the mean is not exact).
 */

const ordinal = (k: number): string => {
  const t = k % 100;
  if (t >= 11 && t <= 13) return `${k}th`;
  const u = k % 10;
  return `${k}${u === 1 ? 'st' : u === 2 ? 'nd' : u === 3 ? 'rd' : 'th'}`;
};

const fmtMath = (n: number): string => n.toLocaleString('en-US').replace(/,/g, '{,}');

// "= 15.25" when the quotient is exact to the hundredth, otherwise "\approx 15.27".
const meanTex = (sum: number, count: number): string => {
  const v = sum / count;
  const r = Math.round(v * 100) / 100;
  const exact = Math.abs(v - r) < 1e-9;
  return `\\frac{${fmtMath(sum)}}{${count}} ${exact ? '=' : '\\approx'} ${r.toFixed(2)}`;
};

export const generator_1384 = {
  metadata: {
    id: "1384",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    let weights: number[] = [];
    let frequencies: number[] = [];
    let totalCount = 0;
    let originalMedian = 0;
    let newMedian = 0;
    let originalSum = 0;
    let added = 0;
    let newLow = 0;
    let newHigh = 0;
    const high = Math.random() < 0.5;

    let valid = false;
    let attempts = 0;
    while (!valid && attempts < 200) {
      attempts++;
      const baseWeight = getRandomInt(10, 25);
      weights = Array.from({ length: 8 }, (_, i) => baseWeight + i);
      frequencies = weights.map(() => getRandomInt(5, 15));
      totalCount = frequencies.reduce((a, b) => a + b, 0);
      // Odd count so the original median is a single data value.
      if (totalCount % 2 === 0) continue;

      const sortedValues: number[] = [];
      weights.forEach((w, i) => { for (let j = 0; j < frequencies[i]; j++) sortedValues.push(w); });
      originalMedian = sortedValues[(totalCount - 1) / 2];

      added = high
        ? weights[weights.length - 1] + getRandomInt(15, 25)
        : weights[0] - getRandomInt(6, 9);

      const newSorted = [...sortedValues, added].sort((a, b) => a - b);
      const k = (totalCount + 1) / 2; // the new median is the mean of the kth and (k+1)th values
      newLow = newSorted[k - 1];
      newHigh = newSorted[k];
      newMedian = (newLow + newHigh) / 2;
      originalSum = sortedValues.reduce((a, b) => a + b, 0);

      if (Math.abs(newMedian - originalMedian) < 1e-9) valid = true;
    }

    if (!valid) {
      weights = [13, 14, 15, 16, 17, 18, 19, 20];
      frequencies = [5, 7, 9, 11, 13, 10, 8, 8]; // 71 values, median 16
      totalCount = 71;
      originalMedian = 16;
      added = high ? 40 : 6;
      newLow = 16;
      newHigh = 16;
      newMedian = 16;
      originalSum = weights.reduce((s, w, i) => s + w * frequencies[i], 0);
    }

    const newCount = totalCount + 1;
    const newSum = originalSum + added;
    const origMeanR = (originalSum / totalCount).toFixed(2);
    const newMeanR = (newSum / newCount).toFixed(2);
    const maxW = weights[weights.length - 1];
    const minW = weights[0];
    const k = (totalCount + 1) / 2;
    const dir = high ? 'increases' : 'decreases';
    const dirUp = high ? 'increase' : 'decrease';

    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Weight (pounds)</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Frequency</th>
    </tr>
  </thead>
  <tbody>
    ${weights.map((w, i) => `
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${w}</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${frequencies[i]}</td>
    </tr>`).join('')}
  </tbody>
</table>`;

    const correctText = `The mean ${dir}, and the medians are equal.`;
    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      {
        text: `The mean and median both ${dirUp}.`,
        isCorrect: false,
        reason: `the median does not ${dirUp}: it stays ${originalMedian} pounds, because adding one value moves the middle of the ordered list by only half a position and both middle values of the new data set are ${originalMedian}`
      },
      {
        text: "The mean stays the same, and the medians are equal.",
        isCorrect: false,
        reason: `the mean does change: ${added} pounds is ${high ? 'greater' : 'less'} than the original mean of about ${origMeanR} pounds, so it moves the mean to about ${newMeanR} pounds`
      },
      {
        text: `The median ${dir}, and the means are equal.`,
        isCorrect: false,
        reason: `this swaps the two effects: the median stays ${originalMedian} pounds, while the mean changes from about ${origMeanR} to about ${newMeanR} pounds`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const position = high
      ? `greater than every original value (the largest is ${maxW} pounds)`
      : `less than every original value (the smallest is ${minW} pounds)`;

    return {
      questionText: `The frequency table summarizes a data set of the weights, rounded to the nearest pound, of a group of tortoises. A tortoise with a weight of ${added} pounds is then added to the original data set, creating a new data set. Which statement best compares the mean and the median of the new data set with those of the original data set?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. The frequencies add to ${totalCount}, so the original data set has ${totalCount} values and its median is the ${ordinal(k)} value in order, which is ${originalMedian} pounds. The added weight of ${added} pounds is ${position}. The new data set has ${newCount} values, so its median is the mean of the ${ordinal(k)} and ${ordinal(k + 1)} values in order, which are ${newLow} and ${newHigh}. So the new median is ${newMedian} pounds, the same as before. The sum of the original weights is ${originalSum.toLocaleString('en-US')} pounds, so the original mean is $${meanTex(originalSum, totalCount)}$ pounds. The new sum is ${newSum.toLocaleString('en-US')} pounds, so the new mean is $${meanTex(newSum, newCount)}$ pounds. The mean ${dir} and the medians are equal. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
