import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 770
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [length: 50, width: x, perimeter: <= 210]
 * - Difficulty factors: [Perimeter formula, inequality setup]
 * - Distractor patterns: [B = wrong inequality sign, C = wrong formula, D = wrong formula and sign]
 * - Constraints: [2(length) + 2x <= maxPerimeter]
 * - Question type: [Word Problem -> Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED:
 * - correctAnswer now EXACTLY equals the correct option's text.
 * - length and maxPerimeter are stated in prose (no bare "$50$" beside "$x$"),
 *   and the explanation's perimeter expression is written "P = 2x + ..." so no
 *   math segment starts with a bare digit (clears DOLLAR_RISK).
 * - Explanation numbers/letters come from the same live variables and the
 *   shuffled array. The four options are always distinct (2*length != length
 *   since length >= 40, and the two signs differ).
 */

export const generator_770 = {
  metadata: {
    id: "770",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1241): the wrong choices' reasons named no values (and quoted the signs as
  // "$\geq$"), numbers in the explanation were outside math, the fourth choice combined two
  // slips at once, and every draw gave the length, used inches and said "at most". Now the
  // known side (length or width), the unit and "at most" or "at least" vary, the fourth choice
  // is the common slip of using the area instead of the perimeter, and each reason names its
  // values.
  generate: (): QuestionData => {
    // STEP 1: Which side is known, its value, the unit and the direction of the limit.
    const knowLength = getRandomInt(0, 1) === 0;
    const side = knowLength ? 'length' : 'width';
    const other = knowLength ? 'width' : 'length';
    const unit = ['inches', 'centimeters', 'feet'][getRandomInt(0, 2)];
    const atMost = getRandomInt(0, 1) === 0;
    const limitWord = atMost ? 'at most' : 'at least';
    const sign = atMost ? '\\leq' : '\\geq';
    const wrongSign = atMost ? '\\geq' : '\\leq';
    const wrongWord = atMost ? 'at least' : 'at most';

    // A known length stays longer than the width bound, and a known width stays shorter than
    // the length bound, so the rectangle reads naturally.
    const k = knowLength ? getRandomInt(40, 80) : getRandomInt(20, 45);
    const extra = knowLength ? getRandomInt(20, 2 * k - 20) : getRandomInt(2 * k + 20, 2 * k + 120);
    const P = 2 * k + extra;
    const twoK = 2 * k;

    // STEP 2: Options. All four differ by value (the constant, the sign or the form differ).
    const optionsData = [
      { text: `$2x + ${twoK} ${sign} ${P}$`, isCorrect: true, reason: '' },
      { text: `$2x + ${twoK} ${wrongSign} ${P}$`, isCorrect: false,
        reason: `$2x + ${twoK} ${wrongSign} ${P}$ uses $${wrongSign}$, which means ${wrongWord}, but the perimeter is ${limitWord} $${P}$ ${unit}` },
      { text: `$2x + ${k} ${sign} ${P}$`, isCorrect: false,
        reason: `$2x + ${k} ${sign} ${P}$ counts the ${side} of $${k}$ ${unit} only once; a rectangle has two sides of this ${side}, so the perimeter includes $2(${k}) = ${twoK}$` },
      { text: `$${k}x ${sign} ${P}$`, isCorrect: false,
        reason: `$${k}x ${sign} ${P}$ uses the area of the rectangle, $${k}x$, instead of its perimeter` }
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 4: Explanation.
    const explanation =
      `Choice ${correctOption.letter} is correct. The perimeter of a rectangle is the sum of the lengths of its four sides: two sides equal to the length and two sides equal to the width. ` +
      `With a ${side} of $${k}$ ${unit} and a ${other} of $x$ ${unit}, the perimeter, in ${unit}, is $2(${k}) + 2x$, or $2x + ${twoK}$. ` +
      `The perimeter is ${limitWord} $${P}$ ${unit}, so $2x + ${twoK} ${sign} ${P}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return.
    return {
      questionText: `The ${side} of a rectangle is ${k} ${unit} and the ${other} is $x$ ${unit}. The perimeter of the rectangle is ${limitWord} ${P} ${unit}. Which inequality represents this situation?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
