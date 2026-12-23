import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 844
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [radius K: 4, area L: 100π]
 * - Difficulty factors: [Circle area, sum of areas]
 * - Distractor patterns: [A: sum of radii ×π, B: sum of diameters ×π, C: area of L only]
 * - Constraints: [Should produce clean answer]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_844 = {
  metadata: {
    id: "844",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  // Fixed (Q1315): the choices were written as "73\pi" with no $...$, so TeX showed as raw text;
  // the reasons used "incorrect;" instead of "incorrect because" and did not name their values;
  // and every draw asked for the total area. Now the choices are typeset, each reason names its
  // value and slip, and the question asks for either the total area or how much greater the area
  // of circle L is than the area of circle K.
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    const radiusK = getRandomInt(3, 6);
    const radiusL = getRandomInt(8, 12);
    const askTotal = getRandomInt(0, 1) === 1;

    // STEP 2: Derived values, as coefficients of pi. The question gives K's radius and L's area.
    const areaK = radiusK * radiusK;
    const areaL = radiusL * radiusL;
    const answer = askTotal ? areaK + areaL : areaL - areaK;

    // STEP 3: Distractors, each a real slip. A student who finds L's radius ($\sqrt{areaL}$) and then
    // combines radii or diameters instead of areas, or who uses circle L's area alone.
    // Distinct for rK in [3,6], rL in [8,12]: the answer is at least 64 - 36 = 28 (difference) or
    // 73 (total); radii give at most 18, diameters at most 36 (total) or 18 (difference), and areaL
    // differs from the answer by areaK >= 9 and is at least 64. Checked exhaustively over the ranges.
    const op = askTotal ? '+' : '-';
    const radii = askTotal ? radiusK + radiusL : radiusL - radiusK;
    const diameters = askTotal ? 2 * radiusK + 2 * radiusL : 2 * radiusL - 2 * radiusK;
    const word = askTotal ? 'sum' : 'difference';
    const radiusLNote = `the radius of circle $L$ is $${radiusL}$ because $${radiusL}^2 = ${areaL}$`;
    const first = (a: number, b: number) => askTotal ? `${a} + ${b}` : `${b} - ${a}`;

    const optionsData = [
      { text: `$${answer}\\pi$`, isCorrect: true, reason: '' },
      {
        text: `$${radii}\\pi$`, isCorrect: false,
        reason: `$${radii}\\pi$ uses the ${word} of the radii, $${first(radiusK, radiusL)} = ${radii}$, instead of the ${word} of the areas (${radiusLNote})`
      },
      {
        text: `$${diameters}\\pi$`, isCorrect: false,
        reason: `$${diameters}\\pi$ uses the ${word} of the diameters, $${first(2 * radiusK, 2 * radiusL)} = ${diameters}$, instead of the ${word} of the areas`
      },
      {
        text: `$${areaL}\\pi$`, isCorrect: false,
        reason: `$${areaL}\\pi$ is the area of circle $L$ alone, leaving out the area of circle $K$`
      }
    ];

    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 5: Build the stem and explanation from the same live variables.
    const ask = askTotal
      ? `What is the total area, in mm², of circles $K$ and $L$?`
      : `How much greater, in mm², is the area of circle $L$ than the area of circle $K$?`;
    const combine = askTotal
      ? `The total area is $${areaK}\\pi + ${areaL}\\pi = ${answer}\\pi$ mm².`
      : `Subtracting the areas gives $${areaL}\\pi - ${areaK}\\pi = ${answer}\\pi$ mm².`;
    const explanation = `Choice ${correctOption.letter} is correct. The area of a circle with radius $r$ is $\\pi r^2$, so the area of circle $K$ is $\\pi(${radiusK})^2 = ${areaK}\\pi$ mm². The area of circle $L$ is given as $${areaL}\\pi$ mm². ${combine} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `Circle $K$ has a radius of ${radiusK} millimeters (mm). Circle $L$ has an area of $${areaL}\\pi$ mm². ${ask}`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
