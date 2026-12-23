import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 935
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [monthly sales: 1,300,000 (large number), return rate: 15%, period: 6 months]
 * - Difficulty factors: [Large number handling, percentage of large number, multi-month calculation]
 * - Distractor patterns: [A: single month only, B: 5 months only (forgets first month), D: magnitude error]
 * - Constraints: [Must multiply single month returns by 6 total months]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 *
 * FIXED (site Q1406 review): the explanation did its arithmetic in plain text
 * with a Unicode times sign instead of typeset math, said "(the entire
 * period)" for no reason, the stem used the hyphenated "4-month period", and
 * the wrong choice reasons named no values. The return rate was only ever
 * 10%, 15% or 20%. Now the math is typeset with {,} commas, the stem says
 * "period of N months", the rate varies more, and each reason names its value
 * and the slip.
 */

export const generator_935 = {
  metadata: {
    id: "935",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values
    // Redraw when a total equals one month's sales exactly (20% with 5 or 6
    // months): then a choice reads as "units sold" too and has two meanings.
    let returnRate = 0, months = 0;
    do {
      returnRate = getRandomElement([4, 5, 6, 8, 10, 12, 15, 20]);
      months = getRandomInt(4, 8); // 4-8 months
    } while (returnRate * (months - 1) === 100 || returnRate * months === 100);
    const baseSales = getRandomInt(10, 20) * 100000; // 1,000,000 to 2,000,000, so every rate gives a whole number

    // STEP 2: Calculate correct answer (exact: baseSales is a multiple of 100,000)
    const monthlyReturns = (returnRate * baseSales) / 100;
    const totalReturns = monthlyReturns * months;
    const fewer = monthlyReturns * (months - 1);
    const allSold = baseSales * months;

    const fmt = (n: number) => n.toLocaleString('en-US');
    const m = (n: number) => fmt(n).replace(/,/g, '{,}');
    const rateDec = String(returnRate / 100); // 0.04, 0.12, 0.2

    const optionsData = [
      { text: fmt(monthlyReturns), isCorrect: false, reason: `${fmt(monthlyReturns)} is the number of units returned in only the first month, not in all ${months} months` },
      { text: fmt(fewer), isCorrect: false, reason: `${fmt(fewer)} is the number returned during only the next ${months - 1} months, leaving out the first month` },
      { text: fmt(totalReturns), isCorrect: true, reason: '' },
      { text: fmt(allSold), isCorrect: false, reason: `${fmt(allSold)} is the total number of units sold in ${months} months, not the ${returnRate}% of them that were returned` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 4: Return question data
    return {
      questionText: `During the first month of sales, a company sold ${fmt(baseSales)} units of a certain type of smartphone. During the same month, ${returnRate}% of the units sold were returned. If sales and the return rate remain the same for each of the next ${months - 1} months, about how many units of this smartphone will be returned to the company during this period of ${months} months?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: fmt(totalReturns),
      explanation: `Choice ${correctOption.letter} is correct. In one month, ${returnRate}% of the ${fmt(baseSales)} units sold are returned, which is $${m(baseSales)} \\times ${rateDec} = ${m(monthlyReturns)}$ units. The period is the first month plus the next ${months - 1} months, or ${months} months, so the total number returned is $${m(monthlyReturns)} \\times ${months} = ${m(totalReturns)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
