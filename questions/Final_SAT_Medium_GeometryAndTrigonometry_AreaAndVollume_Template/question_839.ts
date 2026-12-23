import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 839
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [volume: 377, base area: 13 (both specific)]
 * - Difficulty factors: [Cylinder volume formula manipulation, V = Bh]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Volume must be divisible by base area for integer height]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_839 = {
  metadata: {
    id: "839",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  // Fixed (Q1310): the explanation did not start with "The correct answer is N.", a number sat
  // outside math ("Dividing both sides by 19"), and every draw asked for the height. Now it asks
  // for the height (given the base area) or the base area (given the height), the explanation
  // starts with the answer, and every value is typeset.
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES). Volume = B * h is exact by construction.
    const height = getRandomInt(20, 40);
    const baseArea = getRandomInt(10, 20);
    const volume = baseArea * height;
    const askBase = getRandomInt(0, 1) === 1;

    if (askBase) {
      return {
        questionText: `A right circular cylinder has a volume of ${volume} cubic centimeters. The height of the cylinder is ${height} centimeters. What is the area, in square centimeters, of the base of the cylinder?`,
        figureCode: null,
        options: [],
        correctAnswer: baseArea.toString(),
        explanation: `The correct answer is ${baseArea}. The volume of a right circular cylinder is $V = Bh$, where $B$ is the area of the base and $h$ is the height. Substituting $V = ${volume}$ and $h = ${height}$ gives $${volume} = ${height}B$. Dividing both sides by $${height}$ gives $B = \\dfrac{${volume}}{${height}} = ${baseArea}$, so the area of the base is $${baseArea}$ square centimeters.`
      };
    }

    return {
      questionText: `A right circular cylinder has a volume of ${volume} cubic centimeters. The area of the base of the cylinder is ${baseArea} square centimeters. What is the height, in centimeters, of the cylinder?`,
      figureCode: null,
      options: [],
      correctAnswer: height.toString(),
      explanation: `The correct answer is ${height}. The volume of a right circular cylinder is $V = Bh$, where $B$ is the area of the base and $h$ is the height. Substituting $V = ${volume}$ and $B = ${baseArea}$ gives $${volume} = ${baseArea}h$. Dividing both sides by $${baseArea}$ gives $h = \\dfrac{${volume}}{${baseArea}} = ${height}$, so the height of the cylinder is $${height}$ centimeters.`
    };
  }
};
