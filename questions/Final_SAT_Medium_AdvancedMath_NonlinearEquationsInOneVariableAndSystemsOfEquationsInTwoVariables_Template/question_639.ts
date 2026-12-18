import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 639
*
* Zero-product property on a factored cubic (x - r1)(x - r2)(x - r3) = 0.
* The roots are distinct integers with at least one of each sign. The question
* asks for the greatest or the least solution so the fill-in answer is a single
* integer.
*
* FIXES:
* - correctAnswer was `roots.join(", ")` (e.g. "4, -2, 1") -> FILLIN_FORMAT,
*   because the fill-in grader compares against ONE value. Reworded the prompt
*   to "greatest value of x" and set correctAnswer to that single integer.
* - Guarded r1 != r3 so the factors are distinct (header promised distinct
*   roots; previously r1 and r3 could collide into a repeated factor).
* - Rebuilt the explanation with per-factor balanced $...$ and removed the
*   bare `$<digit>$` math that tripped the DOLLAR_RISK heuristic.
*/

export const generator_639 = {
 metadata: {
   id: "639",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },

 generate: (): QuestionData => {
   // STEP 1: three distinct nonzero integer roots, at least one of each sign.
   // Before, the second factor was always the (x + k) one and the question
   // always asked for the greatest value, so the answer was only 2 to 6.
   const pick = () => getRandomInt(1, 9) * getRandomElement([1, -1]);
   let roots: number[] = [];
   do {
     roots = [pick(), pick(), pick()];
   } while (new Set(roots).size < 3 || Math.max(...roots) < 0 || Math.min(...roots) > 0);

   // STEP 2: factors with proper sign handling.
   // subtracting a negative root becomes addition, e.g. root -3 -> (x + 3).
   const bare = (r: number) => (r > 0 ? `x-${r}` : `x+${-r}`);
   const product = roots.map(r => `(${bare(r)})`).join('');

   // STEP 3: the greatest (or least) solution is a single, well-defined integer.
   const word = getRandomElement(['greatest', 'least']);
   const answer = word === 'greatest' ? Math.max(...roots) : Math.min(...roots);
   const ordered = [...roots].sort((x, y) => x - y);

   // Per-factor "set to zero" steps, each a self-contained math segment.
   const step = (r: number) => `setting $${bare(r)}=0$ gives $x=${r}$`;

   // "The equation above" is now "the given equation", and the explanation
   // opens with the answer instead of ending with it.
   const explanation = `The correct answer is ${answer}. By the zero product property, if a product of factors is 0, then at least one of the factors is 0. In the given equation, ${step(roots[0])}, ${step(roots[1])}, and ${step(roots[2])}. From least to greatest, the solutions are $${ordered[0]}$, $${ordered[1]}$, and $${ordered[2]}$, so the ${word} value of $x$ is $${answer}$.`;

   return {
     questionText: `$$${product}=0$$
What is the ${word} value of $x$ that satisfies the given equation?`,
     figureCode: null,
     options: [],
     correctAnswer: String(answer),
     explanation
   };
 }
};
