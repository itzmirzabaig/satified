import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1297
 * Skill: Circles (Central Angles)
 * Difficulty: Hard
 * 
 * Description: Relationship between central angle and intercepted arc measure.
 * Fixes:
 * - Replaced double-escaped `\\\\circ` with standard LaTeX `^\\circ` inside math delimiters.
 */
export const generator_1297 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // ----------------------------------------------------------------------
    // 1. GENERATE VALUES
    // ----------------------------------------------------------------------
    const arcMeasure = getRandomInt(45, 150);
    
    // ----------------------------------------------------------------------
    // 2. RETURN DATA
    // ----------------------------------------------------------------------
    return {
      questionText: `Point $O$ is the center of a circle. The measure of arc $RS$ on this circle is $${arcMeasure}^\\circ$. What is the measure, in degrees, of its associated angle $ROS$?`,
      figureCode: null,
      options: [], // Fill-in-the-blank
      correctAnswer: arcMeasure.toString(),
      // Before: the explanation was broken into labeled lines ("Given:", "Therefore:")
      // with <br/> tags and display math, and repeated the answer at the end. Now it
      // is one plain paragraph.
      explanation: `The correct answer is ${arcMeasure}. Angle $ROS$ is a central angle: its vertex is the center of the circle, $O$, and its sides pass through the endpoints of arc $RS$. The measure of an arc is equal to the measure of the central angle associated with it. Since the measure of arc $RS$ is $${arcMeasure}^\\circ$, the measure of angle $ROS$ is also $${arcMeasure}^\\circ$.`
    };
  }
};