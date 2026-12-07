import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1308
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [radius: single digit (9), perimeter: double digit (31)]
 * - Difficulty factors: [Isosceles triangle properties, basic algebra]
 * - Distractor patterns: [Confusing with right triangle, using wrong formula]
 * - Constraints: [Triangle inequality satisfied automatically with radii]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * Review fix: one wrong choice was radius times sqrt(2) rounded to a tenth and shown as an exact
 * value (an isosceles right triangle is never implied here), the reasons started with "this"
 * instead of the value, and QR was always longer than the radius. Now the wrong choices are
 * real slips: subtracting only one radius, taking QR to be a diameter, and taking QR to be equal
 * to the radius (equilateral). QR can now be shorter or longer than the radius.
 */

export const generator_1308 = {
  metadata: {
    id: "1308",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const radius = getRandomInt(5, 12);
    const twoRadii = 2 * radius;

    // 0 < QR < 2r (triangle inequality) and QR != r (otherwise the equilateral slip is correct).
    // With QR != r all four values r, 2r, r + QR and QR are distinct.
    let qrLength = radius;
    while (qrLength === radius) qrLength = getRandomInt(3, twoRadii - 1);
    const perimeter = twoRadii + qrLength;
    const oneRadius = perimeter - radius;

    const optionsData = [
      { text: `${qrLength}`, isCorrect: true, reason: '' },
      { text: `${oneRadius}`, isCorrect: false, reason: `${oneRadius} is $${perimeter}-${radius}$, which subtracts only one radius from the perimeter instead of both $\\overline{PQ}$ and $\\overline{PR}$` },
      { text: `${twoRadii}`, isCorrect: false, reason: `${twoRadii} is the diameter of the circle; $\\overline{QR}$ is a chord that does not pass through the center $P$, since $Q$, $P$, and $R$ form a triangle` },
      { text: `${radius}`, isCorrect: false, reason: `${radius} is the radius, which assumes triangle $PQR$ is equilateral; then the perimeter would be $3(${radius})=${3 * radius}$ inches, not ${perimeter} inches` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `Points $Q$ and $R$ lie on a circle with center $P$. The radius of this circle is ${radius} inches. Triangle $PQR$ has a perimeter of ${perimeter} inches. What is the length, in inches, of $\\overline{QR}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Because $P$ is the center and $Q$ and $R$ lie on the circle, $\\overline{PQ}$ and $\\overline{PR}$ are both radii, each ${radius} inches long. The perimeter is $PQ+PR+QR=${radius}+${radius}+QR=${perimeter}$, so $QR=${perimeter}-${twoRadii}=${qrLength}$ inches. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
