import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1290
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [radius: 168, perimeter: 3856, large numbers]
 * - Difficulty factors: [Tangent properties, Pythagorean theorem, large number arithmetic]
 * - Distractor patterns: [Tangent length instead of hypotenuse, calculation errors]
 * - Constraints: [Two tangent segments from external point are equal]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1290 = {
  metadata: {
    id: "1290",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Build GM (radius), MH (tangent) and GH from a scaled Pythagorean triple so
    // GH is a whole number.
    const triples = [[3, 4, 5], [5, 12, 13], [7, 24, 25], [8, 15, 17], [20, 21, 29]];
    const [a, b, c] = getRandomElement(triples);
    const scale = getRandomInt(20, 50);

    const radius = a * scale;
    const tangent = b * scale;
    const hypotenuse = c * scale;
    const perimeter = 2 * (radius + tangent);

    // Before: values of 1,000 or more had no thousands comma, one wrong choice was
    // "tangent minus radius" explained as "arithmetic errors", the reasons did not
    // name their values, and the explanation said "right-angled". Now each wrong
    // choice is a real slip.
    const distractorTangent = tangent;          // stops at MH
    const distractorDouble = 2 * tangent;       // forgets to divide 2MH by 2
    const distractorSum = radius + tangent;     // adds the legs instead of using the Pythagorean theorem

    const values = [distractorTangent, distractorDouble, distractorSum, hypotenuse];
    if (new Set(values).size !== 4) {
      return generator_1290.generate();
    }

    const fmt = (n: number) => n.toLocaleString('en-US');
    const fmtM = (n: number) => fmt(n).replace(/,/g, '{,}');

    const optionsData = [
      { text: fmt(distractorTangent), isCorrect: false, reason: `${fmt(distractorTangent)} is the length of tangent segment $MH$, not the distance from $G$ to $H$` },
      { text: fmt(distractorDouble), isCorrect: false, reason: `${fmt(distractorDouble)} is $MH + NH$, the value of $2MH$ before dividing by 2` },
      { text: fmt(distractorSum), isCorrect: false, reason: `${fmt(distractorSum)} is $GM + MH$, which adds the two legs of right triangle $GMH$ instead of using the Pythagorean theorem` },
      { text: fmt(hypotenuse), isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A circle has center $G$, and points $M$ and $N$ lie on the circle. Line segments $MH$ and $NH$ are tangent to the circle at points $M$ and $N$, respectively. If the radius of the circle is ${fmt(radius)} millimeters and the perimeter of quadrilateral $GMHN$ is ${fmt(perimeter)} millimeters, what is the distance, in millimeters, between points $G$ and $H$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The two tangent segments drawn to a circle from the same outside point have equal lengths, so $MH = NH$. Also $GM = GN = ${fmtM(radius)}$ because both are radii. The perimeter of $GMHN$ is $GM + MH + HN + NG = ${fmtM(radius)} + MH + MH + ${fmtM(radius)} = ${fmtM(perimeter)}$, so $2MH = ${fmtM(perimeter)} - ${fmtM(2 * radius)} = ${fmtM(2 * tangent)}$ and $MH = ${fmtM(tangent)}$. A tangent line is perpendicular to the radius at the point of tangency, so triangle $GMH$ is a right triangle with its right angle at $M$ and hypotenuse $GH$. By the Pythagorean theorem, $GH = \\sqrt{${fmtM(radius)}^{2} + ${fmtM(tangent)}^{2}} = \\sqrt{${fmtM(radius * radius)} + ${fmtM(tangent * tangent)}} = \\sqrt{${fmtM(radius * radius + tangent * tangent)}} = ${fmtM(hypotenuse)}$ millimeters. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
