import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 640
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [roots: 4, -2, 1]
* - Difficulty factors: [Finding all roots, calculating product]
* - Distractor patterns: [A: sign error, B: sum instead of product, C: partial product]
* - Constraints: [Must calculate product of three roots]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_640 = {
 metadata: {
   id: "640",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 generate: (): QuestionData => {
   // STEP 1: three solutions with at least one of each sign.
   // Before, the two positive solutions could be equal, as in
   // (x-4)(x-4)(x+2)=0, which has only two solutions, so their product was not
   // the keyed answer. The product was also always negative. Now the three
   // solutions are always different and the product takes either sign.
   const pick = () => getRandomInt(2, 8) * getRandomElement([1, -1]);
   let r1 = 0, r2 = 0, r3 = 0, product = 0, sum = 0, partial = 0;
   do {
     r1 = pick();
     r2 = pick();
     r3 = pick();
     product = r1 * r2 * r3;
     sum = r1 + r2 + r3;
     partial = r1 * r2;
   } while (
     new Set([r1, r2, r3].map(Math.abs)).size < 3 ||
     Math.max(r1, r2, r3) < 0 || Math.min(r1, r2, r3) > 0 ||
     sum === 0 || new Set([product, -product, sum, partial]).size < 4
   );

   const bare = (r: number) => (r > 0 ? `x-${r}` : `x+${-r}`);
   const par = (n: number) => `(${n})`;

   // STEP 2: options
   const optionsData = [
     { text: `$${product}$`, isCorrect: true, reason: '' },
     { text: `$${-product}$`, isCorrect: false, reason: `$${-product}$ is the product of $${-r1}$, $${-r2}$, and $${-r3}$, the numbers inside the factors, which have the opposite signs of the solutions` },
     { text: `$${sum}$`, isCorrect: false, reason: `$${sum}$ is the sum of the solutions, not their product` },
     { text: `$${partial}$`, isCorrect: false, reason: `$${partial}$ is the product of only $${r1}$ and $${r2}$, which leaves out the solution $${r3}$` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   // STEP 3: Build explanation
   const step = (r: number) => `setting $${bare(r)}=0$ gives $x=${r}$`;
   const explanation = `Choice ${correctOption.letter} is correct. If a product of factors is 0, then at least one of the factors is 0. In the given equation, ${step(r1)}, ${step(r2)}, and ${step(r3)}. The product of the solutions is $${par(r1)}${par(r2)}${par(r3)}=${product}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `What is the product of the solutions to the equation $(${bare(r1)})(${bare(r2)})(${bare(r3)})=0$?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: explanation
   };
 }
};
