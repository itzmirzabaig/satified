import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1405
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [20%, 360 marbles]
 * - Difficulty factors: [Reverse percentage problem, careful reading required]
 * - Distractor patterns: [20% of remaining, using 360 as total, wrong percentage]
 * - Constraints: [80% of original = 360, so original = 450, removed = 90]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None - word problem]
 */

export const generator_1405 = {
  metadata: {
    id: "1405",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Answer-first construction so every value is an exact integer.
    // Before, two wrong choices were Math.round values (21% of 474 = 99.54 shown as 100, and
    // 474 divided by 0.21 shown as 2257, which is not even a count of removed marbles), and the
    // reasons named no values. Now every wrong choice is an exact slip: the percent taken of the
    // remaining marbles, the original count, and the original count found with that wrong base.
    // Pick the percent first (only percents that allow whole marbles), then the original count,
    // so every usable percent is equally likely.
    let pctRemoved = 0;
    let originals: number[] = [];
    do {
      pctRemoved = getRandomInt(15, 35);           // 15-35% removed
      originals = [];
      for (let n = 200; n <= 800; n++) {
        const rem = n - (n * pctRemoved) / 100;
        if (Number.isInteger((n * pctRemoved) / 100) && Number.isInteger((rem * pctRemoved) / 100)) originals.push(n);
      }
    } while (originals.length === 0);
    const original = originals[getRandomInt(0, originals.length - 1)]; // original number of marbles
    const removed = (original * pctRemoved) / 100;
    const remaining = original - removed;
    const pctOfRemaining = (remaining * pctRemoved) / 100;
    const remainingPct = 100 - pctRemoved;         // percent that stayed
    const wrongOriginal = remaining + pctOfRemaining; // original if the percent is taken of what remained

    const optionsData = [
      { text: pctOfRemaining.toString(), isCorrect: false, reason: `${pctOfRemaining} is ${pctRemoved}% of the ${remaining} marbles that remained, but the percent removed is a percent of the original number of marbles, not of the marbles left` },
      { text: removed.toString(), isCorrect: true, reason: "" },
      { text: original.toString(), isCorrect: false, reason: `${original} is the original number of marbles in the group, not the number removed` },
      { text: wrongOriginal.toString(), isCorrect: false, reason: `${wrongOriginal} is the original number of marbles found by adding ${pctRemoved}% of the ${remaining} remaining marbles to ${remaining}, which takes the percent of the wrong amount and also gives a total number of marbles rather than the number removed` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption?.letter || 'B';
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `After ${pctRemoved}% of the original number of marbles in a group were removed from the group, ${remaining} marbles remained in the group. How many marbles were removed from the group?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: removed.toString(),
      explanation: `Choice ${correctLetter} is correct. If ${pctRemoved}% of the marbles were removed, then ${remainingPct}% of the marbles remained. Let $x$ be the original number of marbles. Then $\\frac{${remainingPct}}{100}\\,x = ${remaining}$, so $x = ${remaining} \\times \\frac{100}{${remainingPct}} = ${original}$. The number removed is $x - ${remaining} = ${original} - ${remaining} = ${removed}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
