import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 887
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [base angles: 35-55 degrees]
 * - Difficulty factors: [Isosceles triangle properties, triangle sum theorem]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [Two angles equal, sum = 180]
 * - Question type: [No Figure→Fill in the blank]
 * - Figure generation: [null]
 */

export const generator_887 = {
  metadata: {
    id: "887",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },
  
  // Fixed (Q1358): the explanation wrote the degree and angle signs, the names and the
  // subtraction "180 - 92" (a hyphen as a minus sign) as plain text outside math, used "It's",
  // and every draw gave the two equal angles K and L and asked for angle J. Now the steps are
  // typeset, the vertex with the different angle varies, and it asks either for that angle
  // (given the two equal angles) or for one of the two equal angles (given the other angle).
  generate: (): QuestionData => {
    // STEP 1: Choose the vertex whose angle differs from the two equal angles.
    const names = ['J', 'K', 'L'];
    const apexIndex = getRandomInt(0, 2);
    const apex = names[apexIndex];
    const [b1, b2] = names.filter((_, i) => i !== apexIndex);
    const askApex = getRandomInt(0, 1) === 0;

    if (askApex) {
      // Given the two equal angles, find the third. Equal angles 35 to 55 degrees.
      const baseAngle = getRandomInt(35, 55);
      const apexAngle = 180 - 2 * baseAngle;
      return {
        questionText: `In triangle $JKL$, the measures of $\\angle ${b1}$ and $\\angle ${b2}$ are each $${baseAngle}^{\\circ}$. What is the measure of $\\angle ${apex}$, in degrees? (Disregard the degree symbol when entering your answer.)`,
        figureCode: null,
        options: [],
        correctAnswer: apexAngle.toString(),
        explanation: `The correct answer is ${apexAngle}. The sum of the measures of the interior angles of a triangle is $180^{\\circ}$. It is given that in triangle $JKL$, the measures of $\\angle ${b1}$ and $\\angle ${b2}$ are each $${baseAngle}^{\\circ}$. Adding the measures, in degrees, of $\\angle ${b1}$ and $\\angle ${b2}$ gives $${baseAngle} + ${baseAngle}$, or $${2 * baseAngle}$. Therefore, the measure of $\\angle ${apex}$, in degrees, is $180 - ${2 * baseAngle}$, or $${apexAngle}$.`
      };
    }

    // Given the third angle, find one of the two equal angles. Even third angle 40 to 120
    // degrees, so each equal angle is a whole number from 30 to 70.
    const apexAngle = getRandomInt(20, 60) * 2;
    const baseAngle = (180 - apexAngle) / 2;
    const asked = getRandomInt(0, 1) === 0 ? b1 : b2;
    return {
      questionText: `In triangle $JKL$, $\\angle ${b1}$ and $\\angle ${b2}$ have equal measures, and the measure of $\\angle ${apex}$ is $${apexAngle}^{\\circ}$. What is the measure of $\\angle ${asked}$, in degrees? (Disregard the degree symbol when entering your answer.)`,
      figureCode: null,
      options: [],
      correctAnswer: baseAngle.toString(),
      explanation: `The correct answer is ${baseAngle}. The sum of the measures of the interior angles of a triangle is $180^{\\circ}$. It is given that the measure of $\\angle ${apex}$ is $${apexAngle}^{\\circ}$, so the measures, in degrees, of $\\angle ${b1}$ and $\\angle ${b2}$ add up to $180 - ${apexAngle}$, or $${180 - apexAngle}$. Since $\\angle ${b1}$ and $\\angle ${b2}$ have equal measures, each measure, in degrees, is $\\frac{${180 - apexAngle}}{2}$, or $${baseAngle}$. Therefore, the measure of $\\angle ${asked}$, in degrees, is $${baseAngle}$.`
    };
  }
};
