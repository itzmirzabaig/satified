import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 649
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [constant: 112 (triple-digit), coefficient: 4 (single-digit), inside abs: 4 (constant term)]
* - Difficulty factors: [Absolute value equation, algebraic manipulation, finding positive value of expression]
* - Distractor patterns: [Not applicable - fill in blank]
* - Constraints: [Absolute value must yield positive result, x-1 must be positive]
* - Question type: [Fill-in-the-blank]
* - Figure generation: [None]
*/

export const generator_649 = {
 metadata: {
   id: "649",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 // FIX: the question asked for x - 1 on every draw, and the explanation did not
 // open with the answer. Now the expression varies (x - 4, x + 3, ...) and the
 // explanation starts with the correct answer.
 generate: (): QuestionData => {
   // STEP 1: |ax + am| = C, where C is a multiple of a, asks for the positive
   // value of x + m (m may be negative). Original: |4x - 4| = 112, x - 1.
   const a = getRandomInt(2, 6);
   const m = getRandomElement([-1, 1]) * getRandomInt(1, 7);
   const answer = getRandomInt(15, 35); // |x + m|, a whole number
   const result = a * answer;

   const sign = m < 0 ? '-' : '+';
   const expr = `x ${sign} ${Math.abs(m)}`;
   const inside = `${a}x ${sign} ${a * Math.abs(m)}`;

   // STEP 2: Return question data
   return {
     questionText: `If $|${inside}| = ${result}$, what is the positive value of $${expr}$?`,
     figureCode: null,
     options: [], // Fill-in-the-blank
     correctAnswer: answer.toString(),
     explanation: `The correct answer is ${answer}. The value inside the absolute value bars has a common factor of ${a}, so the given equation can be written as $|${a}(${expr})| = ${result}$. The absolute value of a product is the product of the absolute values, so $${a} \\cdot |${expr}| = ${result}$. Dividing both sides by ${a} gives $|${expr}| = ${answer}$. This means that $${expr} = ${answer}$ or $${expr} = -${answer}$. The question asks for the positive value of $${expr}$, which is ${answer}.`
   };
 }
};
