import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 694
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Interpreting coefficients of a linear equation in context]
 * - Distractor patterns: [Adding the two values, giving one token value instead of the difference]
 * - Constraints: [The total comes from whole numbers of both tokens]
 * - Question type: [Multiple choice]
 * - Figure generation: [None]
 */

export const generator_694 = {
  metadata: {
    id: "694",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: the explanation talked about "the distractor 80" instead of giving a reason for
  // each choice by letter, the total was a random number that often could not be made with
  // whole tokens, totals of 1,000 or more had no comma, and the circle token was always
  // the one worth more. Now the total comes from real token counts and the shapes change.
  generate: (): QuestionData => {
    // STEP 1: Generate parameters.
    const [first, second] = getRandomElement([
      [{ name: 'square', letter: 'S' }, { name: 'circle', letter: 'C' }],
      [{ name: 'triangle', letter: 'T' }, { name: 'star', letter: 'S' }],
      [{ name: 'heart', letter: 'H' }, { name: 'diamond', letter: 'D' }],
      [{ name: 'square', letter: 'S' }, { name: 'triangle', letter: 'T' }]
    ]);
    const smallVal = 5 * getRandomInt(8, 18);              // 40 to 90 points
    const diff = getRandomElement([5, 10, 15, 20, 25, 30]);
    const bigVal = smallVal + diff;                        // always more than smallVal
    const sumVal = smallVal + bigVal;
    // All four choices are different: diff <= 30 < smallVal < bigVal < sumVal.

    const firstIsBig = getRandomElement([true, false]);
    const firstVal = firstIsBig ? bigVal : smallVal;
    const secondVal = firstIsBig ? smallVal : bigVal;
    const big = firstIsBig ? first : second;
    const small = firstIsBig ? second : first;

    const firstCount = getRandomInt(3, 9);
    const secondCount = getRandomInt(3, 9);
    const total = firstVal * firstCount + secondVal * secondCount;
    const totalLabel = total.toLocaleString('en-US');
    const equation = `${firstVal}${first.letter} + ${secondVal}${second.letter} = ${totalLabel.replace(/,/g, '{,}')}`;

    // STEP 2: Create options.
    const optionsData = [
      { text: `$${diff}$`, isCorrect: true, reason: '' },
      { text: `$${bigVal}$`, isCorrect: false, reason: `${bigVal} is the number of points a ${big.name} token is worth, not how many more points it is worth than a ${small.name} token` },
      { text: `$${smallVal}$`, isCorrect: false, reason: `${smallVal} is the number of points a ${small.name} token is worth, not the difference between the two values` },
      { text: `$${sumVal}$`, isCorrect: false, reason: `${sumVal} is the sum of the two token values, $${bigVal} + ${smallVal}$, not their difference` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `At a state fair, attendees can win tokens that are worth a different number of points depending on the shape. One attendee won some ${first.name} tokens and some ${second.name} tokens worth a total of ${totalLabel} points. The equation $${equation}$ represents this situation, where $${first.letter}$ is the number of ${first.name} tokens and $${second.letter}$ is the number of ${second.name} tokens. How many more points is a ${big.name} token worth than a ${small.name} token?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The total number of points from one shape is the number of points each token is worth times the number of tokens. In the equation $${equation}$, the term $${firstVal}${first.letter}$ is the number of points from the ${first.name} tokens, so each ${first.name} token is worth ${firstVal} points. The term $${secondVal}${second.letter}$ is the number of points from the ${second.name} tokens, so each ${second.name} token is worth ${secondVal} points. Since $${bigVal} - ${smallVal} = ${diff}$, a ${big.name} token is worth ${diff} more points than a ${small.name} token. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
