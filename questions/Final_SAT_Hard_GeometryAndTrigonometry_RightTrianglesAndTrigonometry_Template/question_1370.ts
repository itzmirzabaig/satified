import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1370
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [hypotenuse: 58, isosceles right triangle]
 * - Difficulty factors: [Isosceles right triangle properties, perimeter calculation with radicals]
 * - Constraints: [Leg = hypotenuse/√2 = hypotenuse×√2/2]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Isosceles right triangle with hypotenuse labeled]
 */

export const generator_1370 = {
  metadata: {
    id: "1370",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Original: Hypotenuse = 58
    // Leg = 58/√2 = 58√2/2 = 29√2
    // Perimeter = 2(29√2) + 58 = 58√2 + 58 = 58 + 58√2
    
    // Generate hypotenuse as 2×prime for clean leg = prime×√2
    const primes = [23, 29, 31, 37, 41, 43, 47, 53, 59];
    const prime = getRandomElement(primes);
    const hypotenuse = 2 * prime;
    
    // Isosceles right triangle: right angle at bottom-left vertex, two equal legs
    // (horizontal + vertical), hypotenuse across the top-right. Hypotenuse labeled
    // with its length. Plain SVG, pixel space (legs equal so it renders as 45-45-90).
    const W = 450, H = 300;
    const rx = 90,  ry = 240;          // right-angle vertex (bottom-left)
    const leg = 160;                   // equal legs in px (figure is schematic)
    const px_ = rx + leg, py_ = ry;    // bottom-right vertex
    const qx = rx,        qy = ry - leg; // top-left vertex
    const rm = 14;
    const mafsCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">`
      // Before: blue triangle, and the congruence marks ran parallel to each leg and
      // floated beside it (reading as = and ||). Now one tick crosses each leg at a
      // right angle, and the figure uses currentColor.
      + `<polygon points="${rx},${ry} ${px_},${py_} ${qx},${qy}" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`
      + `<path d="M ${rx + rm},${ry} L ${rx + rm},${ry - rm} L ${rx},${ry - rm}" fill="none" stroke="currentColor" stroke-width="1.2"/>`
      + `<path d="M ${rx + leg / 2},${ry - 7} l 0,14" stroke="currentColor" stroke-width="1.5"/>`
      + `<path d="M ${rx - 7},${ry - leg / 2} l 14,0" stroke="currentColor" stroke-width="1.5"/>`
      + `<text x="${(px_ + qx) / 2 + 10}" y="${(py_ + qy) / 2 - 6}" text-anchor="middle" font-size="14" fill="currentColor">${hypotenuse}</text>`
      + `</svg></div>`;

    // Before: one wrong choice was h + 2h√2 (not a real slip), reasons named no
    // values, and the explanation used the hyphenated 45-45-90. Now the wrong
    // choices are one leg, the two legs without the hypotenuse, and the hypotenuse
    // plus only one leg (as on the original question).
    const optionsData = [
      { text: `$${prime}\\sqrt{2}$`, isCorrect: false, reason: `$${prime}\\sqrt{2}$ is the length of one leg, not the perimeter` },
      { text: `$${hypotenuse}\\sqrt{2}$`, isCorrect: false, reason: `$${hypotenuse}\\sqrt{2}$ is $2(${prime}\\sqrt{2})$, the sum of the two legs, which leaves out the hypotenuse` },
      { text: `$${hypotenuse} + ${hypotenuse}\\sqrt{2}$`, isCorrect: true, reason: '' },
      { text: `$${hypotenuse} + ${prime}\\sqrt{2}$`, isCorrect: false, reason: `$${hypotenuse} + ${prime}\\sqrt{2}$ adds only one leg to the hypotenuse; the triangle has two legs of length $${prime}\\sqrt{2}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. An isosceles right triangle has two legs of equal length $s$, so by the Pythagorean theorem $s^2 + s^2 = ${hypotenuse}^2$, which gives $s\\sqrt{2} = ${hypotenuse}$. So each leg has length $s = \\frac{${hypotenuse}}{\\sqrt{2}} = \\frac{${hypotenuse}\\sqrt{2}}{2} = ${prime}\\sqrt{2}$ inches. The perimeter is the two legs plus the hypotenuse: $2(${prime}\\sqrt{2}) + ${hypotenuse} = ${hypotenuse} + ${hypotenuse}\\sqrt{2}$ inches. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `An isosceles right triangle has a hypotenuse of length ${hypotenuse} inches. What is the perimeter, in inches, of this triangle?`,
      figureCode: mafsCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: `$${hypotenuse} + ${hypotenuse}\\sqrt{2}$`,
      explanation: explanation
    };
  }
};
