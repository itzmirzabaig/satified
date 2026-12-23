import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 859
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [length: 4, width: 9, height: 10 (single-digit)]
 * - Difficulty factors: [Rectangular prism volume, simple multiplication]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [All dimensions single-digit for medium difficulty]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_859 = {
  metadata: {
    id: "859",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  // Fixed (Q1330): the explanation did not start with "The correct answer is N.", its numbers and
  // the × signs sat outside math, volumes of 1,000 or more had no comma, and every draw asked for
  // the volume. Now it asks for the volume or for one missing dimension (length, width or height)
  // given the volume, the explanation starts with the answer, and every value is typeset.
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES). Volume is exact by construction.
    const length = getRandomInt(3, 8);
    const width = getRandomInt(5, 12);
    const height = getRandomInt(8, 15);

    // STEP 2: Calculate volume
    const volume = length * width * height;
    const volText = volume.toLocaleString('en-US');          // plain text
    const volMath = volText.replace(/,/g, '{,}');            // inside $...$

    // STEP 3: Choose what is asked: the volume, or one missing dimension
    const asked = getRandomElement(['volume', 'length', 'width', 'height']);

    if (asked === 'volume') {
      return {
        questionText: `What is the volume, in cubic centimeters, of a right rectangular prism that has a length of ${length} centimeters, a width of ${width} centimeters, and a height of ${height} centimeters?`,
        figureCode: null,
        options: [],
        correctAnswer: volume.toString(),
        explanation: `The correct answer is ${volText}. The volume of a right rectangular prism is $V = lwh$, where $l$, $w$, and $h$ are its length, width, and height. Substituting $l = ${length}$, $w = ${width}$, and $h = ${height}$ gives $V = (${length})(${width})(${height}) = ${volMath}$, so the volume of the prism is $${volMath}$ cubic centimeters.`
      };
    }

    // Missing dimension: the other two are given along with the volume
    const dims = [
      { name: 'length', sym: 'l', val: length },
      { name: 'width', sym: 'w', val: width },
      { name: 'height', sym: 'h', val: height }
    ];
    const target = dims.find(d => d.name === asked)!;
    const [k1, k2] = shuffle(dims.filter(d => d.name !== asked));
    const knownProduct = k1.val * k2.val;

    return {
      questionText: `A right rectangular prism has a volume of ${volText} cubic centimeters. The ${k1.name} of the prism is ${k1.val} centimeters, and the ${k2.name} is ${k2.val} centimeters. What is the ${target.name}, in centimeters, of the prism?`,
      figureCode: null,
      options: [],
      correctAnswer: target.val.toString(),
      explanation: `The correct answer is ${target.val}. The volume of a right rectangular prism is $V = lwh$, where $l$, $w$, and $h$ are its length, width, and height. Substituting $V = ${volMath}$, $${k1.sym} = ${k1.val}$, and $${k2.sym} = ${k2.val}$ gives $${volMath} = (${k1.val})(${k2.val})${target.sym}$, or $${volMath} = ${knownProduct}${target.sym}$. Dividing both sides by $${knownProduct}$ gives $${target.sym} = \\dfrac{${volMath}}{${knownProduct}} = ${target.val}$, so the ${target.name} of the prism is $${target.val}$ centimeters.`
    };
  }
};
