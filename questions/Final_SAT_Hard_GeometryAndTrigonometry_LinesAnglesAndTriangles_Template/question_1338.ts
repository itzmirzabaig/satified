import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1338
 * 
 * FIXES:
 * - Fixed LaTeX "Missing open brace" error by correcting `^\\\\circ` to `^{\\circ}`.
 * - Removed unused variable `c`.
 * - Clarified the variable `w` in the question text versus the calculated value in the answer.
 * - Improved explanation formatting for the algebraic steps.
 */

export const generator_1338 = {
  metadata: {
    id: "1338",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate coefficients
    // Acute angle = ax - b
    const a = getRandomInt(7, 12);
    const b = getRandomInt(400, 600);
    
    // STEP 2: Calculate w
    // 1 Acute + 3 Obtuse angles sum
    // Obtuse = 180 - Acute = 180 - (ax - b) = -ax + 180 + b
    // Sum = (ax - b) + 3(-ax + 180 + b)
    // Sum = ax - b - 3ax + 540 + 3b
    // Sum = -2ax + 2b + 540
    
    // The question states the sum is (-2ax + w)
    // Therefore, w = 2b + 540
    const wVal = 2 * b + 540;
    
    // Coefficient of x in the sum expression (usually negative)
    const coeffX = -2 * a; 

    return {
      questionText: `A line intersects two parallel lines, forming four acute angles and four obtuse angles. The measure of one of the acute angles is $(${a}x - ${b})^{\\circ}$. The sum of the measures of one of the acute angles and three of the obtuse angles is $(${coeffX}x + w)^{\\circ}$. What is the value of $w$?`,
      figureCode: null,
      options: [], // Fill-in-the-blank
      correctAnswer: wVal.toString(),
      // Before: the explanation was split over many lines with "Sum =" rows (line
      // breaks in the text), said "We are given", and did not start with the answer.
      // Now it is plain sentences that start with the answer.
      explanation: `The correct answer is ${wVal}. When a line intersects two parallel lines, the four acute angles are congruent, the four obtuse angles are congruent, and each acute angle is supplementary to each obtuse angle. Since one acute angle measures $(${a}x - ${b})^{\\circ}$, each obtuse angle measures $180 - (${a}x - ${b}) = (-${a}x + ${180 + b})^{\\circ}$. So the sum of the measures of one acute angle and three obtuse angles is $(${a}x - ${b}) + 3(-${a}x + ${180 + b}) = ${a}x - ${b} - ${3 * a}x + ${3 * (180 + b)} = ${coeffX}x + ${wVal}$. This sum is given as $(${coeffX}x + w)^{\\circ}$, so comparing the constant terms gives $w = ${wVal}$.`
    };
  }
};