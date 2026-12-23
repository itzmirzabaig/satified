import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 831
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [scale factor: 246]
 * - Difficulty factors: [Area scaling with linear dimension, squaring scale factor]
 * - Distractor patterns: [B: 2×scale, C: scale itself, D: scale/2]
 * - Constraints: [Scale factor should be such that scale² is large but manageable]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

// Fixed (Q1302): the explanation wrote "2 \\times" with four backslashes in the file, so a stray
// backslash showed on the page; reasons used "incorrect;" instead of "incorrect because" and named
// no values in math, and one wrong choice (half the scale factor) was no real slip; choices and
// 65025 were untypeset with no comma; every draw was squares and area. Now the figure varies
// (square, equilateral triangle, regular hexagon, circle for area; cube, sphere for volume), all
// steps are typeset with {,} commas, and the wrong choices are real slips (the scale factor
// itself, multiplying by the exponent instead of raising to it, and using the wrong power), each
// reason naming its value.

type Shape = {
  name: string;      // "square"
  has: string;       // "side lengths that are" / "a radius that is"
  of: string;        // "side lengths" / "radius" (as in "the side lengths of square B")
  one: string;       // "side length" / "radius" (singular, for the explanation)
  measure: 'area' | 'volume';
  formula: (x: string) => string; // TeX formula in terms of the length x
};

const SHAPES: Shape[] = [
  { name: 'square', has: 'side lengths that are', of: 'side lengths', one: 'side length', measure: 'area',
    formula: x => `${x}^2` },
  { name: 'equilateral triangle', has: 'side lengths that are', of: 'side lengths', one: 'side length', measure: 'area',
    formula: x => `\\frac{\\sqrt{3}}{4}${x}^2` },
  { name: 'regular hexagon', has: 'side lengths that are', of: 'side lengths', one: 'side length', measure: 'area',
    formula: x => `\\frac{3\\sqrt{3}}{2}${x}^2` },
  { name: 'circle', has: 'a radius that is', of: 'radius', one: 'radius', measure: 'area',
    formula: x => `\\pi ${x}^2` },
  { name: 'cube', has: 'edge lengths that are', of: 'edge lengths', one: 'edge length', measure: 'volume',
    formula: x => `${x}^3` },
  { name: 'sphere', has: 'a radius that is', of: 'radius', one: 'radius', measure: 'volume',
    formula: x => `\\frac{4}{3}\\pi ${x}^3` }
];

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

export const generator_831 = {
  metadata: {
    id: "831",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const shape = getRandomElement(SHAPES);
    const isArea = shape.measure === 'area';
    const measure = shape.measure;
    // Area keeps the original range (like 246); volume uses smaller factors so s^3 stays readable.
    const s = isArea ? getRandomInt(200, 300) : getRandomInt(20, 60);
    const power = isArea ? 2 : 3;
    const otherPower = isArea ? 3 : 2;
    const k = s ** power;
    const other = s ** otherPower;
    const timesWrong = power * s; // multiplied by the exponent instead of raising to it

    // s, power*s, s^2 and s^3 are distinct for s >= 4, which always holds here.
    const optionsData = [
      { text: `$${fmt(k)}$`, isCorrect: true, reason: '' },
      { text: `$${fmt(s)}$`, isCorrect: false,
        reason: `$${fmt(s)}$ is the scale factor itself, which compares the ${shape.one === 'radius' ? 'radii' : shape.one + 's'} of the two figures, not their ${measure}s` },
      { text: `$${fmt(timesWrong)}$`, isCorrect: false,
        reason: `$${fmt(timesWrong)}$ is $${power} \\cdot ${s}$, which multiplies the scale factor by $${power}$ instead of raising it to the power $${power}$` },
      { text: `$${fmt(other)}$`, isCorrect: false,
        reason: `$${fmt(other)}$ is $${s}^${otherPower}$, which raises the scale factor to the power $${otherPower}$ instead of $${power}$, as if ${isArea ? 'comparing volumes of solids, but area depends on only two dimensions' : 'comparing areas, but volume depends on three dimensions'}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const name = shape.name.charAt(0).toUpperCase() + shape.name.slice(1);
    const fB = shape.formula('x');
    const fA = shape.formula(`(${s}x)`);
    // Plain x^2 or x^3 needs no parentheses around it; formulas with a coefficient get them.
    const g = (t: string) => (fB.startsWith('x') ? t : `\\left(${t}\\right)`);
    const explanation =
      `Choice ${correctOption.letter} is correct. Let the ${shape.one} of ${shape.name} B be $x$. Then the ${shape.one} of ${shape.name} A is $${s}x$. ` +
      `The ${measure} of ${shape.name} B is $${fB}$, and the ${measure} of ${shape.name} A is $${fA} = ${s}^${power}${g(fB)} = ${fmt(k)}${g(fB)}$. ` +
      `So the ${measure} of ${shape.name} A is $${fmt(k)}$ times the ${measure} of ${shape.name} B, and $k = ${fmt(k)}$. ` +
      `In general, when every length of a figure is multiplied by a scale factor, its ${measure} is multiplied by the ${isArea ? 'square' : 'cube'} of the scale factor. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `${name} A has ${shape.has} $${s}$ times the ${shape.of} of ${shape.name} B. The ${measure} of ${shape.name} A is $k$ times the ${measure} of ${shape.name} B. What is the value of $k$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
