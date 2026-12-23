import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 904
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: 150 (double-digit, 100-200 range), percentage: 30% (simple percentage)]
 * - Difficulty factors: [Statistical inference, sample generalization scope]
 * - Distractor patterns: [A=generalize to all fish, B=assume average based on threshold, C=generalize percent to wrong population]
 * - Constraints: [Must maintain random sampling, proper scope limitation to sample population]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual statistics question]
 */

export const generator_904 = {
  metadata: {
    id: "904",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: "A random sample of fish were caught", weights that are not
    // realistic (30% of bluegill heavier than 5 pounds; bluegill rarely reach
    // even 2 pounds), the explanation lumped the three wrong choices into one
    // "Choice A, B, and D are incorrect" paragraph split by \n\n with no reason
    // per choice and untypeset values, and it always said "more than". Now
    // each fish has realistic weight cutoffs, the direction is "more than" or
    // "less than", values are typeset, and each wrong choice has its own reason.
    const fishTypes = [
      { name: 'largemouth bass', heavy: [3, 4], light: [1, 2] },
      { name: 'rainbow trout', heavy: [2], light: [1] },
      { name: 'channel catfish', heavy: [4, 5, 6], light: [2, 3] },
      { name: 'walleye', heavy: [3, 4], light: [1, 2] },
      { name: 'bluegill', heavy: [0.5], light: [0.25] }
    ];
    const fish = getRandomElement(fishTypes);
    const fishName = fish.name;
    // A multiple of 20, so the percent (a multiple of 5) is a whole number of
    // fish; before, 35% of 114 fish was 39.9 fish.
    const sampleSize = getRandomInt(5, 10) * 20;
    const percentage = getRandomInt(2, 8) * 5; // 10% to 40%
    const isMore = getRandomElement([true, false]);
    const dir = isMore ? 'more' : 'less';
    const opp = isMore ? 'less' : 'more';
    const threshold = getRandomElement(isMore ? fish.heavy : fish.light);
    const T = `$${threshold}$ ${threshold === 1 ? 'pound' : 'pounds'}`;
    const P = `$${percentage}\\%$`;
    const others = 100 - percentage;

    const correctText = `Approximately ${P} of all ${fishName} in the lake weigh ${dir} than ${T}.`;

    const optionsData = [
      {
        text: correctText,
        isCorrect: true,
        reason: ''
      },
      {
        text: `The majority of all fish in the lake weigh ${opp} than ${T}.`,
        isCorrect: false,
        reason: `although $100\\% - ${percentage}\\% = ${others}\\%$ of the sampled ${fishName} did not weigh ${dir} than ${T}, the sample described only ${fishName}, so it gives no information about the weights of the other types of fish in the lake`
      },
      {
        text: `The average weight of all fish in the lake is approximately ${T}.`,
        isCorrect: false,
        reason: `${T} is the cutoff used to sort the sampled ${fishName} by weight, not an average weight, and the sample described only ${fishName}, not every type of fish in the lake`
      },
      {
        text: `Approximately ${P} of all fish in the lake weigh ${dir} than ${T}.`,
        isCorrect: false,
        reason: `the ${P} was found among ${fishName} only, so it can be generalized to all ${fishName} in the lake but not to all the fish in the lake`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A study was done on the weights of different types of fish in a lake. A random sample of fish was caught and marked to ensure that none were weighed more than once. The sample contained ${sampleSize} ${fishName}, of which ${P} weighed ${dir} than ${T}. Which of the following conclusions is best supported by the sample data?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctLetter} is correct. The ${sampleSize} ${fishName} in the sample were selected at random from the ${fishName} in the lake, and ${P} of them weighed ${dir} than ${T}. So it can be concluded that approximately ${P} of all ${fishName} in the lake weigh ${dir} than ${T}. Because the sample data describe only ${fishName}, this conclusion cannot be extended to all the fish in the lake. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
