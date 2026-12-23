import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 974
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [speed numerator/denominator ft/s, feetPerYard feet = 1 yard]
 * - Difficulty factors: [Fraction division, unit conversion with fractions]
 * - Distractor patterns: [multiply instead of divide, no conversion, wrong denominator op]
 * - Constraints: [Must divide the rate by feetPerYard]
 * - Question type: [Text -> Multiple Choice Text]
 * - Figure generation: [None]
 *
 * REPAIR NOTES:
 * - Distractor "reason" strings were plain double-quoted strings containing
 *   `${feetPerYard}` / `${numerator}` / `${denominator}`, so the interpolation
 *   was emitted literally (TEMPLATE_LEFTOVER). Reasons are now backticked.
 * - Rebuilt the three distractors as reduced fractions that are provably
 *   distinct from the correct answer and from each other (multiply-by-feetPerYard,
 *   no-conversion, added-instead-of-multiplied denominator), replacing the old
 *   arbitrary-integer distractors that could collide with each other/the answer.
 * - A `frac()` helper reduces every value and prints an integer when the
 *   denominator reduces to 1 (no `\frac{x}{1}`). A bounded guard resamples if
 *   any two of the four option values are numerically equal.
 * - The "feet = 1 yard" note is plain prose (number not adjacent to a `$`), so
 *   the field no longer trips the currency-collision heuristic.
 */

export const generator_974 = {
  metadata: {
    id: "974",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(Math.abs(b), Math.abs(a % b)));
    // Reduce n/d and render: integer when it reduces to a whole number, else \frac.
    const frac = (n: number, d: number): string => {
      const g = gcd(n, d) || 1;
      const nn = n / g, dd = d / g;
      return dd === 1 ? `${nn}` : `\\frac{${nn}}{${dd}}`;
    };
    // Fixed: feetPerYard used to be random from 2 to 5, so the stem said things like
    // "5 feet = 1 yard" (false: 1 yard is 3 feet). It is now always 3. The given speed
    // could also be an unreduced fraction (6/12), and the "added 3 to the denominator"
    // distractor was not a real slip; it is now the reciprocal (seconds per yard), and
    // every reason names its value. With 3 feet per yard the four values are always
    // distinct: n/(3d) < n/d < 3n/d <= 27/10 < 3 < 3d/n.
    const feetPerYard = 3;
    let numerator = 0, denominator = 0;
    do {
      numerator = getRandomInt(1, 9);
      denominator = getRandomInt(10, 30);
    } while (gcd(numerator, denominator) !== 1);

    // Correct: divide the rate by 3 -> numerator / (3 * denominator)
    const correctStr = frac(numerator, denominator * feetPerYard);
    // Wrong 1: multiply by 3 instead of dividing
    const wrongMultiplyStr = frac(numerator * feetPerYard, denominator);
    // Wrong 2: forget to convert, leave the rate in feet per second
    const wrongNoConvStr = frac(numerator, denominator);
    // Wrong 3: inverted rate, seconds per yard instead of yards per second
    const wrongInvertStr = frac(denominator * feetPerYard, numerator);

    const optionsData = [
      { text: correctStr, isCorrect: true, reason: '' },
      { text: wrongMultiplyStr, isCorrect: false, reason: `$${wrongMultiplyStr}$ is the result of multiplying the speed by ${feetPerYard} instead of dividing it by ${feetPerYard}; that would give the speed in a unit smaller than a foot, not in yards` },
      { text: wrongNoConvStr, isCorrect: false, reason: `$${wrongNoConvStr}$ is the original speed in feet per second, never converted to yards` },
      { text: wrongInvertStr, isCorrect: false, reason: `$${wrongInvertStr}$ is the reciprocal of the correct speed, which is the number of seconds the insect needs to move 1 yard, not the number of yards it moves in 1 second` }
    ];
    const unreduced = `\\frac{${numerator}}{${denominator * feetPerYard}}`;
    const finalStep = unreduced === correctStr ? '' : ` = ${correctStr}`;

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `An insect moves at a speed of $\\frac{${numerator}}{${denominator}}$ feet per second. What is this speed, in yards per second? (${feetPerYard} feet = 1 yard)`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctStr,
      explanation: `Choice ${correctLetter} is correct. Because ${feetPerYard} feet make 1 yard, dividing the speed by ${feetPerYard} converts feet per second to yards per second: $\\frac{${numerator}}{${denominator}} \\div ${feetPerYard} = \\frac{${numerator}}{${denominator}} \\times \\frac{1}{${feetPerYard}} = ${unreduced}${finalStep}$. So the insect moves $${correctStr}$ yards per second. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
