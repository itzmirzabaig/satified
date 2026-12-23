import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 989
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [14 teaspoons, 3 tsp = 1 tbsp]
 * - Difficulty factors: [Simple division, fraction result]
 * - Distractor patterns: [None - fill in blank, accept fraction/decimal]
 * - Constraints: [Accept 14/3, 4.666, 4.667]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 *
 * REPAIR NOTES:
 * - FILLIN_FORMAT: correctAnswer was LaTeX ("\\frac{28}{3}"). The grader wants a
 *   plain "a/b" string, so we emit the reduced fraction as `${num}/${den}`.
 * - Intent is a fraction result, so teaspoons is never a multiple of 3; with the
 *   real 3 teaspoons per tablespoon the a/b answer is already in lowest terms
 *   (e.g. 14/3, 37/3). See the notes in generate() for the later fixes.
 * - DOLLAR_RISK: the old explanation opened a math span with a backslash command
 *   ($\frac...$) while another span was $<digit>$, tripping the currency heuristic.
 *   Every math span here now starts with a digit or "(" — no span begins with
 *   "$" + letter/backslash — so the two heuristic halves never co-occur. All math
 *   delimiters are genuine (no currency in this item), so no \$ escaping is needed.
 * - Decimal alternatives are the entries that fill the 5 character field,
 *   truncated and rounded (see generate()).
 */

export const generator_989 = {
  metadata: {
    id: "989",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: 14 tsp, 3 tsp = 1 tbsp, answer = 14/3.
    // Before: teaspoons per tablespoon was drawn from 2 to 5, so the stem could
    // state a false fact such as "2 teaspoons = 1 tablespoon". A tablespoon is
    // always 3 teaspoons, so that stays fixed and only the teaspoons vary.
    const tspPerTbsp = 3;
    // Teaspoons not divisible by 3 so the answer is a genuine fraction. Since 3 is
    // prime, teaspoons/3 is already in lowest terms (e.g. 14/3, 37/3).
    let teaspoons = getRandomInt(4, 59);
    while (teaspoons % tspPerTbsp === 0) teaspoons = getRandomInt(4, 59);

    const num = teaspoons;
    const den = tspPerTbsp;
    const answerFraction = `${num}/${den}`; // plain a/b for the grader

    // Before: the explanation offered "its approximate decimal" rounded to 3
    // places, which for answers of 10 or more (e.g. 13.333) does not fit the
    // 5 character answer field. Now it lists the decimal entries that fill the
    // field, truncated and rounded (7.666 or 7.667; 13.33; 12.66 or 12.67).
    const value = teaspoons / tspPerTbsp;
    const places = 4 - String(Math.floor(value)).length; // 5 characters incl. "."
    const scale = Math.pow(10, places);
    const truncDec = (Math.floor(value * scale) / scale).toFixed(places);
    const roundDec = (Math.round(value * scale) / scale).toFixed(places);
    const decimalText = truncDec === roundDec
      ? `as the decimal ${truncDec}`
      : `as the decimal ${truncDec} or ${roundDec}`;

    return {
      questionText: `How many tablespoons are equivalent to $${teaspoons}$ teaspoons? ($${tspPerTbsp}$ teaspoons = 1 tablespoon)`,
      figureCode: null,
      options: [],
      correctAnswer: answerFraction,
      explanation: `The correct answer is $${num}/${den}$. It's given that $${tspPerTbsp}$ teaspoons is equivalent to 1 tablespoon. Therefore, $${teaspoons}$ teaspoons is equivalent to $(${teaspoons}\\text{ teaspoons})\\left(\\dfrac{1\\text{ tablespoon}}{${tspPerTbsp}\\text{ teaspoons}}\\right)$, which equals $${num}/${den}$ tablespoons. This can be entered as the fraction ${num}/${den} or ${decimalText}.`
    };
  }
};
