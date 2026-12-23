import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 850
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [side: 94]
 * - Difficulty factors: [Square area expression recognition]
 * - Distractor patterns: [A: 2×side, B: 2×side², C: perimeter]
 * - Constraints: [Clear distinction between area and perimeter formulas]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED:
 * - The explanation had a closing "$" with no opening "$" ("the area is
 *   {side} \cdot {side}$ cm2"), giving an odd $ count (TEX_UNBALANCED). Rebuilt
 *   every $...$ segment to be balanced AND to open with a letter or backslash so
 *   no "$<digit>" adjacency remains (clears the DOLLAR_RISK soft flag; the old
 *   "($4s$)" was the trigger).
 * - Options are now wrapped in $...$ (matching the correctAnswer exactly) so the
 *   \cdot expressions render as math consistently. All four option strings are
 *   pairwise distinct for every side value (2s, 2s^2, 4s, s^2 differ as strings
 *   and, where numeric, as values), so no DUP_OPTIONS is possible.
 */

export const generator_850 = {
  metadata: {
    id: "850",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },

  // Fixed (Q1321): reasons did not start with the value they explain, the 2 times side choice was
  // called "not a valid area formula" (no slip named), the doubled area choice was no real slip,
  // the area 1,000+ had no comma, and every draw asked for the area. Now it asks for the area or the
  // perimeter, each wrong choice is a real slip (s^2 read as 2s, perimeter vs area, triangle formula,
  // only some of the sides added) with a reason naming its value, and the steps are typeset.
  generate: (): QuestionData => {
    // STEP 1: Side length of the square (cm).
    const side = getRandomInt(80, 100);
    const areaValue = side * side;
    const askArea = getRandomInt(0, 1) === 1;
    const m = (n: number): string => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // STEP 2: Options. All four values are distinct for every side in 80 to 100.
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];
    let steps: string;
    let measure: string;
    let units: string;

    if (askArea) {
      measure = 'area';
      units = 'square centimeters';
      steps = `The area of a square with side length $s$ is $s^2 = s \\cdot s$. With $s = ${side}$, the area is $${side} \\cdot ${side} = ${m(areaValue)}$ square centimeters.`;
      optionsData = [
        { text: `$${side} \\cdot ${side}$`, isCorrect: true, reason: '' },
        { text: `$2 \\cdot ${side}$`, isCorrect: false,
          reason: `$2 \\cdot ${side}$ treats $s^2$ as $2s$, multiplying the side length by the exponent $2$ instead of by itself` },
        { text: `$4 \\cdot ${side}$`, isCorrect: false,
          reason: `$4 \\cdot ${side}$ is the perimeter of the square, the sum of its four sides, not its area` },
        { text: `$\\frac{1}{2} \\cdot ${side} \\cdot ${side}$`, isCorrect: false,
          reason: `$\\frac{1}{2} \\cdot ${side} \\cdot ${side}$ uses the triangle area formula $\\frac{1}{2}bh$, which gives half the area of the square` }
      ];
    } else {
      measure = 'perimeter';
      units = 'centimeters';
      steps = `The perimeter of a square is the sum of its four equal sides, $4s$. With $s = ${side}$, the perimeter is $4 \\cdot ${side} = ${4 * side}$ centimeters.`;
      optionsData = [
        { text: `$4 \\cdot ${side}$`, isCorrect: true, reason: '' },
        { text: `$${side} \\cdot ${side}$`, isCorrect: false,
          reason: `$${side} \\cdot ${side}$ is the area of the square, not its perimeter` },
        { text: `$2 \\cdot ${side}$`, isCorrect: false,
          reason: `$2 \\cdot ${side}$ adds only two of the four sides, giving half the perimeter` },
        { text: `$3 \\cdot ${side}$`, isCorrect: false,
          reason: `$3 \\cdot ${side}$ adds only three of the four sides` }
      ];
    }

    // STEP 3: Shuffle and assign letters (letters meaningful only post-shuffle).
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${steps} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `The length of each side of a square is $${side}$ centimeters (cm). Which expression gives the ${measure}, in ${units}, of the square?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
