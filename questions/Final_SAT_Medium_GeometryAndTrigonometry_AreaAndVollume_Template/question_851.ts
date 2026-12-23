import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 851
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [diameter: 8, height: 12]
 * - Difficulty factors: [Cylinder volume, diameter to radius conversion]
 * - Distractor patterns: [A: base area (16π), B: lateral area (96π), D: using diameter as radius]
 * - Constraints: [Numbers must work cleanly with π]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED (the word "pi" showing instead of the symbol — two stacked bugs):
 * - Options: all four were `${value}\\\\pi` — FOUR backslashes in source (a
 *   literal double backslash at runtime) AND no $...$ delimiters, so they
 *   rendered as raw "576\\pi" text. Now two-backslash \pi wrapped in $...$.
 * - Explanation: the same \\\\pi inside otherwise-valid $...$ segments — the
 *   renderer treated \\ as a row break and printed "pi" as italic text.
 *   All occurrences are now the standard two-in-source form. No question
 *   logic changed.
 */

// Fixed (Q1322): reasons used "incorrect;" instead of "incorrect because" and did not start with
// their values; values of 1,000 or more (like 1694\pi) had no comma; every draw gave the diameter
// and asked for the volume in inches. Now each draw gives the diameter or the radius and asks for
// the volume, or gives the volume and the diameter and asks for the height; units vary; every
// value is typeset with {,} commas; each wrong choice is a real slip whose reason names its value.

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
const UNITS = [
  { one: 'inch', many: 'inches' },
  { one: 'centimeter', many: 'centimeters' },
  { one: 'foot', many: 'feet' },
  { one: 'meter', many: 'meters' }
];

export const generator_851 = {
  metadata: {
    id: "851",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const mode = getRandomElement(['volumeFromDiameter', 'volumeFromRadius', 'heightFromVolume'] as const);
    const unit = getRandomElement(UNITS);
    const radius = getRandomInt(6, 12);
    const diameter = 2 * radius;
    // Height is a multiple of 4 in the height mode so every wrong choice there is a whole number.
    let height = mode === 'heightFromVolume' ? 4 * getRandomInt(2, 6) : getRandomInt(10, 16);
    // With a radius given, the unsquared slip rh would equal the base area r^2 when h = r.
    while (mode === 'volumeFromRadius' && height === radius) height = getRandomInt(10, 16);
    const baseArea = radius * radius;
    const volume = baseArea * height;

    let questionText: string;
    let steps: string;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];

    if (mode === 'heightFromVolume') {
      // Options h, rh, rh/2, h/4 are distinct because r >= 6 and h >= 8.
      const noSquare = radius * height;       // divided by r instead of r^2
      const lateral = (radius * height) / 2;  // used the lateral area 2*pi*r*h = V
      const dAsR = height / 4;                // used the diameter as the radius
      optionsData = [
        { text: `$${height}$`, isCorrect: true, reason: '' },
        { text: `$${fmt(noSquare)}$`, isCorrect: false,
          reason: `$${fmt(noSquare)}$ is the result of dividing $${fmt(volume)}\\pi$ by $${radius}\\pi$, which forgets to square the radius` },
        { text: `$${fmt(lateral)}$`, isCorrect: false,
          reason: `$${fmt(lateral)}$ is the result of setting the lateral area $2\\pi rh = 2\\pi(${radius})h$ equal to the volume instead of using $\\pi r^2 h$` },
        { text: `$${dAsR}$`, isCorrect: false,
          reason: `$${dAsR}$ is the result of using the diameter, $${diameter}$, as the radius: $\\pi(${diameter})^2 h = ${fmt(volume)}\\pi$ gives $h = ${dAsR}$` }
      ];
      questionText = `A right circular cylinder has a volume of $${fmt(volume)}\\pi$ cubic ${unit.many} and a base with a diameter of $${diameter}$ ${unit.many}. What is the height, in ${unit.many}, of the cylinder?`;
      steps = `The radius is half the diameter: $\\frac{${diameter}}{2} = ${radius}$. The volume of a cylinder is $V = \\pi r^2 h$, so $${fmt(volume)}\\pi = \\pi(${radius})^2 h = ${baseArea}\\pi h$. Dividing both sides by $${baseArea}\\pi$ gives $h = ${height}$.`;
    } else {
      const lateralCoef = diameter * height; // 2*pi*r*h
      const givenRadius = mode === 'volumeFromRadius';
      // Third slip: with a diameter given, using it as the radius; with a radius given, not squaring it.
      const third = givenRadius
        ? { value: radius * height,
            reason: (v: string) => `${v} is $\\pi(${radius})(${height})$, which multiplies by the radius instead of the square of the radius` }
        : { value: diameter * diameter * height,
            reason: (v: string) => `${v} is $\\pi(${diameter})^2(${height})$, which uses the diameter, $${diameter}$, instead of the radius, $${radius}$` };
      // Coefficients r^2, 2rh, r^2 h and (4r^2 h or rh) are distinct for r >= 6 and h >= 10.
      const t = (n: number) => `$${fmt(n)}\\pi$`;
      optionsData = [
        { text: t(volume), isCorrect: true, reason: '' },
        { text: t(baseArea), isCorrect: false,
          reason: `${t(baseArea)} is the area of the base, $\\pi r^2 = \\pi(${radius})^2$, which was not multiplied by the height` },
        { text: t(lateralCoef), isCorrect: false,
          reason: `${t(lateralCoef)} is the lateral area, $2\\pi rh = 2\\pi(${radius})(${height})$, not the volume` },
        { text: t(third.value), isCorrect: false, reason: third.reason(t(third.value)) }
      ];
      questionText = givenRadius
        ? `A right circular cylinder has a radius of $${radius}$ ${unit.many} and a height of $${height}$ ${unit.many}. What is the volume, in cubic ${unit.many}, of the cylinder?`
        : `A right circular cylinder has a diameter of $${diameter}$ ${unit.many} and a height of $${height}$ ${unit.many}. What is the volume, in cubic ${unit.many}, of the cylinder?`;
      steps = (givenRadius ? '' : `The radius is half the diameter: $\\frac{${diameter}}{2} = ${radius}$. `) +
        `The volume of a cylinder is $V = \\pi r^2 h = \\pi(${radius})^2(${height}) = \\pi(${baseArea})(${height}) = ${fmt(volume)}\\pi$ cubic ${unit.many}.`;
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${steps} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
