import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1443
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [area: 4.36 square miles, conversion: 1760 yards/mile]
 * - Difficulty factors: [Square unit conversion, large number handling]
 * - Distractor patterns: [linear factor 1760, doubled factor 3520, square feet instead of square yards]
 * - Constraints: [Must square 1760 to get 3,097,600 conversion factor]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual]
 */

export const generator_1443 = {
  metadata: {
    id: "1443",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // FIX: before, the area was any value with 2 decimals, so area × 1,760 and
    // area × 3,520 were often not whole numbers but were rounded and shown as exact
    // (4.89 × 1,760 = 8,606.4 shown as 8,606). One wrong choice used half of the
    // squared factor, which is not a real slip, the reasons named no values, and a
    // loop nudged values by +1 on a collision. Now the area is an odd multiple of
    // 0.05 (always shown with 2 decimals, like 4.35), so every choice below is an
    // exact whole number, and the third wrong choice is the area in square feet.
    const hundredths = 5 * (2 * getRandomInt(20, 69) + 1); // 205, 215, ..., 695
    const areaText = (hundredths / 100).toFixed(2);         // "2.05" .. "6.95"

    const yardsPerMile = 1760;
    const feetPerMile = 5280;
    const sqYdPerSqMi = yardsPerMile * yardsPerMile; // 3,097,600
    const sqFtPerSqMi = feetPerMile * feetPerMile;   // 27,878,400

    // Exact integer products: each factor times hundredths is divisible by 100
    // because hundredths is a multiple of 5 and each factor is a multiple of 20.
    const correct = (sqYdPerSqMi * hundredths) / 100;
    const linear = (yardsPerMile * hundredths) / 100;
    const doubled = (2 * yardsPerMile * hundredths) / 100;
    const squareFeet = (sqFtPerSqMi * hundredths) / 100;

    const fmt = (n: number) => n.toLocaleString('en-US');

    const optionsData = [
      { value: correct, isCorrect: true, reason: '' },
      {
        value: linear,
        isCorrect: false,
        reason: `${fmt(linear)} is ${areaText} × ${fmt(yardsPerMile)}, which multiplies by the linear factor and forgets to square it, so it converts miles to yards rather than square miles to square yards`
      },
      {
        value: doubled,
        isCorrect: false,
        reason: `${fmt(doubled)} is ${areaText} × 2 × ${fmt(yardsPerMile)}, which multiplies the conversion factor by 2 instead of squaring it`
      },
      {
        value: squareFeet,
        isCorrect: false,
        reason: `${fmt(squareFeet)} is ${areaText} × ${fmt(feetPerMile)}² = ${areaText} × ${fmt(sqFtPerSqMi)}, which uses 5,280 feet per mile and gives the area in square feet, not square yards`
      }
    ];

    // The four values are always distinct (the factors 3,097,600, 1,760, 3,520 and
    // 27,878,400 are distinct and the area is positive); this guard only documents it.
    if (new Set(optionsData.map(o => o.value)).size !== 4) {
      throw new Error('question_1443: duplicate option values');
    }

    const withText = optionsData.map(o => ({ ...o, text: fmt(o.value) }));

    const shuffledOptions = shuffle(withText).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Since 1 mile = ${fmt(yardsPerMile)} yards, 1 square mile = ${fmt(yardsPerMile)} yards × ${fmt(yardsPerMile)} yards = ${fmt(sqYdPerSqMi)} square yards. Therefore, ${areaText} square miles = ${areaText} × ${fmt(sqYdPerSqMi)} = ${correctOption.text} square yards. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `A certain town has an area of $${areaText}$ square miles. What is the area, in $\\underline{\\text{square yards}}$, of this town? $(1 \\text{ mile} = 1{,}760 \\text{ yards})$`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
