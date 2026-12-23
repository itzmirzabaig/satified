import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 855
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [edge: 41 (double-digit)]
 * - Difficulty factors: [Cube volume, cubing double-digit numbers]
 * - Distractor patterns: [A: 4×edge, B: edge², C: 6×edge² (surface area)]
 * - Constraints: [Edge length such that edge³ is manageable]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

// Fixed (Q1326): reasons used "incorrect;" instead of "incorrect because" and did not start with
// their value; choices were untypeset and the math values had no {,} commas; 4 times the edge
// (the perimeter of a face) was a weak slip; every draw asked for the volume in inches. Now it
// asks for the volume or the total surface area, the unit varies, all values are typeset with
// {,} commas, and each wrong choice is a real slip whose reason names its value.

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

const UNITS = ['inches', 'centimeters', 'feet', 'meters', 'millimeters'];

export const generator_855 = {
  metadata: {
    id: "855",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const edge = getRandomInt(30, 50); // Double-digit, as in the original (41)
    const unit = getRandomElement(UNITS);
    const askVolume = Math.random() < 0.5;

    const faceArea = edge * edge;
    const volume = faceArea * edge;
    const surfaceArea = 6 * faceArea;

    // For edge >= 30 the values 3s < s^2 < 4s^2 < 6s^2 < s^3 are all distinct.
    const optionsData = askVolume
      ? [
          { text: `$${fmt(volume)}$`, isCorrect: true, reason: '' },
          { text: `$${fmt(3 * edge)}$`, isCorrect: false,
            reason: `$${fmt(3 * edge)}$ is $3 \\cdot ${edge}$, which multiplies the edge length by $3$ instead of raising it to the third power` },
          { text: `$${fmt(faceArea)}$`, isCorrect: false,
            reason: `$${fmt(faceArea)}$ is $${edge}^2$, the area of one face of the cube, not its volume` },
          { text: `$${fmt(surfaceArea)}$`, isCorrect: false,
            reason: `$${fmt(surfaceArea)}$ is $6 \\cdot ${edge}^2$, the total surface area of the cube, not its volume` }
        ]
      : [
          { text: `$${fmt(surfaceArea)}$`, isCorrect: true, reason: '' },
          { text: `$${fmt(faceArea)}$`, isCorrect: false,
            reason: `$${fmt(faceArea)}$ is $${edge}^2$, the area of only one of the $6$ faces of the cube` },
          { text: `$${fmt(4 * faceArea)}$`, isCorrect: false,
            reason: `$${fmt(4 * faceArea)}$ is $4 \\cdot ${edge}^2$, the area of only the $4$ side faces, leaving out the top and bottom faces` },
          { text: `$${fmt(volume)}$`, isCorrect: false,
            reason: `$${fmt(volume)}$ is $${edge}^3$, the volume of the cube, not its surface area` }
        ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const solution = askVolume
      ? `The volume of a cube with edge length $s$ is $V = s^3$. With an edge length of $${edge}$ ${unit}, the volume is $${edge}^3 = ${fmt(volume)}$ cubic ${unit}.`
      : `A cube has $6$ congruent square faces, so the total surface area of a cube with edge length $s$ is $6s^2$. With an edge length of $${edge}$ ${unit}, each face has an area of $${edge}^2 = ${fmt(faceArea)}$ square ${unit}, so the total surface area is $6 \\cdot ${fmt(faceArea)} = ${fmt(surfaceArea)}$ square ${unit}.`;

    const explanation =
      `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    const questionText = askVolume
      ? `A cube has an edge length of $${edge}$ ${unit}. What is the volume, in cubic ${unit}, of the cube?`
      : `A cube has an edge length of $${edge}$ ${unit}. What is the total surface area, in square ${unit}, of the cube?`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
