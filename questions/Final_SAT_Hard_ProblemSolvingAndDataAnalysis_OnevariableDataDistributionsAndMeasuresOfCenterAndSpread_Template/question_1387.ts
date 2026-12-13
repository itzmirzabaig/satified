import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1387
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [21-31 (odd) different numbers, mean = median = 25-45, adjustment 5-10]
 * - Difficulty factors: [Effect of moving values away from the median on center and spread]
 * - Distractor patterns: [Student thinks the median, mean, or sum changes]
 * - Constraints: [Equal counts below and above the median, so the changes to the sum cancel]
 * - Question type: [Text -> Multiple Choice Text]
 *
 * Review fix: one reason printed the placeholder text "(adjustment × countBelow)" instead of
 * numbers, the reasons were joined with semicolons and named no values, the median position was
 * written as "$12$th" in math, and the answer was "Standard deviation" on every draw. Now the
 * measure that changes is the standard deviation or the range, and every reason gives the numbers.
 */

export const generator_1387 = {
  metadata: {
    id: "1387",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const n = getRandomInt(10, 15) * 2 + 1; // odd count 21 to 31, so the median is one value
    const half = (n - 1) / 2; // values below (and above) the median
    const medianPos = half + 1; // 11 to 16, all take "th"
    const center = getRandomInt(25, 45);
    const k = getRandomInt(5, 10);
    const total = n * center;
    const useRange = Math.random() < 0.5;
    const correctText = useRange ? "Range" : "Standard deviation";

    const optionsData = [
      {
        text: "Median",
        isCorrect: false,
        reason: `the median stays ${center}: every number below ${center} only gets smaller and every number above ${center} only gets larger, so the ${medianPos}th number in order is still ${center}`
      },
      {
        text: "Mean",
        isCorrect: false,
        reason: `the mean stays ${center}: the sum changes by $${half}(-${k}) + ${half}(${k}) = 0$, and the number of values is still ${n}`
      },
      {
        text: "Sum of the numbers",
        isCorrect: false,
        reason: `the sum stays $${n} \\times ${center} = ${total.toLocaleString('en-US').replace(/,/g, '{,}')}$, since the ${half} decreases of ${k} cancel the ${half} increases of ${k}`
      },
      { text: correctText, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const spreadStep = useRange
      ? `The largest number is greater than the median, so it increases by ${k}, and the smallest number is less than the median, so it decreases by ${k}. The range is the largest number minus the smallest number, so the range increases by $${k} + ${k} = ${2 * k}$. So the range does NOT have the same value in both data sets.`
      : `The standard deviation measures how far the values are from the mean. The mean is still ${center}, and every number other than the median moves ${k} farther from ${center}, so the values are more spread out and the standard deviation increases. So the standard deviation does NOT have the same value in both data sets.`;

    return {
      questionText: `A data set of ${n} different numbers has a mean of ${center} and a median of ${center}. A new data set is created by adding ${k} to each number in the original data set that is greater than the median and subtracting ${k} from each number in the original data set that is less than the median. Which of the following measures does NOT have the same value in both the original and new data sets?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. The data set has ${n} different numbers, so the median is the ${medianPos}th number in order, which is ${center}. There are ${half} numbers less than ${center} and ${half} numbers greater than ${center}. Subtracting ${k} from each of the ${half} smaller numbers and adding ${k} to each of the ${half} larger numbers changes the sum by $${half}(-${k}) + ${half}(${k}) = 0$, so the sum and the mean do not change. The numbers below ${center} stay below it and the numbers above ${center} stay above it, so the median is still ${center}. ${spreadStep} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
