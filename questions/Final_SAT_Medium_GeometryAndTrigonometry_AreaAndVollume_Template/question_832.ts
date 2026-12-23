import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 832
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [height: 8, volume: 216]
 * - Difficulty factors: [Triangular prism volume, solving for base area]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Volume divisible by height for integer base area]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_832 = {
  metadata: {
    id: "832",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  // Fixed (Q1303): the explanation did not start with "The correct answer is N.", numbers sat
  // outside math ("Dividing both sides by 7", "38 cm²"), and every draw asked for the base area.
  // Now it asks for the base area (given the height) or the height (given the base area), the
  // explanation starts with the answer, and every value is typeset.
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES). Volume = B * h is exact by construction.
    const height = getRandomInt(5, 12);
    const baseArea = getRandomInt(20, 40);
    const volume = baseArea * height;
    const askBase = getRandomInt(0, 1) === 1;
    const formulaNote = `(The volume of a triangular prism is equal to $Bh$, where $B$ is the area of the base and $h$ is the height of the prism.)`;

    if (askBase) {
      return {
        questionText: `A triangular prism has a height of ${height} centimeters (cm) and a volume of ${volume} cm³. What is the area, in cm², of the base of the prism? ${formulaNote}`,
        figureCode: null,
        options: [],
        correctAnswer: baseArea.toString(),
        explanation: `The correct answer is ${baseArea}. The volume of a triangular prism is $V = Bh$, where $B$ is the area of the base and $h$ is the height. Substituting $V = ${volume}$ and $h = ${height}$ gives $${volume} = ${height}B$. Dividing both sides by $${height}$ gives $B = \\dfrac{${volume}}{${height}} = ${baseArea}$, so the area of the base is $${baseArea}$ cm².`
      };
    }

    return {
      questionText: `A triangular prism has a base with an area of ${baseArea} square centimeters (cm²) and a volume of ${volume} cm³. What is the height, in centimeters, of the prism? ${formulaNote}`,
      figureCode: null,
      options: [],
      correctAnswer: height.toString(),
      explanation: `The correct answer is ${height}. The volume of a triangular prism is $V = Bh$, where $B$ is the area of the base and $h$ is the height. Substituting $V = ${volume}$ and $B = ${baseArea}$ gives $${volume} = ${baseArea}h$. Dividing both sides by $${baseArea}$ gives $h = \\dfrac{${volume}}{${baseArea}} = ${height}$, so the height of the prism is $${height}$ centimeters.`
    };
  }
};
