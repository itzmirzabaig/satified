import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 626
*
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficients: -4, -7, -36]
* - Difficulty factors: [Quadratic requiring rearrangement, factoring, positive solution]
* - Distractor patterns: [reciprocal of the solution, numerator only, sign slip on the other root]
* - Constraints: [Must factor nicely]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*
* FIX NOTES:
* Two wrong choices were random integers (f + 2 and e + f) explained only as
* "do not satisfy the equation", and a third was a coefficient ratio no student
* would take for a root. The explanation said "option" and put the letter after
* the work, with colons before the math. Now the wrong choices are real slips:
* the reciprocal d/e, the numerator e (solving dx - e = 0 without dividing by d),
* and f (reading x + f = 0 as x = f), and the explanation uses the Choice format.
*/

export const generator_626 = {
 metadata: {
   id: "626",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },

 generate: (): QuestionData => {
   // STEP 1: Generate factorable quadratic
   // Factor form: (dx - e)(x + f) = 0  =>  dx^2 + (df - e)x - ef = 0,
   // displayed as  -dx^2 - (df - e)x = -ef.
   // Solutions: x = e/d (positive) and x = -f (negative).
   // Guards (bounded retry):
   //   gcd(e, d) = 1  -> e/d and d/e are reduced non-integers, so they never
   //                     equal the integer choices e and f, or each other;
   //   b != 0         -> no "+0x" term;
   //   e != f         -> the two integer choices differ.
   const gcd = (x: number, y: number): number => (y === 0 ? Math.abs(x) : gcd(y, x % y));

   let d = 4, e = 9, f = 4; // safe fallback: b = 7, roots 9/4 and -4
   for (let tries = 0; tries < 100; tries++) {
     const dd = getRandomInt(2, 5);
     const ee = getRandomInt(3, 9);
     const ff = getRandomInt(1, 6);
     const bb = dd * ff - ee;
     if (gcd(ee, dd) === 1 && bb !== 0 && ee !== ff) {
       d = dd; e = ee; f = ff;
       break;
     }
   }

   const a = d;
   const b = d * f - e;   // x-coefficient of the rearranged quadratic ax^2 + bx + c = 0
   const c = -e * f;      // constant term (always negative here)
   const nb = -b;         // x-coefficient as displayed on the left side of -ax^2 + nb x = c

   const posSol = `\\frac{${e}}{${d}}`;
   const correctText = `$${posSol}$`;

   // Signed x-term with the coefficient "1" suppressed (e.g. + x, - x, + 7x, - 3x)
   const signedX = (k: number) => ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}x`;

   // STEP 2: Create options (positive solution + real slips)
   const optionsData = [
     { text: correctText, isCorrect: true, reason: '' },
     { text: `$\\frac{${d}}{${e}}$`, isCorrect: false, reason: `$\\frac{${d}}{${e}}$ is the reciprocal of the positive solution, the result of dividing $${d}$ by $${e}$ instead of $${e}$ by $${d}$ when solving $${d}x - ${e} = 0$` },
     { text: `$${e}$`, isCorrect: false, reason: `$${e}$ is the result of solving $${d}x - ${e} = 0$ without dividing by the coefficient $${d}$` },
     { text: `$${f}$`, isCorrect: false, reason: `$${f}$ is the result of solving $x + ${f} = 0$ as $x = ${f}$ instead of $x = -${f}$` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   const explanation = `Choice ${correctOption.letter} is correct. Adding $${a}x^2${signedX(b)}$ to both sides of the given equation yields $0 = ${a}x^2${signedX(b)} - ${-c}$. The right side factors as $(${d}x - ${e})(x + ${f})$, so $(${d}x - ${e})(x + ${f}) = 0$. By the zero product property, $${d}x - ${e} = 0$ or $x + ${f} = 0$, which gives $x = ${posSol}$ or $x = -${f}$. The only positive solution is $${posSol}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$-${a}x^2${signedX(nb)} = ${c}$$\nWhat is the positive solution to the given equation?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctText,
     explanation: explanation
   };
 }
};
