import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1280
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [actual area derived from a clean model area and scale]
 * - Difficulty factors: [Area scaling by the SQUARE of the linear scale factor]
 * - Distractor patterns: [linear-scaling error, half-square error, unsquared model]
 * - Constraints: [answer-first construction => integer actualArea and clean modelArea]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_1280 = {
  metadata: {
    id: "1280",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Answer-first construction so every value is a clean integer:
    // choose the model area and the scale denominator, then define the actual
    // area as modelArea * denom^2. Because area scales by (1/denom)^2, the model
    // area is exactly actualArea / denom^2.
    // Before: two wrong choices were arbitrary (double the model area, a
    // rounded quarter of the actual area) with vague reasons, collisions were
    // dodged by adding a random number (making the reason false), reasons did
    // not name values, and an actual area of 1,000 or more had no comma.
    // Now the model area is j*d so every wrong choice is an exact, real slip:
    //   j*d^2      linear factor only (divided by d once)
    //   j*d^2 / 2  squared 1/d as 1/(2d)  (j*d kept even so this is an integer)
    //   j          divided by d^3, the volume factor
    // These are pairwise distinct and differ from j*d for every d >= 3.
    let scaleDenominator = getRandomInt(3, 8);              // linear scale = 1/d
    let j = getRandomInt(2, 5);
    while ((j * scaleDenominator) % 2 !== 0) {
      scaleDenominator = getRandomInt(3, 8);
      j = getRandomInt(2, 5);
    }
    const d = scaleDenominator;
    const modelArea = j * d;                                // answer
    const actualArea = modelArea * d * d;                   // integer, at most 2,560

    const fmt = (n: number) => n.toLocaleString('en-US');
    const mfmt = (n: number) => fmt(n).replace(/,/g, '{,}');

    const dLinear = actualArea / d;            // = j d^2
    const dTwoD = actualArea / (2 * d);        // = j d^2 / 2
    const dCubed = actualArea / (d * d * d);   // = j

    const correctText = fmt(modelArea);

    const optionsData = [
      { text: correctText, isCorrect: true, reason: "" },
      { text: fmt(dLinear), isCorrect: false, reason: `${fmt(dLinear)} is the result of multiplying the actual area by the linear scale factor $\\frac{1}{${d}}$ instead of by its square, $\\frac{1}{${d * d}}$` },
      { text: fmt(dTwoD), isCorrect: false, reason: `${fmt(dTwoD)} is the result of squaring $\\frac{1}{${d}}$ as $\\frac{1}{2(${d})} = \\frac{1}{${2 * d}}$ instead of $\\frac{1}{${d * d}}$` },
      { text: fmt(dCubed), isCorrect: false, reason: `${fmt(dCubed)} is the result of dividing the actual area by $${d}^3 = ${d * d * d}$, the factor for volume, instead of by $${d}^2 = ${d * d}$` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The floor of a ballroom has an area of ${fmt(actualArea)} square meters. An architect creates a scale model of the floor of the ballroom, where the length of each side of the model is $\\frac{1}{${scaleDenominator}}$ times the length of the corresponding side of the actual floor of the ballroom. What is the area, in square meters, of the scale model?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. When every linear dimension is scaled by a factor of $\\frac{1}{${scaleDenominator}}$, area scales by the square of that factor: $\\left(\\frac{1}{${scaleDenominator}}\\right)^2 = \\frac{1}{${scaleDenominator * scaleDenominator}}$. Therefore the model area is $\\frac{${mfmt(actualArea)}}{${scaleDenominator * scaleDenominator}} = ${modelArea}$ square meters. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
