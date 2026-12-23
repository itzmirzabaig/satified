import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 908
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: 344 (triple-digit), estimated mean: 23.1 (decimal), margin: 0.19 (small decimal), target weight: 23 (whole number)]
 * - Difficulty factors: [Interpreting confidence interval for mean, weight measurement context]
 * - Distractor patterns: [B=outside interval, C=below lower bound only, D=above upper bound only]
 * - Constraints: [Must calculate mean ± margin correctly, preserve manufacturing context]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual statistics question]
 */

export const generator_908 = {
  metadata: {
    id: "908",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1379): the stem read "in an day" and "in an 6-hour period" (wrong a/an and a
    // hyphenated compound), the explanation had no wrong choice reasons and left the subtraction
    // and addition outside math, bounds like 26 lost their decimal, and every draw asked the same
    // thing with the same three wrong choices. Now the period is worded without a/an slips, each
    // wrong choice is a real slip whose reason names its values, numbers are typeset with one
    // decimal, the wrong choices come from a pool of real slips, and some draws give the interval
    // and ask for the estimate and its margin of error instead.
    const products = [
      { item: "bag of dog food", items: "bags of dog food", unit: "pounds", min: 20, max: 30, period: "in one day" },
      { item: "box of oranges", items: "boxes of oranges", unit: "pounds", min: 20, max: 30, period: "during one shift" },
      { item: "bag of rice", items: "bags of rice", unit: "pounds", min: 20, max: 25, period: "in one week" },
      { item: "crate of potatoes", items: "crates of potatoes", unit: "kilograms", min: 10, max: 20, period: "in one day" }
    ];
    const product = getRandomElement(products);
    const targetWeight = getRandomInt(product.min, product.max);
    const sampleSize = getRandomInt(200, 500);
    // Work in tenths so every value is exact to one decimal place.
    const meanT = targetWeight * 10 + getRandomElement([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
    const marginT = getRandomInt(1, 5);
    const lowT = meanT - marginT;
    const highT = meanT + marginT;
    const d = (t: number) => (t / 10).toFixed(1);
    const M = d(meanT), E = d(marginT), L = d(lowT), U = d(highT);
    const u = product.unit;
    const all = `all ${product.items} filled by the company ${product.period}`;

    const setup = `A company fills each ${product.item} so that it weighs approximately $${targetWeight}$ ${u}. To test the accuracy of the filling process, ${sampleSize} ${product.items} were selected at random and weighed.`;

    type Opt = { text: string; isCorrect: boolean; reason: string };
    let questionText: string;
    let optionsData: Opt[];
    let solution: string;

    if (Math.random() < 0.6) {
      // Interpret a given estimate and margin of error.
      questionText = `${setup} Based on the sample, it is estimated that the average weight of ${all} is $${M}$ ${u}, with an associated margin of error of $${E}$ ${u}. Which of the following is the best interpretation of this estimate?`;
      const pool: Opt[] = shuffle([
        {
          text: `Plausible values for the average weight of ${all} are less than $${L}$ ${u} or greater than $${U}$ ${u}.`,
          isCorrect: false,
          reason: `it describes the values outside the interval from $${L}$ to $${U}$ ${u}, but the plausible values are the ones inside that interval`
        },
        {
          text: `The average weight of ${all} is less than $${L}$ ${u}.`,
          isCorrect: false,
          reason: `$${L}$ is the lower end of the plausible values, $${M} - ${E}$, so averages less than $${L}$ ${u} are not plausible`
        },
        {
          text: `The average weight of ${all} is greater than $${U}$ ${u}.`,
          isCorrect: false,
          reason: `$${U}$ is the upper end of the plausible values, $${M} + ${E}$, so averages greater than $${U}$ ${u} are not plausible`
        },
        {
          text: `Every ${product.item} filled by the company ${product.period} weighs between $${L}$ ${u} and $${U}$ ${u}.`,
          isCorrect: false,
          reason: `the interval from $${L}$ to $${U}$ ${u} gives plausible values for the average weight of all the ${product.items}, not the weight of each one, and individual ${product.items} can weigh more or less`
        },
        {
          text: `The average weight of ${all} is exactly $${M}$ ${u}.`,
          isCorrect: false,
          reason: `$${M}$ ${u} is only the estimate from the sample, and the margin of error of $${E}$ ${u} shows that the true average may differ from it`
        }
      ]).slice(0, 3);
      optionsData = [
        {
          text: `Plausible values for the average weight of ${all} are between $${L}$ ${u} and $${U}$ ${u}.`,
          isCorrect: true,
          reason: ''
        },
        ...pool
      ];
      solution = `It's given that the estimate for the average weight of ${all} is $${M}$ ${u}, with an associated margin of error of $${E}$ ${u}. Plausible values for the average weight are within the margin of error of the estimate, from $${M} - ${E} = ${L}$ ${u} to $${M} + ${E} = ${U}$ ${u}. Therefore, plausible values for the average weight of ${all} are between $${L}$ ${u} and $${U}$ ${u}.`;
    } else {
      // Given the interval, find the estimate and the margin of error.
      const W = d(highT - lowT);
      questionText = `${setup} Based on the sample, plausible values for the average weight of ${all} are between $${L}$ ${u} and $${U}$ ${u}. Which of the following gives the estimated average weight and its associated margin of error?`;
      const choice = (est: string, moe: string) =>
        `The estimated average weight is $${est}$ ${u}, with a margin of error of $${moe}$ ${u}.`;
      optionsData = [
        { text: choice(M, E), isCorrect: true, reason: '' },
        {
          text: choice(M, W),
          isCorrect: false,
          reason: `$${W}$ ${u} is the full width of the interval, $${U} - ${L}$, but the margin of error is half of that width`
        },
        {
          text: choice(L, W),
          isCorrect: false,
          reason: `$${L}$ ${u} is the lower end of the interval, not its midpoint, and $${W}$ ${u} is the full width of the interval rather than half of it`
        },
        {
          text: choice(U, E),
          isCorrect: false,
          reason: `$${U}$ ${u} is the upper end of the interval, not its midpoint, so $${U}$ plus or minus $${E}$ ${u} would not match the given interval`
        }
      ];
      solution = `The estimate is the midpoint of the interval of plausible values, and the margin of error is the distance from the estimate to either end. The midpoint is $\\frac{${L} + ${U}}{2} = ${M}$ ${u}, and the margin of error is $${U} - ${M} = ${E}$ ${u}. Therefore, the estimated average weight is $${M}$ ${u}, with a margin of error of $${E}$ ${u}.`;
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
