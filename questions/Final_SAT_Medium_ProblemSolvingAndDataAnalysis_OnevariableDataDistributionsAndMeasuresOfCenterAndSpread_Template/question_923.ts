import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 923
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [15 horses, weight adjustment: -10 pounds]
 * - Difficulty factors: [Understanding which statistic is robust to outlier changes]
 * - Distractor patterns: [Thinking all change, confusing range/mean/std dev effects]
 * - Constraints: [Only median of ordered data is unchanged by extreme value adjustment]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

// Review fix: before, the setting was always 15 horses with the lowest weight
// lowered, a reason used the plain text "(Max - Min)", and the wrong choice
// reasons never named the values. Now the animal, count and which extreme
// (lowest lowered or highest raised) vary, and each reason names its values.

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export const generator_923 = {
  metadata: {
    id: "923",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const contexts = [
      { animals: 'horses', animal: 'horse', place: 'in a stable', min: 5, max: 15 },
      { animals: 'dogs', animal: 'dog', place: 'at an animal shelter', min: 2, max: 6 },
      { animals: 'goats', animal: 'goat', place: 'on a farm', min: 3, max: 9 },
      { animals: 'sheep', animal: 'sheep', place: 'in a pen', min: 4, max: 10 }
    ];
    const ctx = getRandomElement(contexts);
    const n = getRandomInt(11, 19);
    const adj = getRandomInt(ctx.min, ctx.max);
    const lowest = getRandomElement([true, false]);
    const extreme = lowest ? 'lowest' : 'highest';
    const moreLess = lowest ? 'less' : 'more';
    const otherEnd = lowest ? 'greatest' : 'least';

    // Change in the mean is adj/n pounds, reduced.
    const g = gcd(adj, n);
    const num = adj / g;
    const den = n / g;
    const meanShift = den === 1 ? `${num} pound${num === 1 ? '' : 's'}` : `$\\frac{${num}}{${den}}$ pound${num > den ? 's' : ''}`;
    const meanDir = lowest ? 'decreases' : 'increases';

    const optionsData = [
      { text: `Mean`, isCorrect: false, reason: `the mean is the sum of all ${n} weights divided by ${n}, so changing one weight by ${adj} pounds changes the sum by ${adj} pounds and the mean ${meanDir} by ${meanShift}` },
      { text: `Median`, isCorrect: true, reason: `` },
      { text: `Range`, isCorrect: false, reason: `the range is the greatest weight minus the least weight, and the corrected ${extreme} weight is ${adj} pounds farther from the ${otherEnd} weight, so the range increases by ${adj} pounds` },
      { text: `Standard deviation`, isCorrect: false, reason: `the standard deviation measures how far the weights are spread from the mean, and moving the ${extreme} weight ${adj} pounds farther from the rest of the data increases that spread` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);
    const distractorSentences = incorrectOptions
      .map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`)
      .join(' ');

    const middle = n % 2 === 1
      ? `the middle value, the weight in position ${(n + 1) / 2},`
      : `the mean of the two middle values, the weights in positions ${n / 2} and ${n / 2 + 1},`;

    return {
      questionText: `The weights, in pounds, of ${n} ${ctx.animals} ${ctx.place} were reported, and the mean, median, range, and standard deviation of the data were found. The ${ctx.animal} with the ${extreme} reported weight was found to actually weigh ${adj} pounds ${moreLess} than its reported weight. Which of these four values remains unchanged when it is recalculated using the corrected weight?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The median of the ${n} weights is ${middle} when the weights are listed from least to greatest. Since the corrected weight is ${adj} pounds ${moreLess} than the reported weight, it is still the ${extreme} of the ${n} weights. The order of the weights does not change, so the middle of the list and the median stay the same. ${distractorSentences}`
    };
  }
};
