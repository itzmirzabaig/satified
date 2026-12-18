import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 625
*
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficients: 14, 5]
* - Difficulty factors: [Literal equation, division of binomial]
* - Distractor patterns: [B: divides only first term, C: reverses sign, D: multiplies]
* - Constraints: [None]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*
* FIX NOTES:
* Choices used display math ($$...$$), so each choice was a tall block set off
* center in its button; they are inline now. The explanation said "Option" and
* put the answer letter after the work, had colons before the math, and the
* reasons did not start with their values. The two coefficients could share a
* factor (20j + 10k = m), so the answer could be simplified in a way no choice
* showed; they are now coprime.
*/

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export const generator_625 = {
 metadata: {
   id: "625",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },

 generate: (): QuestionData => {
   // STEP 1: Generate coprime coefficients so the answer fraction does not simplify
   let coeff1 = getRandomInt(5, 20);
   let coeff2 = getRandomInt(2, 10);
   while (gcd(coeff1, coeff2) !== 1) {
     coeff1 = getRandomInt(5, 20);
     coeff2 = getRandomInt(2, 10);
   }

   // STEP 2: Create options (inline math so each choice sits on one line)
   const correctText = `$k = \\dfrac{m - ${coeff1}j}{${coeff2}}$`;

   const optionsData = [
     { text: correctText, isCorrect: true, reason: '' },
     { text: `$k = \\dfrac{1}{${coeff2}}m - ${coeff1}j$`, isCorrect: false, reason: `$k = \\dfrac{1}{${coeff2}}m - ${coeff1}j$ divides only $m$ by $${coeff2}$ instead of dividing the whole expression $m - ${coeff1}j$ by $${coeff2}$` },
     { text: `$k = \\dfrac{${coeff1}j - m}{${coeff2}}$`, isCorrect: false, reason: `$k = \\dfrac{${coeff1}j - m}{${coeff2}}$ subtracts $m$ from $${coeff1}j$ instead of subtracting $${coeff1}j$ from $m$` },
     { text: `$k = ${coeff2}m - ${coeff1}j$`, isCorrect: false, reason: `$k = ${coeff2}m - ${coeff1}j$ multiplies $m$ by $${coeff2}$ instead of dividing $m - ${coeff1}j$ by $${coeff2}$` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   const explanation = `Choice ${correctOption.letter} is correct. Subtracting $${coeff1}j$ from both sides of the given equation yields $${coeff2}k = m - ${coeff1}j$. Dividing both sides of this equation by $${coeff2}$ yields $k = \\dfrac{m - ${coeff1}j}{${coeff2}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$${coeff1}j + ${coeff2}k = m$$\nThe given equation relates the numbers $j$, $k$, and $m$. Which equation correctly expresses $k$ in terms of $j$ and $m$?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctText,
     explanation: explanation
   };
 }
};
