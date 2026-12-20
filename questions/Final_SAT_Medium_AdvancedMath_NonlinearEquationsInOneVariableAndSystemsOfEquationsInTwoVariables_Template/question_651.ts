import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 651
*
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficients: 3, -4, +5]
* - Difficulty factors: [Zero product property with three factors]
* - Distractor patterns: [A: -4 (wrong sign), C: 3 (coefficient), D: 5 (wrong sign)]
* - Constraints: [Solutions are 0, 4, -5]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_651 = {
 metadata: {
   id: "651",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },

 // FIX: the answer was 0 on every draw and the factors always had the same
 // signs; a reason read "incorrect because it is the leading coefficient 3".
 // Now any of the three solutions can be the one offered, the signs vary, and
 // each reason starts with its value.
 generate: (): QuestionData => {
   // STEP 1: a * x * (x - r1)(x - r2) = 0 has the solutions 0, r1 and r2.
   // a, |r1| and |r2| are all different, so the wrong choices a, -r1 and -r2
   // are never solutions and never equal to each other.
   let a = 3;
   let r1 = 4;
   let r2 = -5;
   let tries = 0;
   const valid = () => new Set([a, Math.abs(r1), Math.abs(r2)]).size === 3;
   do {
     a = getRandomInt(2, 9);
     r1 = getRandomElement([-1, 1]) * getRandomInt(2, 9);
     r2 = getRandomElement([-1, 1]) * getRandomInt(2, 9);
   } while (!valid() && tries++ < 100);
   if (!valid()) { a = 3; r1 = 4; r2 = -5; }

   const inner = (r: number) => (r > 0 ? `x - ${r}` : `x + ${-r}`);
   const answer = getRandomElement([0, r1, r2]);

   // STEP 2: Create options
   const flipReason = (r: number) =>
     `$${-r}$ has the wrong sign: setting the factor $${inner(r)}$ equal to 0 gives $x = ${r}$, not $x = ${-r}$`;
   const optionsData = [
     { text: `$${answer}$`, isCorrect: true, reason: '' },
     { text: `$${-r1}$`, isCorrect: false, reason: flipReason(r1) },
     { text: `$${-r2}$`, isCorrect: false, reason: flipReason(r2) },
     { text: `$${a}$`, isCorrect: false, reason: `${a} is the number that multiplies $x$ in the factor $${a}x$, and setting this factor equal to 0 gives $x = 0$, not $x = ${a}$` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   // STEP 3: Build explanation
   const explanation = `Choice ${correctOption.letter} is correct. A product is equal to 0 only when at least one of its factors is equal to 0. The factors on the left side of the given equation are $${a}x$, $${inner(r1)}$, and $${inner(r2)}$. If $${a}x = 0$, then $x = 0$. If $${inner(r1)} = 0$, then $x = ${r1}$. If $${inner(r2)} = 0$, then $x = ${r2}$. Of these three solutions, only $${answer}$ is one of the choices. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$${a}x(${inner(r1)})(${inner(r2)}) = 0$$\nWhat is one of the solutions to the given equation?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: explanation
   };
 }
};
