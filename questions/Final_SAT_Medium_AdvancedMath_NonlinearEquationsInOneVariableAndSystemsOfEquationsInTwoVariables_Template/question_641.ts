import { getRandomInt, shuffle, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 641
*
* ORIGINAL ANALYSIS:
* - Number ranges: [expression: a*j + b]
* - Difficulty factors: [Isolating complex expression, not just single variable]
* - Distractor patterns: [B: multiplication, C: subtraction, D: reciprocal]
* - Constraints: [Distinct positive numbers]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_641 = {
 metadata: {
   id: "641",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },

 generate: (): QuestionData => {
   // STEP 1: Generate the linear expression a*v + b that must be isolated.
   // Before, the answer was k/p in every draw and the letters never changed.
   // Now the expression is either the denominator or a factor, so the answer
   // is sometimes k/p and sometimes p/k.
   const [p, k, v] = getRandomElement([
     ['p', 'k', 'j'], ['r', 'm', 't'], ['d', 'w', 'n'], ['q', 'c', 'h'], ['y', 'k', 's']
   ]);
   const coeff = getRandomInt(2, 8);
   const constTerm = getRandomInt(3, 12);
   const expr = `${coeff}${v} + ${constTerm}`;
   const inDenominator = getRandomElement([true, false]);

   //   p = k / (a*v + b)  =>  p(a*v + b) = k  =>  a*v + b = k / p
   //   p = k(a*v + b)                          =>  a*v + b = p / k
   const givenEquation = inDenominator ? `${p} = \\frac{${k}}{${expr}}` : `${p} = ${k}(${expr})`;
   const top = inDenominator ? k : p;
   const bottom = inDenominator ? p : k;

   // STEP 2: Create options (correct isolation plus three rearrangement errors).
   const correctText = `$${expr} = \\frac{${top}}{${bottom}}$`;

   const optionsData = [
     { text: correctText, isCorrect: true, reason: '' },
     { text: `$${expr} = ${k}${p}$`, isCorrect: false, reason: `$${k}${p}$ comes from multiplying $${top}$ by $${bottom}$ instead of dividing $${top}$ by $${bottom}$` },
     { text: `$${expr} = ${top} - ${bottom}$`, isCorrect: false, reason: `$${top} - ${bottom}$ comes from subtracting $${bottom}$, but $${bottom}$ is multiplied by the expression $${expr}$, so it must be divided out` },
     { text: `$${expr} = \\frac{${bottom}}{${top}}$`, isCorrect: false, reason: `$\\frac{${bottom}}{${top}}$ is the reciprocal of the correct expression and comes from dividing $${bottom}$ by $${top}$` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   // STEP 3: Build explanation from the live expression.
   const work = inDenominator
     ? `Multiplying both sides of the given equation by $${expr}$ gives $${p}(${expr}) = ${k}$. Dividing both sides by $${p}$ gives $${expr} = \\frac{${k}}{${p}}$.`
     : `In the given equation, the expression $${expr}$ is multiplied by $${k}$. Dividing both sides by $${k}$ gives $\\frac{${p}}{${k}} = ${expr}$, or $${expr} = \\frac{${p}}{${k}}$.`;
   const explanation = `Choice ${correctOption.letter} is correct. ${work} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$${givenEquation}$$\nThe given equation relates the distinct positive numbers $${p}$, $${k}$, and $${v}$. Which equation correctly expresses $${expr}$ in terms of $${p}$ and $${k}$?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctText,
     explanation: explanation
   };
 }
};
