import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1386
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Set F: 45-65 integers between minF (150-200) and maxF (minF + 80-120); one added integer]
 * - Difficulty factors: [Effect of an extreme value on mean vs median; "must" means always true]
 * - Distractor patterns: [Student thinks the median must change too, or forgets the mean changes]
 * - Constraints: [The added integer is below every value of F or above every value of F]
 * - Question type: [Text -> Multiple Choice Text]
 *
 * Review fix: the added integer was always small and the stem always asked "must be less", so the
 * answer was "Neither I nor II" on every draw, and no wrong choice had a reason. Now the added
 * integer is below or above every value of F and the stem asks "less" or "greater", so the answer
 * is "I only" or "Neither I nor II"; every wrong choice names the statement it gets wrong.
 */

const ordinal = (k: number): string => {
  const rem100 = k % 100;
  if (rem100 >= 11 && rem100 <= 13) return `${k}th`;
  switch (k % 10) {
    case 1: return `${k}st`;
    case 2: return `${k}nd`;
    case 3: return `${k}rd`;
    default: return `${k}th`;
  }
};
const medianDesc = (n: number): string =>
  n % 2 === 1
    ? `the ${ordinal((n + 1) / 2)} value`
    : `the average of the ${ordinal(n / 2)} and ${ordinal(n / 2 + 1)} values`;

export const generator_1386 = {
  metadata: {
    id: "1386",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const countF = getRandomInt(45, 65);
    const minF = getRandomInt(150, 200);
    const maxF = minF + getRandomInt(80, 120);
    const low = Math.random() < 0.5;
    const added = low ? getRandomInt(5, 20) : maxF + getRandomInt(150, 250);
    const askLess = Math.random() < 0.5;
    const rel = askLess ? 'less' : 'greater';

    // Mean of F compared with mean of G: an added value below every value of F lowers the mean,
    // so the mean of F is greater; above every value raises it, so the mean of F is less.
    const meanFRel = low ? 'greater' : 'less';
    const meanTrue = meanFRel === rel;
    // The median of F is at least (low) or at most (high) the median of G, and can be equal,
    // so statement II never MUST hold.

    const countG = countF + 1;
    const sideWord = low ? 'less' : 'greater';
    const extreme = low ? `the smallest value` : `the largest value`;
    const meanFact = `the mean of F is ${meanFRel} than the mean of G, because adding ${added}, which is ${sideWord} than every value in F, ${low ? 'pulls the mean down' : 'pulls the mean up'}`;
    // When the question asks the direction the median can move (meanTrue), II fails only because
    // the medians can be equal; otherwise the median of F is never on the asked side at all.
    const medianWhy = meanTrue
      ? `the two medians are equal whenever the values of F near the middle repeat, so the median of F does not have to be ${rel} than the median of G`
      : `so the median of F is never ${rel} than the median of G`;
    const medianFact = `the median of F is ${low ? 'greater than or equal to' : 'less than or equal to'} the median of G${meanTrue ? ', and ' : ', '}${medianWhy}`;

    const optionsData = [
      {
        text: "I only",
        isCorrect: meanTrue,
        reason: meanTrue ? '' : `statement I is false: ${meanFact}`
      },
      {
        text: "II only",
        isCorrect: false,
        reason: `statement II is false: ${medianFact}${meanTrue ? ', while statement I is true' : ''}`
      },
      {
        text: "I and II",
        isCorrect: false,
        reason: meanTrue
          ? `statement II is false: ${medianFact}`
          : `both statements are false: ${meanFact}, and ${medianFact}`
      },
      {
        text: "Neither I nor II",
        isCorrect: !meanTrue,
        reason: meanTrue ? `statement I is true: ${meanFact}` : ''
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const medianStep = low
      ? `In G, the value ${added} comes first in order, so every value of F moves one place later, and the middle of G falls at or before the middle of F. So the median of G is less than or equal to the median of F.`
      : `In G, the value ${added} comes last in order, so the values of F keep their places, and the middle of G falls at or after the middle of F. So the median of G is greater than or equal to the median of F.`;

    return {
      questionText: `Data set F consists of ${countF} integers between ${minF} and ${maxF}. Data set G consists of all the integers in data set F as well as the integer ${added}. Which of the following must be ${rel} for data set F than for data set G?\n\nI. The mean\nII. The median`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The integer ${added} is ${sideWord} than every value in F (all are between ${minF} and ${maxF}), so it becomes ${extreme} of G. Adding a value ${sideWord} than the mean ${low ? 'lowers' : 'raises'} the mean, so the mean of F is ${meanFRel} than the mean of G, and statement I is ${meanTrue ? 'true' : 'false'}. Set F has ${countF} values, so its median is ${medianDesc(countF)} in order. Set G has ${countG} values, so its median is ${medianDesc(countG)} in order. ${medianStep} ${meanTrue ? `The two medians are equal when the values of F near the middle repeat, so the median of F does not have to be ${rel} than the median of G` : `So the median of F is never ${rel} than the median of G`}, and statement II is false. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
