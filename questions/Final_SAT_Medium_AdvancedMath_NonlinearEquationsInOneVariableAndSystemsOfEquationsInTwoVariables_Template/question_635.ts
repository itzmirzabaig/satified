import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 635
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficients: 1, 10, -24]
* - Difficulty factors: [Factoring, one of two solutions]
* - Distractor patterns: [Not applicable - multi-accept fill in]
* - Constraints: [Must factor nicely]
* - Question type: [Fill-in-the-blank, Multi-accept]
* - Figure generation: [None]
*/

export const generator_635 = {
 metadata: {
   id: "635",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 generate: (): QuestionData => {
   // STEP 1: Generate factorable quadratic
   // (z - r1)(z + r2) = z^2 + (r2 - r1)z - r1*r2, so one root is positive (r1)
   // and one is negative (-r2), and "positive solution" is always unambiguous.
   // Before, r1 was only 1 to 5 and always the smaller number, so there were
   // five possible answers and the z term was always positive. r1 = r2 is
   // redrawn because the z term would vanish.
   let r1 = 0, r2 = 0;
   do {
     r1 = getRandomInt(2, 12);
     r2 = getRandomInt(2, 12);
   } while (r1 === r2);

   const b = r2 - r1; // Coefficient of z (never 0)
   const c = -r1 * r2; // Constant term (always negative, renders its own minus sign)
   const bTerm = `${b > 0 ? '+' : '-'}${Math.abs(b) === 1 ? '' : Math.abs(b)}z`;

   // STEP 2: Ask for the positive solution so the fill-in answer is a single
   // plain integer (the grader accepts exactly one typed value).
   // The explanation used to leave the answer to its last words.
   return {
     questionText: `$$z^2${bTerm}${c}=0$$\nWhat is the positive solution to the given equation?`,
     figureCode: null,
     options: [],
     correctAnswer: `${r1}`,
     explanation: `The correct answer is ${r1}. To factor the left side of the equation, find two numbers whose product is $${c}$ and whose sum is $${b}$. Those numbers are $-${r1}$ and $${r2}$, so the equation can be written as $(z-${r1})(z+${r2})=0$. If a product is 0, at least one of its factors is 0. Setting $z-${r1}=0$ gives $z=${r1}$, and setting $z+${r2}=0$ gives $z=-${r2}$. The positive solution is $z=${r1}$.`
   };
 }
};
