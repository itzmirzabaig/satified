import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1339
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [angle B = 139°, angle D = 174°, answer: 47°]
 * - Difficulty factors: [Parallel lines, pentagon angles, exterior angles, transversals]
 * - Distractor patterns: [N/A - fill in the blank]
 * - Constraints: [AB || DE, convex pentagon, angle sum properties]
 * - Question type: [Text→Fill in the blank]
 */

export const generator_1339 = {
  metadata: {
    id: "1339",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the explanation wrote \\\\parallel (four backslashes), so it showed as
    // the italic word "ABparallelDE", called the angles alternate interior angles
    // when they are same side interior angles, and did not start with the answer.
    // Now it draws the line through C parallel to AB and DE and shows each step.
    const explain = (aB: number, aD: number, eB: number, eD: number, aC: number) =>
      `The correct answer is ${aC}. Draw line $\\ell$ through $C$ parallel to $\\overline{AB}$, so $\\ell$ is also parallel to $\\overline{DE}$. Line $\\ell$ splits angle $C$ into two angles, one next to $\\overline{BC}$ and one next to $\\overline{CD}$. ` +
      `Segment $BC$ is a transversal of the parallel lines $AB$ and $\\ell$, so angle $B$ and the part of angle $C$ next to $\\overline{BC}$ are same side interior angles, which are supplementary. That part measures $180 - ${aB} = ${eB}$ degrees. ` +
      `In the same way, segment $CD$ is a transversal of the parallel lines $\\ell$ and $DE$, so the part of angle $C$ next to $\\overline{CD}$ measures $180 - ${aD} = ${eD}$ degrees. ` +
      `Therefore the measure of angle $C$ is $${eB} + ${eD} = ${aC}$ degrees.`;

    // STEP 1: Generate angles that work with the exterior angle logic
    const angleB = getRandomInt(130, 145);
    const exteriorB = 180 - angleB;
    
    const angleD = getRandomInt(165, 175);
    const exteriorD = 180 - angleD;
    
    // STEP 2: Calculate angle C using exterior angle theorem
    const angleC = exteriorB + exteriorD;
    
    // Verify it's a reasonable angle for a convex pentagon
    if (angleC >= 30 && angleC <= 70) {
      return {
        questionText: `In convex pentagon $ABCDE$, segment $AB$ is parallel to segment $DE$. The measure of angle $B$ is ${angleB} degrees, and the measure of angle $D$ is ${angleD} degrees. What is the measure, in degrees, of angle $C$?`,
        figureCode: null,
        options: [],
        correctAnswer: angleC.toString(),
        explanation: explain(angleB, angleD, exteriorB, exteriorD, angleC)
      };
    }
    
    // Fallback with guaranteed valid values
    const fallbackAngleB = 139;
    const fallbackAngleD = 174;
    const fallbackExteriorB = 41;
    const fallbackExteriorD = 6;
    const fallbackAngleC = 47;
    
    return {
      questionText: `In convex pentagon $ABCDE$, segment $AB$ is parallel to segment $DE$. The measure of angle $B$ is ${fallbackAngleB} degrees, and the measure of angle $D$ is ${fallbackAngleD} degrees. What is the measure, in degrees, of angle $C$?`,
      figureCode: null,
      options: [],
      correctAnswer: fallbackAngleC.toString(),
      explanation: explain(fallbackAngleB, fallbackAngleD, fallbackExteriorB, fallbackExteriorD, fallbackAngleC)
    };
  }
};
