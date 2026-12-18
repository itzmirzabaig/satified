import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 628
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficient: 38 (double-digit 30-50), perfect square: 9 (actual perfect square)]
* - Difficulty factors: [Quadratic equation, isolating x², perfect square roots, identifying negative solution]
* - Distractor patterns: [Not applicable - fill in blank]
* - Constraints: [Must use perfect square, not random number]
* - Question type: [Fill-in-the-blank]
* - Figure generation: [None]
*/

export const generator_628 = {
 metadata: {
   id: "628",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 generate: (): QuestionData => {
   // STEP 1: Generate random values
   // Original uses 38x^2 = 38(9) where 9 is a perfect square.
   // FIX: the base was only 2 to 5, so there were just four possible answers; it
   // now runs to 12. The explanation did not start with "The correct answer is"
   // and had a colon before the math.
   const coeff = getRandomInt(30, 50); // Double-digit coefficient like 38
   const base = getRandomInt(2, 12);
   const perfectSquare = base * base;

   // STEP 2: Calculate answer
   // coeff * x^2 = coeff * perfectSquare => x^2 = perfectSquare => x = base or -base
   const negativeSolution = -base;

   // STEP 3: Return question data
   return {
     questionText: `$$${coeff}x^2 = ${coeff}(${perfectSquare})$$ What is the negative solution to the given equation?`,
     figureCode: null,
     options: [],
     correctAnswer: negativeSolution.toString(),
     explanation: `The correct answer is $${negativeSolution}$. Dividing both sides of the given equation by $${coeff}$ yields $x^2 = ${perfectSquare}$. Taking the square root of both sides of this equation yields $x = ${base}$ or $x = ${negativeSolution}$, since $(${negativeSolution})^2 = ${perfectSquare}$ as well. Therefore, the negative solution to the given equation is $${negativeSolution}$.`
   };
 }
};
