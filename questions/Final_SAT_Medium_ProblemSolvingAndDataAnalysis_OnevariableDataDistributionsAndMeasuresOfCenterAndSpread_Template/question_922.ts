import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 922
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [base value: 3-8, outlier: 15x-25x base]
 * - Difficulty factors: [Comparing mean and median with/without outlier]
 * - Distractor patterns: [Thinking both change, thinking neither changes]
 * - Constraints: [Same values plus outlier changes mean but not median]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_922 = {
  metadata: {
    id: "922",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // FIXED: before, data set B was always data set A plus one large value,
    // so every draw had the same answer, "Only the means are different", and
    // the reason for "Only the medians are different" just said "the
    // opposite of what this choice claims". Now data set B is built one of
    // four ways (add a large value; move two values equally down and up;
    // lower five values and raise four so the sum stays the same; raise five
    // values), so each of the four choices can be the answer, and every
    // wrong choice names the means or medians it gets wrong.
    const fmt = (x: number) => (Number.isInteger(x) ? `${x}` : x.toFixed(1));

    const variant = getRandomInt(1, 4);
    const b = getRandomInt(5, 9);
    const setA = Array(9).fill(b);
    let setB: number[] = [];
    let change = '';
    if (variant === 1) {
      // Only the means differ: one large value is added.
      const outlier = b * getRandomInt(15, 25);
      setB = [...setA, outlier];
      change = `adding the large value $${outlier}$ raises the mean, but the middle values are still $${b}$`;
    } else if (variant === 2) {
      // Neither differs: one value goes down by d and one goes up by d.
      const d = getRandomInt(2, b - 1);
      setB = [b - d, ...Array(7).fill(b), b + d];
      change = `lowering one value by $${d}$ and raising another by $${d}$ keeps the sum, so the mean is the same, and the middle value is still $${b}$`;
    } else if (variant === 3) {
      // Only the medians differ: five values go down by 4, four go up by 5.
      setB = [...Array(5).fill(b - 4), ...Array(4).fill(b + 5)];
      change = `lowering five values by $4$ and raising four values by $5$ keeps the sum the same, so the mean is the same, but the middle value is now $${b - 4}$`;
    } else {
      // Both differ: five values go up by 9.
      setB = [...Array(4).fill(b), ...Array(5).fill(b + 9)];
      change = `raising five of the values by $9$ raises the sum, so the mean goes up, and the middle value is now $${b + 9}$`;
    }

    const nB = setB.length;
    const sumA = 9 * b;
    const sumB = setB.reduce((s, v) => s + v, 0);
    const meanA = b;
    const meanB = sumB / nB;
    const medianA = b;
    const medianB = nB % 2 === 1 ? setB[(nB - 1) / 2] : (setB[nB / 2 - 1] + setB[nB / 2]) / 2;
    const meanDiff = meanA !== meanB;
    const medDiff = medianA !== medianB;

    const claims = [
      { text: `Only the means are different.`, mean: true, med: false },
      { text: `Only the medians are different.`, mean: false, med: true },
      { text: `Both the means and the medians are different.`, mean: true, med: true },
      { text: `Neither the means nor the medians are different.`, mean: false, med: false }
    ];

    const meanFact = meanDiff
      ? `the means are different, $${fmt(meanA)}$ and $${fmt(meanB)}$`
      : `the means are equal, both $${fmt(meanA)}$`;
    const medFact = medDiff
      ? `the medians are different, $${fmt(medianA)}$ and $${fmt(medianB)}$`
      : `the medians are equal, both $${fmt(medianA)}$`;

    const optionsData = claims.map((c) => {
      const isCorrect = c.mean === meanDiff && c.med === medDiff;
      const wrong: string[] = [];
      if (c.mean !== meanDiff) wrong.push(meanFact);
      if (c.med !== medDiff) wrong.push(medFact);
      return { text: c.text, isCorrect, reason: isCorrect ? '' : wrong.join(', and ') };
    });

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const medianWork = nB % 2 === 1
      ? `With $${nB}$ values listed in order, the median of data set B is the 5th value, $${fmt(medianB)}$.`
      : `With $${nB}$ values listed in order, the median of data set B is the mean of the 5th and 6th values, which are both $${b}$, so it is $${fmt(medianB)}$.`;

    const verdict = meanDiff && medDiff
      ? 'both the means and the medians are different'
      : meanDiff
        ? 'only the means are different'
        : medDiff
          ? 'only the medians are different'
          : 'neither the means nor the medians are different';

    return {
      questionText: `Data set A: ${setA.join(', ')}\nData set B: ${setB.join(', ')}\nWhich of the following statements about the means and medians of data set A and data set B is true?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. All nine values in data set A are $${b}$, so the mean of data set A is $\\frac{${sumA}}{9} = ${b}$ and its median is also $${b}$. The values in data set B add to $${sumB}$, so the mean of data set B is $\\frac{${sumB}}{${nB}} = ${fmt(meanB)}$. ${medianWork} Compared with data set A, ${change}. So ${verdict}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
