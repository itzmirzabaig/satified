import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 986
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [19.700 mph, 1760 yards/mile]
 * - Difficulty factors: [Unit conversion, multiplication with decimals]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Must handle 3 decimal places in speed]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 *
 * REPAIR NOTES:
 * - Fill-in answer must be a plain number (no thousands separators). The grader
 *   accepts a bare integer, so we emit the raw string, not toLocaleString().
 * - Before: the stem stated a random, false conversion (for example
 *   "1 mile = 1706 yards") and the speed was always a whole number plus 0.5.
 *   Now the conversion is the true 1 mile = 1,760 yards. Since 1,760 is a
 *   multiple of 10, any speed in tenths of a mile per hour (10.0 to 24.9)
 *   gives an EXACT whole number of yards per hour (tenths * 176), at most
 *   43,824, which fits the 5 character answer box. The speed is still shown to
 *   3 decimals ("19.700") as in the original.
 * - Numbers of 1,000+ use {,} inside math; the explanation starts with the
 *   plain answer.
 */

export const generator_986 = {
  metadata: {
    id: "986",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: 19.700 mph, 1760 yards/mile, answer = 34672 (exact).
    const YARDS_PER_MILE = 1760; // true fact: 1 mile = 1,760 yards
    let speedTenths = getRandomInt(100, 249); // 10.0 .. 24.9 miles per hour
    // A whole number speed would make the decimal places pointless; redraw it.
    while (speedTenths % 10 === 0) speedTenths = getRandomInt(100, 249);
    const speedStr = (speedTenths / 10).toFixed(3); // "19.700"

    // STEP 2: Calculate. Exact integer: speedTenths * 176.
    const speedYardsPerHour = speedTenths * (YARDS_PER_MILE / 10);

    const m = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    return {
      questionText: `A triathlon is a multisport race consisting of three different legs. A triathlon participant completed the cycling leg with an average speed of $${speedStr}$ miles per hour. What was the average speed, in yards per hour, of the participant during the cycling leg? ($1$ mile $= ${m(YARDS_PER_MILE)}$ yards)`,
      figureCode: null,
      options: [],
      correctAnswer: String(speedYardsPerHour),
      explanation: `The correct answer is ${speedYardsPerHour.toLocaleString('en-US')}. It's given that $1$ mile $= ${m(YARDS_PER_MILE)}$ yards. It follows that an average speed of $${speedStr}$ miles per hour is equivalent to $(${speedStr}\\text{ miles per hour})(${m(YARDS_PER_MILE)}\\text{ yards per mile})$, or $${m(speedYardsPerHour)}$ yards per hour.`
    };
  }
};
