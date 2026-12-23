import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 840
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [base: 56, height: 112]
 * - Difficulty factors: [Triangle area, larger numbers]
 * - Distractor patterns: [A: base+height, B: quartered, D: no 1/2 factor]
 * - Constraints: [Product should be even for clean division]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

// Fixed (Q1311): the explanation wrote \\\\frac (four backslashes in the file), so a stray
// backslash showed on the page; odd base times odd height gave a decimal area and a decimal
// "quartered" choice; the area in the explanation had no comma; reasons used "incorrect;" instead
// of "incorrect because" and named no values; choices were untypeset; every draw asked for the
// area. Now the base and height are even (so every value is a whole number), it asks for the area
// or for a missing base or height given the area, values are typeset with {,} commas, and each
// wrong choice is a real slip whose reason names its value.

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
const evenIn = (lo: number, hi: number) => 2 * getRandomInt(Math.ceil(lo / 2), Math.floor(hi / 2));
const mult4In = (lo: number, hi: number) => 4 * getRandomInt(Math.ceil(lo / 4), Math.floor(hi / 4));

export const generator_840 = {
  metadata: {
    id: "840",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const mode = getRandomElement(['area', 'height', 'base'] as const);

    // Base stays in the original range 50 to 60 and height in 100 to 120. Both are even so the
    // area (bh/2) and the halved choice (bh/4) are whole numbers; a missing length is a multiple
    // of 4 so its half and quarter (used by wrong choices) are whole numbers too.
    const base = mode === 'base' ? mult4In(50, 60) : evenIn(50, 60);
    const height = mode === 'height' ? mult4In(100, 120) : evenIn(100, 120);
    const product = base * height;
    const area = product / 2;

    let questionText: string;
    let solution: string;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];

    if (mode === 'area') {
      questionText = `A triangle has a base length of $${base}$ centimeters and a height of $${height}$ centimeters. What is the area, in square centimeters, of the triangle?`;
      solution = `The area of a triangle is $\\frac{1}{2}bh$, where $b$ is the length of the base and $h$ is the height. Substituting $b = ${base}$ and $h = ${height}$ gives $\\frac{1}{2}(${base})(${height}) = \\frac{${fmt(product)}}{2} = ${fmt(area)}$. So the area of the triangle is $${fmt(area)}$ square centimeters.`;
      // b + h (about 160), bh/4, bh/2 and bh are always distinct here.
      optionsData = [
        { text: `$${fmt(area)}$`, isCorrect: true, reason: '' },
        { text: `$${fmt(base + height)}$`, isCorrect: false,
          reason: `$${fmt(base + height)}$ is $${base} + ${height}$, which adds the base and the height instead of multiplying them` },
        { text: `$${fmt(product / 4)}$`, isCorrect: false,
          reason: `$${fmt(product / 4)}$ is $\\frac{${base}}{2} \\cdot \\frac{${height}}{2}$, which halves both the base and the height instead of halving their product once` },
        { text: `$${fmt(product)}$`, isCorrect: false,
          reason: `$${fmt(product)}$ is $${base} \\cdot ${height}$, which leaves out the factor $\\frac{1}{2}$ and gives the area of a rectangle with these dimensions` }
      ];
    } else {
      const findHeight = mode === 'height';
      const unknown = findHeight ? height : base;
      const known = findHeight ? base : height;
      const unknownName = findHeight ? 'height' : 'length of the base';
      const knownName = findHeight ? 'length of the base' : 'height';
      const v = findHeight ? 'h' : 'b';
      const half = known / 2;
      questionText = findHeight
        ? `A triangle has an area of $${fmt(area)}$ square centimeters and a base length of $${base}$ centimeters. What is the height, in centimeters, of the triangle?`
        : `A triangle has an area of $${fmt(area)}$ square centimeters and a height of $${height}$ centimeters. What is the length, in centimeters, of the base of the triangle?`;
      solution = `The area of a triangle is $\\frac{1}{2}bh$, where $b$ is the length of the base and $h$ is the height. Substituting the area $${fmt(area)}$ and $${findHeight ? 'b' : 'h'} = ${known}$ gives $${fmt(area)} = \\frac{1}{2}(${known})${v}$, or $${fmt(area)} = ${half}${v}$. Dividing both sides by $${half}$ gives $${v} = \\frac{${fmt(area)}}{${half}} = ${unknown}$. So the ${unknownName} of the triangle is $${unknown}$ centimeters.`;
      // unknown, unknown/2, unknown/4 and the product (over 5,000) are always distinct.
      optionsData = [
        { text: `$${unknown}$`, isCorrect: true, reason: '' },
        { text: `$${unknown / 2}$`, isCorrect: false,
          reason: `$${unknown / 2}$ is $\\frac{${fmt(area)}}{${known}}$, which divides the area by the ${knownName} without doubling it first, as if the area of a triangle were the base times the height` },
        { text: `$${unknown / 4}$`, isCorrect: false,
          reason: `$${unknown / 4}$ is $\\frac{${fmt(area)}}{2 \\cdot ${known}}$, which divides the area by $2$ instead of multiplying it by $2$` },
        { text: `$${fmt(product)}$`, isCorrect: false,
          reason: `$${fmt(product)}$ is $2 \\cdot ${fmt(area)}$, which doubles the area but never divides by the ${knownName}` }
      ];
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
