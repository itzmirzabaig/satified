import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 835
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [radius A: 16, height: 50, increase: 25%]
 * - Difficulty factors: [Percentage increase, cylinder volume with scaled radius]
 * - Distractor patterns: [A: volume A, C: calculation error, D: 25²×50]
 * - Constraints: [25% increase gives clean numbers: 16→20]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

// Fixed (Q1306): volumes of 1,000 or more had no commas, the reasons named values outside math
// ("radius 16", "25%") and did not start with the value, one wrong choice (using the 25 in 25% as
// the radius) was not a natural slip, and every draw used a 25% increase and asked for the
// volume of B. Now the increase is 20%, 25% or 50%, it asks for the volume of B or how much
// greater that volume is than the volume of A, every value is typeset with {,} commas, and each
// wrong choice is a real slip with a reason that names its value.

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
const piText = (n: number) => `$${fmt(n)}\\pi$`;

// radiusA is a multiple of the denominator of the scale factor, so the new radius and every
// coefficient of pi are exact integers (no rounding).
const PLANS = [
  { pct: 20, num: 6, den: 5, radii: [10, 15, 20] },
  { pct: 25, num: 5, den: 4, radii: [8, 12, 16] },
  { pct: 50, num: 3, den: 2, radii: [6, 8, 10, 12] }
];

type Opt = { val: number; isCorrect: boolean; reason: string };

export const generator_835 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Random values.
    const plan = getRandomElement(PLANS);
    const { pct, num, den } = plan;
    const radiusA = getRandomElement(plan.radii);
    const height = getRandomInt(40, 60);
    const askDifference = getRandomInt(0, 1) === 1;

    // STEP 2: Derived values (all exact integers; volumes are coefficients of pi).
    const radiusB = (radiusA * num) / den;
    const volumeA = radiusA * radiusA * height;
    const volumeB = radiusB * radiusB * height;
    const frac = `\\frac{${num}}{${den}}`;

    const findB =
      `A $${pct}\\%$ increase multiplies the radius by $1 + \\frac{${pct}}{100} = ${frac}$, so the radius of container B is $${frac} \\cdot ${radiusA} = ${radiusB}$ centimeters. ` +
      `The volume of a cylinder is $V = \\pi r^2 h$, so the volume of container B is $\\pi (${radiusB})^2 (${height}) = ${fmt(volumeB)}\\pi$ cubic centimeters.`;

    let optionsData: Opt[];
    let ask: string;
    let solution: string;

    if (!askDifference) {
      ask = `What is the volume, in cubic centimeters, of container B?`;
      solution = findB;
      const unitsLonger = radiusA + pct;               // read "pct% longer" as "pct centimeters longer"
      const volUnits = unitsLonger * unitsLonger * height;
      const volScaled = (volumeA * num) / den;         // increased the volume, not the radius, by pct%
      optionsData = [
        { val: volumeB, isCorrect: true, reason: '' },
        { val: volumeA, isCorrect: false,
          reason: `${piText(volumeA)} is the volume of container A, $\\pi (${radiusA})^2 (${height})$, which does not increase the radius` },
        { val: volScaled, isCorrect: false,
          reason: `${piText(volScaled)} is $${frac} \\cdot ${fmt(volumeA)}\\pi$, which increases the volume of container A by $${pct}\\%$ instead of increasing the radius by $${pct}\\%$` },
        { val: volUnits, isCorrect: false,
          reason: `${piText(volUnits)} uses a radius of $${radiusA} + ${pct} = ${unitsLonger}$, which makes the radius $${pct}$ centimeters longer instead of $${pct}\\%$ longer` }
      ];
    } else {
      ask = `How many cubic centimeters greater is the volume of container B than the volume of container A?`;
      const diff = volumeB - volumeA;
      const volPct = (volumeA * (num - den)) / den;    // assumed the volume also grows by pct%
      const dr = radiusB - radiusA;
      const volDr = dr * dr * height;                  // used the increase in the radius as the radius
      solution =
        findB +
        ` The volume of container A is $\\pi (${radiusA})^2 (${height}) = ${fmt(volumeA)}\\pi$ cubic centimeters. ` +
        `So the volume of container B is $${fmt(volumeB)}\\pi - ${fmt(volumeA)}\\pi = ${fmt(diff)}\\pi$ cubic centimeters greater than the volume of container A.`;
      optionsData = [
        { val: diff, isCorrect: true, reason: '' },
        { val: volumeB, isCorrect: false,
          reason: `${piText(volumeB)} is the volume of container B itself, without subtracting the volume of container A` },
        { val: volPct, isCorrect: false,
          reason: `${piText(volPct)} is $${pct}\\%$ of the volume of container A, which assumes the volume increases by $${pct}\\%$; since the volume depends on the square of the radius, it increases by more than that` },
        { val: volDr, isCorrect: false,
          reason: `${piText(volDr)} is $\\pi (${dr})^2 (${height})$, which uses the increase in the radius, $${radiusB} - ${radiusA} = ${dr}$, as the radius` }
      ];
    }

    // The four values are distinct by construction for every plan; this redraw is a safety net.
    if (new Set(optionsData.map(o => o.val)).size !== 4) return generator_835.generate();

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: piText(opt.val),
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation =
      `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `A manufacturing company produces two sizes of cylindrical containers that each have a height of ${height} centimeters. The radius of container A is ${radiusA} centimeters, and the radius of container B is ${pct}% longer than the radius of container A. ${ask}`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
