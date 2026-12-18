import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 646
*
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficients: 2, 1, 1, denominators: x+5]
* - Difficulty factors: [Rational equation, common denominators, checking extraneous]
* - Distractor patterns: [x+1 (arithmetic slip), b-1 (constant mishandled), -b (extraneous, zero denom)]
* - Constraints: [Solution must not make denominator zero]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*
* FIX: The original hardcoded xSol = b - 3, which is only the correct root
* when k = 2, and its option set could collide (duplicate "0"). Rebuilt with
* answer-first construction: choose the integer root x0 and k, then derive b
* so the equation is exactly satisfied for every k in [2,4]; all four options
* are provably distinct.
*/

export const generator_646 = {
 metadata: {
   id: "646",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },

 // FIX: one wrong choice was the answer plus 1 ("off by one from an arithmetic
 // slip"), another only "mishandled" a sign, and the explanation skipped the
 // division that gives x. Now every wrong choice is the result of one named
 // slip, and the number added to x on the left varies too.
 // FIX: one wrong choice was the answer plus 1 ("off by one from an arithmetic
 // slip"), another only "mishandled" a sign, and the explanation skipped the
 // division that gives x. Now every wrong choice is the result of one named
 // slip, and the number added to x on the left varies too.
 generate: (): QuestionData => {
   // Equation:  k(x + m)/(x + b) = 1 - 1/(x + b).
   // Multiplying both sides by (x + b) gives k(x + m) = x + b - 1, so
   // (k - 1)x = b - 1 - km. Pick the solution x0 first and derive
   // b = x0(k - 1) + km + 1 so the equation holds exactly.
   // Wrong choices:
   //   x0 + m : multiplies k by x only (kx + m = x + b - 1)
   //   -m     : does not multiply the 1 by x + b (k(x + m) = 1 - 1)
   //   -b     : the value that makes the denominators 0
   let x0 = 2;
   let k = 3;
   let m = 1;
   let b = 8;
   let tries = 0;
   const valid = () =>
     x0 !== 0 && b >= 2 && b <= 30 && x0 + b !== 0 && x0 + m !== 0 &&
     new Set([x0, x0 + m, -m, -b]).size === 4;
   do {
     x0 = getRandomInt(-5, 8);
     k = getRandomInt(2, 5);
     m = getRandomInt(1, 5);
     b = x0 * (k - 1) + k * m + 1;
   } while (!valid() && tries++ < 200);
   if (!valid()) { x0 = 2; k = 3; m = 1; b = 8; }

   const optionsData = [
     { text: `$${x0}$`, isCorrect: true, reason: '' },
     { text: `$${x0 + m}$`, isCorrect: false, reason: `$${x0 + m}$ is the result of writing $${k}(x + ${m})$ as $${k}x + ${m}$, which multiplies only the $x$ by ${k}` },
     { text: `$${-m}$`, isCorrect: false, reason: `$${-m}$ is the result of solving $${k}(x + ${m}) = 1 - 1$, which multiplies only the fractions by $x + ${b}$ and leaves the 1 that stands alone unchanged` },
     { text: `$${-b}$`, isCorrect: false, reason: `$${-b}$ makes both denominators equal to 0, so it cannot be a solution` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(o => o.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

   const rhs = b - 1 - k * m; // equals x0(k - 1)
   const lastStep = k === 2
     ? `Subtracting $x$ and ${k * m} from both sides gives $x = ${x0}$.`
     : `Subtracting $x$ and ${k * m} from both sides gives $${k - 1}x = ${rhs}$, and dividing both sides by ${k - 1} gives $x = ${x0}$.`;

   const explanation = `Choice ${correctOption.letter} is correct. Multiplying every term in the equation by $x + ${b}$ gives $${k}(x + ${m}) = (x + ${b}) - 1$. Simplifying both sides gives $${k}x + ${k * m} = x + ${b - 1}$. ${lastStep} When $x = ${x0}$, the denominator $x + ${b}$ is equal to ${x0 + b}, which is not 0, so the solution is valid. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$\\frac{${k}(x + ${m})}{x + ${b}} = 1 - \\frac{1}{x + ${b}}$$\nWhat is the solution to the given equation?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: explanation
   };
 }
};
