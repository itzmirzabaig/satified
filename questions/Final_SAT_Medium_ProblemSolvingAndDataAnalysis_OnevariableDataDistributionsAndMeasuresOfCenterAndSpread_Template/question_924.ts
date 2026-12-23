import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 924
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [tank A: 8-12, tank B range: 5-15]
 * - Difficulty factors: [Finding possible median given grouped constraints]
 * - Distractor patterns: [Values outside possible median range]
 * - Constraints: [Median position must be in tank B range]
 * - Question type: [Text→Multiple Choice Text]
 */

// Review fix: before, wrong choices had no reasons (two were just the upper
// bound plus 1 and plus 3), the explanation called the median "the 18th value"
// even for an even number of fish (it is then the mean of two middle values),
// ordinals came out as "21th", and sentences began with numerals. Now each
// wrong choice is a real slip (a tank A weight, a tank C weight, or the median's
// position mistaken for its value) with a reason naming its values, and the
// explanation handles odd and even counts.

const ordinal = (n: number): string => {
  const t = n % 100;
  if (t >= 11 && t <= 13) return `${n}th`;
  const s = n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th';
  return `${n}${s}`;
};

export const generator_924 = {
  metadata: {
    id: "924",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 200; attempt++) {
      const tankA = getRandomInt(8, 12);
      const tankB = getRandomInt(10, 14);
      const tankC = getRandomInt(11, 15);
      const total = tankA + tankB + tankC;
      const odd = total % 2 === 1;
      const p1 = odd ? (total + 1) / 2 : total / 2;
      const p2 = odd ? p1 : total / 2 + 1;
      // Both middle positions must be filled by tank B fish.
      if (p1 <= tankA || p2 > tankA + tankB) continue;

      // Weight bounds for tank B, kept below the median position (at least 15)
      // so the "position mistaken for the value" choice is never in range.
      const bMin = getRandomInt(4, 7);
      const bMax = bMin + getRandomInt(4, 7);
      const correct = getRandomInt(bMin + 1, bMax - 1);
      const low = bMin - getRandomInt(1, 3);
      const high = bMax + getRandomInt(1, 4);
      const posValue = p1; // odd: the median's position; even: half the count
      if (posValue <= bMax || high === posValue || low < 1) continue;

      const optionsData = [
        { value: correct, isCorrect: true, reason: '' },
        { value: low, isCorrect: false, reason: `${low} ounces is less than ${bMin} ounces, so it could only be the weight of a fish in tank A, but tank A holds only the ${tankA} lightest fish, which fill positions 1 through ${tankA} and do not reach the middle of the list` },
        { value: high, isCorrect: false, reason: `${high} ounces is more than ${bMax} ounces, so it could only be the weight of a fish in tank C, but tanks A and B together hold the ${tankA + tankB} lightest fish, so the median weight comes from tank B, not tank C` },
        {
          value: posValue,
          isCorrect: false,
          reason: odd
            ? `${posValue} is the position of the median in the ordered list of ${total} weights, not the median weight itself, and a weight of ${posValue} ounces would belong to a fish in tank C`
            : `${posValue} is half the number of fish, which locates the middle of the ordered list but is not a weight, and a weight of ${posValue} ounces would belong to a fish in tank C`
        }
      ];

      // Shuffled, not sorted: sorted order would always put the answer at B.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        text: opt.value.toString(),
        letter: String.fromCharCode(65 + index)
      }));

      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const medianSentence = odd
        ? `When the weights of the ${total} fish are listed from least to greatest, the median is the ${ordinal(p1)} weight, since ${p1 - 1} weights come before it and ${p1 - 1} come after it.`
        : `When the weights of the ${total} fish are listed from least to greatest, the median is the mean of the ${ordinal(p1)} and ${ordinal(p2)} weights, since ${p1 - 1} weights come before this middle pair and ${p1 - 1} come after it.`;
      const tankBSentence = odd
        ? `Since ${p1} is in that interval, the median is the weight of a fish in tank B, so it is at least ${bMin} ounces and no more than ${bMax} ounces.`
        : `Since ${p1} and ${p2} are both in that interval, both middle weights belong to fish in tank B, so their mean is at least ${bMin} ounces and no more than ${bMax} ounces.`;

      return {
        questionText: `A fish hatchery has three tanks for holding fish before they are introduced into the wild. Tank A holds ${tankA} fish that each weigh less than ${bMin} ounces. Tank B holds ${tankB} fish that each weigh at least ${bMin} ounces but no more than ${bMax} ounces. Tank C holds ${tankC} fish that each weigh more than ${bMax} ounces. Which of the following could be the median of the weights, in ounces, of these ${total} fish?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${medianSentence} The ${tankA} fish in tank A are the lightest, so their weights fill positions 1 through ${tankA}. The ${tankB} fish in tank B fill positions ${tankA + 1} through ${tankA + tankB}. ${tankBSentence} Of the choices, only ${correct} is in that interval. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('question_924: no valid draw');
  }
};
