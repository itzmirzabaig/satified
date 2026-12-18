import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 629
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [constant: 30 (double-digit), subtracted value: 7]
* - Difficulty factors: [Difference of squares pattern, zero product property]
* - Distractor patterns: [Not applicable - multi-accept fill in]
* - Constraints: [Must simplify to (d-30)(d+30)=0]
* - Question type: [Fill-in-the-blank, Multi-accept]
* - Figure generation: [None]
*/

export const generator_629 = {
 metadata: {
   id: "629",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 generate: (): QuestionData => {
   // STEP 1: Generate random constant (difference of squares)
   const c = getRandomInt(10, 50); // Like 30
   const subValue = getRandomInt(2, 10); // Like 7

   // STEP 2: Calculate solutions
   // (d-c)(d+c) - subValue = -subValue => (d-c)(d+c) = 0 => d = c or d = -c
   // The grader accepts a single typed value, so the question asks for the
   // positive solution (d = c); the explanation still derives both.
   const posSol = c;
   const negSol = -c;

   // FIX: the explanation gave the answer only in its last words instead of
   // starting with "The correct answer is", and said "left-hand side".
   return {
     questionText: `$$(d-${c})(d+${c})-${subValue}=-${subValue}$$\nWhat is the positive solution to the given equation?`,
     figureCode: null,
     options: [],
     correctAnswer: `${posSol}`,
     explanation: `The correct answer is $${posSol}$. Adding $${subValue}$ to both sides of the given equation yields $(d-${c})(d+${c})=0$. By the zero product property, a product equals $0$ only when at least one of its factors equals $0$, so $d-${c}=0$ or $d+${c}=0$. Solving each of these equations for $d$ yields $d=${posSol}$ or $d=${negSol}$. Therefore, the positive solution to the given equation is $${posSol}$.`
   };
 }
};
