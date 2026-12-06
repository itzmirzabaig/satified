import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1269
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sides: 2√2, 6√2, √80]
 * - Difficulty factors: [Identifying right triangle from sides, simplifying radicals, area calculation]
 * - Distractor patterns: [A: 8√2+√80 (perimeter-like), B: 12 (correct), C: 24√80 (wrong), D: 24 (forgot 1/2)]
 * - Constraints: [Must satisfy Pythagorean theorem]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_1269 = {
  metadata: {
    id: "1269",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the wrong-choice reasons were assigned by position after the
    // shuffle (so they described the wrong choices), one choice was a nonsense
    // value (twice the product of all three sides) with the reason "calculation
    // error", the two legs could be equal so the hypotenuse printed as sqrt(36),
    // the area could be a decimal, and the explanation used "Area =" and x signs
    // in plain text. Now each option carries its own reason, the third wrong
    // choice is the product of all three sides (multiplying the hypotenuse in),
    // legs differ, and the area is always a whole number.
    //
    // Legs a√b and c√b; hypotenuse √((a² + c²)b) left unsimplified, as on the SAT,
    // so the student must recognize it as the longest side.
    let base = 2, coeff1 = 2, coeff2 = 3, hypSq = 0;
    for (let tries = 0; tries < 200; tries++) {
      base = getRandomElement([2, 3]);
      coeff1 = getRandomInt(2, 4);
      coeff2 = getRandomInt(3, 6);
      if (coeff1 === coeff2) continue;
      if ((coeff1 * coeff2 * base) % 2 !== 0) continue;   // whole-number area
      hypSq = (coeff1 * coeff1 + coeff2 * coeff2) * base;
      if (Number.isInteger(Math.sqrt(hypSq))) continue;  // keep the hypotenuse a radical
      break;
    }

    const leg1 = `${coeff1}\\sqrt{${base}}`;
    const leg2 = `${coeff2}\\sqrt{${base}}`;
    const hypotenuse = `\\sqrt{${hypSq}}`;

    const legProduct = coeff1 * coeff2 * base;   // (a√b)(c√b)
    const area = legProduct / 2;

    const optionsData = [
      { text: `${area}`, isCorrect: true, reason: '' },
      { text: `${legProduct}`, isCorrect: false, reason: `${legProduct} is the product of the legs; the factor of $\\frac{1}{2}$ in the area formula was left out` },
      { text: `${coeff1 + coeff2}\\sqrt{${base}} + \\sqrt{${hypSq}}`, isCorrect: false, reason: `$${coeff1 + coeff2}\\sqrt{${base}} + \\sqrt{${hypSq}}$ is the perimeter of the triangle, the sum of its three side lengths, not its area` },
      { text: `${legProduct}\\sqrt{${hypSq}}`, isCorrect: false, reason: `$${legProduct}\\sqrt{${hypSq}}$ is the product of all three side lengths; the area uses only the two legs, and half of their product` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A right triangle has sides of length $${leg1}$, $${leg2}$, and $${hypotenuse}$ units. What is the area of the triangle, in square units?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The hypotenuse is the longest side. Since $(${leg1})^2 = ${coeff1 * coeff1 * base}$, $(${leg2})^2 = ${coeff2 * coeff2 * base}$, and $(${hypotenuse})^2 = ${hypSq}$, the longest side is $${hypotenuse}$, and indeed $${coeff1 * coeff1 * base} + ${coeff2 * coeff2 * base} = ${hypSq}$. So the legs are $${leg1}$ and $${leg2}$. The area of a right triangle is half the product of its legs: $\\frac{1}{2}(${leg1})(${leg2}) = \\frac{1}{2}(${coeff1 * coeff2})(${base}) = \\frac{1}{2}(${legProduct}) = ${area}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
