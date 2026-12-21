import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 769
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [threshold: 100, ranges given in options]
 * - Difficulty factors: [Range interpretation, "more than" threshold]
 * - Distractor patterns: [B/C/D = ranges entirely below threshold]
 * - Constraints: [Correct range must be entirely > threshold; wrongs entirely < threshold]
 * - Question type: [Conceptual -> Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED:
 * - correctAnswer now EXACTLY equals the correct option's text.
 * - Added a bounded-retry uniqueness guard: the old wrong2/wrong3 ranges could
 *   overlap and produce identical option strings (DUP_OPTIONS). Now every
 *   option string is guaranteed distinct.
 * - Threshold is stated in prose (no bare "$100$" beside "$h$"), so no
 *   "$<digit>" pairs with a math "$" (clears DOLLAR_RISK).
 * - Explanation numbers/letters computed from the same live variables and the
 *   shuffled array.
 */

export const generator_769 = {
  metadata: {
    id: "769",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1240): the three wrong choices were all random ranges entirely below the cutoff,
  // their reasons named no values and were near copies of each other ("also entirely below",
  // "well below"), numbers in the explanation were outside math, options used a raw "<" and
  // the question always asked for a tall species. Now the question asks for either a tall
  // (more than) or a short (less than) species, each wrong choice is a real slip (a range that
  // crosses the cutoff, chosen by checking only one bound; a range that stops at the cutoff;
  // the opposite side of the cutoff), and each reason names its values.
  generate: (): QuestionData => {
    // STEP 1: Cutoff, unit and which kind of species is asked for.
    const T = getRandomInt(80, 150);
    const unit = getRandomInt(0, 1) === 0 ? 'centimeters' : 'inches';
    const tall = getRandomInt(0, 1) === 0;
    const kind = tall ? 'tall' : 'short';
    const cmpWord = tall ? 'more than' : 'less than';
    const ineq = (lo: number, hi: number) => `$${lo} \\lt h \\lt ${hi}$`;

    // STEP 2: Four ranges, built on fixed sides of the cutoff, so their values always differ.
    let correct: { lo: number; hi: number };
    let cross: { lo: number; hi: number };     // crosses the cutoff
    let edge: { lo: number; hi: number };      // stops at the cutoff on the wrong side
    let opposite: { lo: number; hi: number };  // entirely on the wrong side
    if (tall) {
      const cLo = T + getRandomInt(5, 15);
      correct = { lo: cLo, hi: cLo + getRandomInt(20, 50) };
      cross = { lo: T - getRandomInt(5, 15), hi: T + getRandomInt(10, 40) };
      edge = { lo: T - getRandomInt(15, 40), hi: T };
      const oHi = T - getRandomInt(5, 15);
      opposite = { lo: oHi - getRandomInt(20, 50), hi: oHi };
    } else {
      const cHi = T - getRandomInt(5, 15);
      correct = { lo: cHi - getRandomInt(20, 50), hi: cHi };
      cross = { lo: T - getRandomInt(10, 40), hi: T + getRandomInt(5, 15) };
      edge = { lo: T, hi: T + getRandomInt(15, 40) };
      const oLo = T + getRandomInt(5, 15);
      opposite = { lo: oLo, hi: oLo + getRandomInt(20, 50) };
    }

    // STEP 3: Options with a reason for each wrong choice.
    const crossReason = tall
      ? `${ineq(cross.lo, cross.hi)} includes heights between $${cross.lo}$ and $${T}$ ${unit}, which are not more than $${T}$ ${unit}; this range comes from checking only that the upper bound, $${cross.hi}$, is more than $${T}$`
      : `${ineq(cross.lo, cross.hi)} includes heights between $${T}$ and $${cross.hi}$ ${unit}, which are not less than $${T}$ ${unit}; this range comes from checking only that the lower bound, $${cross.lo}$, is less than $${T}$`;
    const edgeReason = tall
      ? `every height in ${ineq(edge.lo, edge.hi)} is less than $${T}$ ${unit}; this range only ends at the cutoff of $${T}$, so it describes heights up to the cutoff rather than heights more than it`
      : `every height in ${ineq(edge.lo, edge.hi)} is more than $${T}$ ${unit}; this range only starts at the cutoff of $${T}$, so it describes heights past the cutoff rather than heights less than it`;
    const oppositeReason = tall
      ? `every height in ${ineq(opposite.lo, opposite.hi)} is less than $${T}$ ${unit}, so this range describes plants shorter than the cutoff, which reverses the meaning of more than`
      : `every height in ${ineq(opposite.lo, opposite.hi)} is more than $${T}$ ${unit}, so this range describes plants taller than the cutoff, which reverses the meaning of less than`;

    const optionsData = [
      { text: ineq(correct.lo, correct.hi), isCorrect: true, reason: '' },
      { text: ineq(cross.lo, cross.hi), isCorrect: false, reason: crossReason },
      { text: ineq(edge.lo, edge.hi), isCorrect: false, reason: edgeReason },
      { text: ineq(opposite.lo, opposite.hi), isCorrect: false, reason: oppositeReason }
    ];

    // STEP 4: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 5: Explanation.
    const solution = tall
      ? `A plant species is tall if its typical height when fully grown is more than $${T}$ ${unit}, so every possible height $h$ must be more than $${T}$. In ${ineq(correct.lo, correct.hi)}, every height $h$ is greater than $${correct.lo}$, and $${correct.lo} \\gt ${T}$. So every possible height is more than $${T}$ ${unit}, and this inequality represents a tall plant species.`
      : `A plant species is short if its typical height when fully grown is less than $${T}$ ${unit}, so every possible height $h$ must be less than $${T}$. In ${ineq(correct.lo, correct.hi)}, every height $h$ is less than $${correct.hi}$, and $${correct.hi} \\lt ${T}$. So every possible height is less than $${T}$ ${unit}, and this inequality represents a short plant species.`;
    const explanation =
      `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 6: Return.
    return {
      questionText: `A botanist classifies a species of plant as ${kind} if its typical height when fully grown is ${cmpWord} ${T} ${unit}. Each of the following inequalities represents the possible heights $h$, in ${unit}, for a specific plant species when fully grown. Which inequality represents the possible heights $h$, in ${unit}, for a ${kind} plant species?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
