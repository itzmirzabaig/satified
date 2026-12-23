import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 928
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [various patterns: constant, linear, exponential, clustered]
 * - Difficulty factors: [Comparing mean and median across different distributions]
 * - Distractor patterns: [Symmetric distributions where mean=median]
 * - Constraints: [Must identify right-skewed distribution for mean > median]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_928 = {
  metadata: {
    id: "928",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  // Review fix: before, the answer was always powers of 2, 3 or 4 (with base 4
  // the values reached 262144 with no commas), the mean was rounded and shown
  // with "113.56 > 32" outside math, one choice was nine copies of one number,
  // the stem always asked "greater than", and the reasons named no values. Now
  // every choice is a list of 7 values with an exact whole number mean: a set
  // skewed right (mean above median), a set skewed left (mean below median),
  // an evenly spaced set, and a symmetric set. The stem asks for "greater than"
  // or "less than", and each reason names the set's median and mean.
  generate: (): QuestionData => {
    const tex = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // Seven increasing values: five close together, then two large ones, with
    // the sum a multiple of 7 so the mean is a whole number.
    const rightSkewed = (): number[] => {
      for (;;) {
        const v: number[] = [getRandomInt(2, 15)];
        for (let i = 1; i < 5; i++) v.push(v[i - 1] + getRandomInt(1, 4));
        v.push(v[4] + getRandomInt(15, 30));
        v.push(v[5] + getRandomInt(10, 30));
        const s = v.reduce((a, b) => a + b, 0);
        v[6] += (7 - (s % 7)) % 7;
        if (v.reduce((a, b) => a + b, 0) / 7 > v[3]) return v;
      }
    };

    const askGreater = getRandomElement([true, false]);

    const r = rightSkewed();
    const r2 = rightSkewed();
    const k = r2[6] + getRandomInt(2, 10);
    const l = r2.map(x => k - x).reverse(); // mirror image: skewed left

    const aStep = getRandomInt(2, 9);
    const aStart = getRandomInt(5, 30);
    const arith = Array.from({ length: 7 }, (_, i) => aStart + i * aStep);

    let sym: number[] = [];
    for (;;) {
      const c = getRandomInt(30, 80);
      const o1 = getRandomInt(1, 6);
      const o2 = o1 + getRandomInt(2, 8);
      const o3 = o2 + getRandomInt(2, 12);
      if (o2 === 2 * o1 && o3 === 3 * o1) continue; // that would be evenly spaced
      sym = [c - o3, c - o2, c - o1, c, c + o1, c + o2, c + o3];
      break;
    }

    const mean = (v: number[]) => v.reduce((a, b) => a + b, 0) / 7;
    const correctSet = askGreater ? r : l;
    const otherSkew = askGreater ? l : r;
    const relation = askGreater ? 'greater than' : 'less than';

    const optionsData = [
      { text: correctSet.join(', '), isCorrect: true, reason: '' },
      { text: otherSkew.join(', '), isCorrect: false, reason: `this data set has median ${otherSkew[3]} and mean ${mean(otherSkew)}, so its mean is ${askGreater ? 'less' : 'greater'} than its median, since ${askGreater ? 'its two small values pull the mean down' : 'its two large values pull the mean up'}` },
      { text: arith.join(', '), isCorrect: false, reason: `this data set is evenly spaced, with each value ${aStep} more than the one before, so its mean and median are both ${arith[3]}` },
      { text: sym.join(', '), isCorrect: false, reason: `this data set is symmetric about ${sym[3]}, since its values lie the same distances below and above ${sym[3]}, so its mean and median are both ${sym[3]}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find((o) => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter((o) => !o.isCorrect);
    const distractorSentences = incorrectOptions
      .map((o) => `Choice ${o.letter} is incorrect because ${o.reason}.`)
      .join(' ');

    const sumC = correctSet.reduce((a, b) => a + b, 0);
    const meanC = sumC / 7;
    const medianC = correctSet[3];
    const pull = askGreater
      ? 'The two large values at the high end pull the mean above the median, so this data set is skewed to the right.'
      : 'The two small values at the low end pull the mean below the median, so this data set is skewed to the left.';

    return {
      questionText: `For which of the following data sets is the mean ${relation} the median?`,
      figureCode: null,
      options: shuffledOptions.map((o) => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Each data set has 7 values listed from least to greatest, so its median is the 4th value. For the data set in choice ${correctOption.letter}, the median is ${medianC} and the mean is $\\frac{${correctSet.join(' + ')}}{7} = \\frac{${tex(sumC)}}{7} = ${meanC}$. Since ${meanC} is ${relation} ${medianC}, the mean is ${relation} the median. ${pull} ${distractorSentences}`
    };
  }
};
