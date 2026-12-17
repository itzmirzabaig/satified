import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 572
 *
 * ORIGINAL ANALYSIS:
 * - Type: Exponential growth - doubling time calculation
 * - Number ranges: Initial 300000, doubles every 3 hours, after 15 hours
 * - Difficulty: Medium - calculating multiple doubling periods
 *
 * Fixed: numbers of 1,000+ inside math used a plain comma; one wrong choice was
 * initial + final/2 with the reason "makes calculation error"; reasons named no
 * values; the time was always 5 doubling periods and the start value was an odd
 * number like 370,075. Now commas use {,} in math, the start is a whole number of
 * thousands, there are 3 to 6 doubling periods, and the wrong choices are real
 * slips (multiplying by the number of periods, by the number of hours, or by 2
 * raised to the hours per doubling), each reason naming its value. The draw
 * repeats until all four values differ.
 */

export const generator_572 = {
  metadata: {
    id: "572",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    let initialAmount = 300000, doublingPeriod = 3, numDoublings = 5;
    do {
      initialAmount = getRandomInt(200, 400) * 1000;
      doublingPeriod = getRandomInt(2, 5);
      numDoublings = getRandomInt(3, 6);
    } while (new Set([numDoublings, doublingPeriod * numDoublings, Math.pow(2, doublingPeriod), Math.pow(2, numDoublings)]).size < 4);
    const totalHours = doublingPeriod * numDoublings;
    const factor = Math.pow(2, numDoublings);
    const finalAmount = initialAmount * factor;

    const t = (v: number) => v.toLocaleString('en-US');                    // plain text
    const m = (v: number) => t(v).replace(/,/g, '{,}');                     // inside math

    const questionText = `Bacteria are growing in a liquid growth medium. There were ${t(initialAmount)} cells per milliliter during an initial observation. The number of cells per milliliter doubles every ${doublingPeriod} hours. How many cells per milliliter will there be ${totalHours} hours after the initial observation?`;

    const correctAnswer = t(finalAmount);
    const byPeriods = initialAmount * numDoublings;
    const byHours = initialAmount * totalHours;
    const byPeriodExp = initialAmount * Math.pow(2, doublingPeriod);

    const optionsData = [
      { text: t(byPeriods), isCorrect: false, reason: `${t(byPeriods)} is $${m(initialAmount)}\\times ${numDoublings}$, which multiplies by the number of doubling periods instead of multiplying by 2 that many times` },
      { text: t(byHours), isCorrect: false, reason: `${t(byHours)} is $${m(initialAmount)}\\times ${totalHours}$, which multiplies by the number of hours instead of doubling once every ${doublingPeriod} hours` },
      { text: t(byPeriodExp), isCorrect: false, reason: `${t(byPeriodExp)} is $${m(initialAmount)}\\times 2^{${doublingPeriod}}$, which uses the ${doublingPeriod} hours of each doubling period as the number of doublings instead of $${totalHours}\\div ${doublingPeriod}=${numDoublings}$` },
      { text: correctAnswer, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. The number of cells doubles once every ${doublingPeriod} hours, so in ${totalHours} hours it doubles $${totalHours}\\div ${doublingPeriod}=${numDoublings}$ times. Each doubling multiplies the number of cells by 2, so after ${numDoublings} doublings the number is multiplied by $2^{${numDoublings}}=${factor}$. The number of cells per milliliter after ${totalHours} hours is $${m(initialAmount)}\\times 2^{${numDoublings}}=${m(initialAmount)}\\times ${factor}=${m(finalAmount)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};
