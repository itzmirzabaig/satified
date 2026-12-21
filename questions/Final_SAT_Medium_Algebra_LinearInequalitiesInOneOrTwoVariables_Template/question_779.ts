import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 779
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [min rate: 0.6, max rate: 1.8 (single decimal)]
 * - Difficulty factors: [Range interpretation, compound inequality construction]
 * - Distractor patterns: [A=summed values, B=only max, C=wrong range direction]
 * - Constraints: [Must be compound inequality 0.6 ≤ s ≤ 1.8]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_779 = {
  metadata: {
    id: "779",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },
  
  // Fixed (Q1250): the wrong choices' reasons named no values, the explanation's numbers sat
  // outside math, and one context was a windstorm measuring "wind speed" in centimeters per hour,
  // which is not a real unit for wind. Now the storm is snow or rain, the gap is kept realistic,
  // the explanation's values are typeset, and each reason names its inequality and its slip.
  generate: (): QuestionData => {
    // STEP 1: Generate random values.
    // Work in integer tenths so every displayed decimal and every sum is exact
    // (0.7 + 1.9 in float gives 2.5999...; 7 + 19 = 26 -> 26/10 = 2.6 exactly).
    const minTenths = getRandomInt(1, 8);              // 0.1 .. 0.8
    const maxTenths = minTenths + getRandomInt(10, 25); // gap of 1.0 .. 2.5
    const sumTenths = minTenths + maxTenths;           // exact integer sum

    // Format an integer number of tenths as a clean 1-decimal string with no
    // float artifact and no trailing ".0" (e.g. 26 -> "2.6", 30 -> "3").
    const fmt = (tenths: number): string => {
      const whole = Math.trunc(tenths / 10);
      const frac = tenths % 10;
      return frac === 0 ? `${whole}` : `${whole}.${frac}`;
    };

    const minVal = fmt(minTenths); // e.g. "0.6"
    const maxVal = fmt(maxTenths); // e.g. "1.8"
    const sumVal = fmt(sumTenths); // e.g. "2.4"

    // Only storms whose rate is really measured as a length per hour (the windstorm was removed).
    const context = getRandomElement(["snowstorm", "rainstorm"]);
    const phenomenon = context === 'snowstorm' ? 'snowfall' : 'rainfall';

    const measurement = getRandomElement([
      "inches per hour", "centimeters per hour", "millimeters per hour"
    ]);

    // STEP 2: Options. The correct answer is minVal <= s <= maxVal. The wrong choices are the
    // classic slips: adding the two endpoints, using only the maximum as a lower bound, and using
    // the minimum as an upper bound. minVal > 0 and maxVal > minVal, so all four differ by value.
    const correctText = `$${minVal} \\leq s \\leq ${maxVal}$`;
    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      { text: `$s \\geq ${sumVal}$`, isCorrect: false,
        reason: `$s \\geq ${sumVal}$ adds the minimum $${minVal}$ and the maximum $${maxVal}$ instead of using them as the lower and upper bounds, and no recorded rate was greater than $${maxVal}$` },
      { text: `$s \\geq ${maxVal}$`, isCorrect: false,
        reason: `$s \\geq ${maxVal}$ uses the maximum $${maxVal}$ as a lower bound, but the recorded rates were at most $${maxVal}$ and could be as low as $${minVal}$` },
      { text: `$0 \\leq s \\leq ${minVal}$`, isCorrect: false,
        reason: `$0 \\leq s \\leq ${minVal}$ uses the minimum $${minVal}$ as an upper bound instead of a lower bound, but the recorded rates reached $${maxVal}$` }
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation, with every value inside $...$.
    const explanation =
      `Choice ${correctOption.letter} is correct. The minimum rate recorded was $${minVal}$ ${measurement}, so every recorded rate was at least $${minVal}$, which means $s \\geq ${minVal}$. ` +
      `The maximum rate recorded was $${maxVal}$ ${measurement}, so every recorded rate was at most $${maxVal}$, which means $s \\leq ${maxVal}$. ` +
      `Combining these gives $${minVal} \\leq s \\leq ${maxVal}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data.
    return {
      questionText: `For a ${context} in a certain town, the minimum rate of ${phenomenon} recorded was ${minVal} ${measurement}, and the maximum rate of ${phenomenon} recorded was ${maxVal} ${measurement}. Which inequality is true for all values of $s$, where $s$ represents a rate of ${phenomenon}, in ${measurement}, recorded for this ${context}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
