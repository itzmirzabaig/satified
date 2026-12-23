import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 945
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [original: 9, new: 90, increase: 81, percent: 900%]
 * - Difficulty factors: [Large percent increase calculation, distinguishing from absolute increase]
 * - Distractor patterns: [A: 10% (ratio inverted), B: 81% (absolute increase only), C: 90% (final value confusion)]
 * - Constraints: [(new - old) / old * 100]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 *
 * FIXED (random backslashes — two variants of the percent bug):
 * - Options (Q1229/Q1239/Q1410/Q1421/Q941 class): all four texts appended
 *   "\\%" — a LITERAL backslash+percent in plain text, nothing consuming it,
 *   so "900\%" displayed. All now plain %.
 * - Explanation (Q1400/Q1416 class): the formula had \times 100\% INSIDE a
 *   $...$ segment — \% inside math, which this renderer chokes on. The
 *   formula is restructured as clean $...$ segments with "percent" in plain
 *   prose after them, so no % ever sits inside math and every segment
 *   closes before any percent character.
 * - The stem was already plain. No question logic changed.
 */

export const generator_945 = {
  metadata: {
    id: "945",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values.
    // Original: 9 -> 90 = 900% increase. Small original, integer multiplier
    // (8x..15x), so newValue is an integer and the percent increase is an exact
    // multiple of 100 ((multiplier - 1) * 100). All four choices are pairwise
    // distinct for every draw in these ranges (verified), so no retry needed.
    // Before: the inverted ratio choice was Math.round'ed (7 to 77 showed
    // "9%" for 9.09...%), percents of 1,000 or more showed without a comma
    // ("1000%"), and the reasons never named a value. Now the multiplier is one
    // whose reciprocal is an exact percent (4, 5, 8, 10, 20, 25 give 25%, 20%,
    // 12.5%, 10%, 5%, 4%), large values get commas, all four choices are
    // guarded distinct by value, and each reason names its value and slip.
    let original = 0, multiplier = 0, newValue = 0, increase = 0, percentIncrease = 0;
    let distractorA = 0, distractorB = 0, distractorC = 0;
    let tries = 0;
    do {
      original = getRandomInt(5, 15);
      multiplier = getRandomElement([4, 5, 8, 10, 20, 25]);
      newValue = original * multiplier;

      // STEP 2: Calculate answer.
      increase = newValue - original;
      percentIncrease = (multiplier - 1) * 100; // exact integer

      // STEP 3: Create distractors (each exact).
      distractorA = 100 / multiplier; // ratio inverted (original/new), exact for these multipliers
      distractorB = increase;         // absolute increase only
      distractorC = newValue;         // final value confused for a percent
    } while (
      tries++ < 200 &&
      new Set([percentIncrease, distractorA, distractorB, distractorC]).size !== 4
    );

    const pct = (v: number) => `${v.toLocaleString('en-US')}%`;
    const pctTex = percentIncrease.toLocaleString('en-US').replace(/,/g, '{,}');

    const correctText = pct(percentIncrease);

    const optionsData = [
      { text: pct(distractorA), isCorrect: false, reason: `${pct(distractorA)} is $\\frac{${original}}{${newValue}} \\times 100$, which divides the original number by the new number instead of dividing the increase by the original number` },
      { text: pct(distractorB), isCorrect: false, reason: `${pct(distractorB)} uses the increase of ${increase} coins as the percent without dividing it by the original ${original} coins` },
      { text: pct(distractorC), isCorrect: false, reason: `${pct(distractorC)} uses the new number of coins, ${newValue}, as if it were the percent increase` },
      { text: correctText, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 4: Return question data
    return {
      questionText: `The number of coins in a collection increased from ${original} to ${newValue}. What was the percent increase in the number of coins in this collection?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. The percent increase is $\\frac{\\text{New} - \\text{Original}}{\\text{Original}} \\times 100$ percent, which is $\\frac{${newValue} - ${original}}{${original}} \\times 100 = \\frac{${increase}}{${original}} \\times 100 = ${pctTex}$ percent. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};