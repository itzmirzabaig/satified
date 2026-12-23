import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 979
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [20.300 mph, 1760 yards/mile]
 * - Difficulty factors: [Decimal mph conversion to yards/hour]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Must handle 3 decimal places]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_979 = {
  metadata: {
    id: "979",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: 20.300 mph, 1760 yards/mile, answer = 35728 (exact integer).
    // The answer (yards/hour) must be a whole number a student can grid in, so
    // we require (thousandths * yardsPerMile) to be divisible by 1000, i.e. the
    // product speedMph * yardsPerMile lands on an exact integer with no
    // rounding and no float artifacts. Bounded retry picks such a pair.
    // Fixed: yardsPerMile used to be random from 1,500 to 2,000, so the stem stated
    // false facts such as "1 mile = 1510 yards" (a mile is 1,760 yards), and the
    // retry often failed into a whole number speed shown as "17.000". Now 1 mile =
    // 1,760 yards always. Since 1,760 = 16 x 110, thousandths x 1,760 is a multiple
    // of 1,000 exactly when thousandths is a multiple of 25, so the speed is a
    // multiple of 0.025 mph (never a whole number) and the answer is an exact integer
    // of at most 5 digits. The speed is shown without trailing zeros, and 1,760 and the
    // answer use {,} in math.
    const yardsPerMile = 1760;
    let thousandths = 0;
    do {
      thousandths = getRandomInt(600, 1000) * 25; // 15.000 .. 25.000 mph
    } while (thousandths % 1000 === 0);
    const speedMph = thousandths / 1000;
    const speedStr = String(speedMph); // e.g. 20.3, 18.275, 22.25

    // STEP 2: Calculate — exact integer by construction.
    const speedYph = (thousandths * yardsPerMile) / 1000;
    const speedYphDisplay = speedYph.toLocaleString('en-US');
    const speedYphTex = speedYphDisplay.replace(/,/g, '{,}');

    return {
      questionText: `A competition consisted of four different events. One participant completed the first event with an average speed of $${speedStr}$ miles per hour. What was this average speed, in yards per hour? (1 mile = $1{,}760$ yards)`,
      figureCode: null,
      options: [],
      correctAnswer: String(speedYph),
      explanation: `The correct answer is ${speedYphDisplay}. It's given that 1 mile = $1{,}760$ yards. It follows that an average speed of $${speedStr}$ miles per hour is equivalent to $\\frac{${speedStr} \\text{ miles}}{1 \\text{ hour}} \\times \\frac{1{,}760 \\text{ yards}}{1 \\text{ mile}} = ${speedYphTex}$ yards per hour.`
    };
  }
};
