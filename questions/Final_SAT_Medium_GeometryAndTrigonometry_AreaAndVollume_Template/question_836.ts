import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 836
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [side X: 12 (double-digit), ratio: 2]
 * - Difficulty factors: [Perimeter scaling, proportional reasoning]
 * - Distractor patterns: [A: 6 (halved), B: 10 (unrelated), C: 14 (added 2)]
 * - Constraints: [Ratio must be integer for clean answer]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

// Fixed (Q1307): the explanation wrote "\\times" with four backslashes in the file, so a stray
// backslash showed, and its $ signs were unpaired, so math and prose ran together; reasons used
// "incorrect;" and named no values; two wrong choices were side length minus 2 ("not related")
// and plus 2, which are not real slips, and halving could give a decimal like 8.5; every draw
// asked for the side length. Now it asks for the side length or the area of square Y, the ratio
// is 2, 3 or 5, every value is typeset, and each wrong choice is a real slip with a reason that
// names its value.

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

// The side of square X is a multiple of the ratio, so "divided by the ratio" stays a whole number.
// Ratio 4 is left out: then 4 times the side of X (the perimeter of X) equals the correct side of Y.
const PLANS = [
  { k: 2, sides: [10, 12, 14, 16, 18, 20] },
  { k: 3, sides: [12, 15, 18] },
  { k: 5, sides: [10, 15, 20] }
];

type Opt = { val: number; isCorrect: boolean; reason: string };

export const generator_836 = {
  metadata: {
    id: "836",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Random values.
    const plan = getRandomElement(PLANS);
    const k = plan.k;
    const sideX = getRandomElement(plan.sides);
    const askArea = getRandomInt(0, 1) === 1;

    // STEP 2: Derived values.
    const perimeterX = 4 * sideX;
    const perimeterY = k * perimeterX;
    const sideY = perimeterY / 4; // = k * sideX
    const areaY = sideY * sideY;
    const areaX = sideX * sideX;

    const findSide =
      `The perimeter of square X is $4 \\cdot ${sideX} = ${perimeterX}$ centimeters, so the perimeter of square Y is $${k} \\cdot ${perimeterX} = ${perimeterY}$ centimeters. ` +
      `A square has $4$ sides of equal length, so each side of square Y is $\\frac{${perimeterY}}{4} = ${sideY}$ centimeters.`;

    let optionsData: Opt[];
    let ask: string;
    let solution: string;

    if (!askArea) {
      ask = `What is the side length, in centimeters, of square Y?`;
      solution = findSide;
      optionsData = [
        { val: sideY, isCorrect: true, reason: '' },
        { val: perimeterY, isCorrect: false,
          reason: `$${fmt(perimeterY)}$ is the perimeter of square Y, not the length of one of its sides` },
        { val: perimeterX, isCorrect: false,
          reason: `$${perimeterX}$ is the perimeter of square X, $4 \\cdot ${sideX}$, not the side length of square Y` },
        { val: sideX / k, isCorrect: false,
          reason: `$${sideX / k}$ is $\\frac{${sideX}}{${k}}$, which divides the side length of square X by $${k}$ instead of multiplying it by $${k}$` }
      ];
    } else {
      ask = `What is the area, in square centimeters, of square Y?`;
      solution = findSide + ` So the area of square Y is $${sideY}^2 = ${fmt(areaY)}$ square centimeters.`;
      const kAreaX = k * areaX; // multiplied the area of X by k, as if area scaled like perimeter
      optionsData = [
        { val: areaY, isCorrect: true, reason: '' },
        { val: kAreaX, isCorrect: false,
          reason: `$${fmt(kAreaX)}$ is $${k}$ times the area of square X, $${k} \\cdot ${sideX}^2$; but when the side length is multiplied by $${k}$, the area is multiplied by $${k}^2 = ${k * k}$` },
        { val: sideY, isCorrect: false,
          reason: `$${sideY}$ is the side length of square Y, not its area` },
        { val: perimeterY, isCorrect: false,
          reason: `$${fmt(perimeterY)}$ is the perimeter of square Y, not its area` }
      ];
    }

    // The four values are distinct by construction for every plan; this redraw is a safety net.
    if (new Set(optionsData.map(o => o.val)).size !== 4) return generator_836.generate();

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: `$${fmt(opt.val)}$`,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation =
      `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `Square X has a side length of ${sideX} centimeters. The perimeter of square Y is ${k} times the perimeter of square X. ${ask}`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
