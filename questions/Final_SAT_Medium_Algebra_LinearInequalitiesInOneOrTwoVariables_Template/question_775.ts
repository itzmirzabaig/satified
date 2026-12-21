import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 775
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [birth weight: 200, gain: 2-3 lbs/day, days: 365]
 * - Difficulty factors: [Compound inequality with multiplication, addition of base value]
 * - Distractor patterns: [A=forgot to multiply by days, B=forgot birth weight, C=added birth weight twice]
 * - Constraints: [birthWeight + days*minGain < w < birthWeight + days*maxGain]
 * - Question type: [Word Problem→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_775 = {
  metadata: {
    id: "775",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1246): the wrong choices' reasons named no values and did not use the
  // "Choice X is incorrect because" form, numbers in the explanation sat outside math,
  // values of 1,000 or more had no commas, the math used a bare <, one wrong choice ("added
  // the birth weight twice") was no real slip, the day count could pass 365 although the rates
  // hold only during the first year, and it always used pounds. Now the day count stays inside
  // the first year, the unit is pounds or kilograms, the third wrong choice is the real slip of
  // using a full year of 365 days, and each reason names its values.
  generate: (): QuestionData => {
    const fmtM = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const fmt = (lo: number, hi: number) => `$${fmtM(lo)} \\lt w \\lt ${fmtM(hi)}$`;

    let unit = 'pounds', birthWeight = 0, minGain = 0, maxGain = 0, days = 0;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[] = [];
    for (let tries = 0; tries < 100; tries++) {
      // STEP 1: Values. The rates hold during the first year, so the day count stays below 365.
      const kg = getRandomInt(0, 1) === 1;
      unit = kg ? 'kilograms' : 'pounds';
      birthWeight = kg ? getRandomInt(60, 110) : getRandomInt(150, 250);
      minGain = kg ? getRandomInt(1, 2) : getRandomInt(1, 3);
      maxGain = minGain + (kg ? 1 : getRandomInt(1, 2));
      days = getRandomInt(200, 350);

      // STEP 2: Correct bounds and the three slips.
      const lo = birthWeight + days * minGain;
      const hi = birthWeight + days * maxGain;
      const yearLo = birthWeight + 365 * minGain;
      const yearHi = birthWeight + 365 * maxGain;
      optionsData = [
        { text: fmt(lo, hi), isCorrect: true, reason: '' },
        { text: fmt(birthWeight + minGain, birthWeight + maxGain), isCorrect: false,
          reason: `${fmt(birthWeight + minGain, birthWeight + maxGain)} adds only one day's gain, more than $${minGain}$ and less than $${maxGain}$ ${unit}, to the birth weight instead of the gain over $${days}$ days` },
        { text: fmt(days * minGain, days * maxGain), isCorrect: false,
          reason: `${fmt(days * minGain, days * maxGain)} gives only the weight gained over the $${days}$ days and leaves out the birth weight of $${birthWeight}$ ${unit}` },
        { text: fmt(yearLo, yearHi), isCorrect: false,
          reason: `${fmt(yearLo, yearHi)} uses the gain over a full year of $365$ days instead of the gain over $${days}$ days` }
      ];
      if (new Set(optionsData.map(o => o.text)).size === 4) break;
    }

    const lo = birthWeight + days * minGain;
    const hi = birthWeight + days * maxGain;

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation.
    const explanation =
      `Choice ${correctOption.letter} is correct. Each day the animal gains more than $${minGain}$ and less than $${maxGain}$ ${unit}, so over $${days}$ days it gains more than $${days} \\times ${minGain} = ${fmtM(days * minGain)}$ ${unit} and less than $${days} \\times ${maxGain} = ${fmtM(days * maxGain)}$ ${unit}. ` +
      `Adding the birth weight of $${birthWeight}$ ${unit} to each bound gives $${birthWeight} + ${fmtM(days * minGain)} = ${fmtM(lo)}$ and $${birthWeight} + ${fmtM(days * maxGain)} = ${fmtM(hi)}$, so ${fmt(lo, hi)}. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data.
    return {
      questionText: `A certain animal weighs $${birthWeight}$ ${unit} at birth and gains more than $${minGain}$ but less than $${maxGain}$ ${unit} per day during its first year. Which of the following inequalities represents all possible weights $w$, in ${unit}, of the animal $${days}$ days after birth?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
