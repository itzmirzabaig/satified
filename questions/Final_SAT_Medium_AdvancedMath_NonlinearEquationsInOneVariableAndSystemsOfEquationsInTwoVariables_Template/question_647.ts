import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 647
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficient: 8 (single-digit)]
* - Difficulty factors: [Literal equation solving, isolating variable with division]
* - Distractor patterns: [A: subtraction instead of division, C: reciprocal/swap, D: multiplication instead of division]
* - Constraints: [All variables positive ensures no division by zero issues]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_647 = {
 metadata: {
   id: "647",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 // FIX: the choices were display math ($$...$$), so they were tall and the list
 // did not fit in the card; the constant was always 9; and the reasons did not
 // say what was done to which quantity. Now the choices are inline math, the
 // constant and the letters vary, and each reason names its expression and slip.
 // FIX: the choices were display math ($$...$$), so they were tall and the list
 // did not fit in the card; the constant was always 9; and the reasons did not
 // say what was done to which quantity. Now the choices are inline math, the
 // constant and the letters vary, and each reason names its expression and slip.
 generate: (): QuestionData => {
   // STEP 1: Generate random values: p = coeff * q(r + k), solve for q.
   const [p, q, r] = getRandomElement([
     ['x', 'a', 'b'],
     ['y', 'm', 'n'],
     ['w', 'r', 't'],
     ['z', 'u', 'v'],
     ['c', 'd', 'f']
   ]);
   const coeff = getRandomInt(2, 12);
   let k = getRandomInt(2, 12);
   let tries = 0;
   while (k === coeff && tries++ < 50) k = getRandomInt(2, 12);
   if (k === coeff) k = coeff + 1;

   // STEP 2: Create the correct answer and the wrong choices.
   const right = `${q} = \\frac{${p}}{${coeff}(${r} + ${k})}`;
   const minus = `${q} = \\frac{${p}}{${coeff}} - (${r} + ${k})`;
   const flipped = `${q} = \\frac{${coeff}(${r} + ${k})}{${p}}`;
   const product = `${q} = ${coeff}${p}(${r} + ${k})`;

   const optionsData = [
     { text: `$${right}$`, isCorrect: true, reason: '' },
     { text: `$${minus}$`, isCorrect: false, reason: `$${minus}$ is the result of dividing both sides by ${coeff} and then subtracting $(${r} + ${k})$ instead of dividing by it` },
     { text: `$${flipped}$`, isCorrect: false, reason: `$${flipped}$ is the reciprocal of the correct expression, with the numerator and the denominator switched` },
     { text: `$${product}$`, isCorrect: false, reason: `$${product}$ is the result of multiplying $${p}$ by $${coeff}(${r} + ${k})$ instead of dividing $${p}$ by it` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   // STEP 3: Build explanation
   const explanation = `Choice ${correctOption.letter} is correct. In the given equation, $${p} = ${coeff}${q}(${r} + ${k})$, the variable $${q}$ is multiplied by ${coeff} and by $(${r} + ${k})$. Since $${r}$ is positive, $${coeff}(${r} + ${k})$ is not 0, so both sides can be divided by $${coeff}(${r} + ${k})$. This gives $\\frac{${p}}{${coeff}(${r} + ${k})} = ${q}$, which is the same as $${right}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   const inOrder = [p, q, r].sort();
   const givens = [r, p].sort();

   return {
     questionText: `$$${p} = ${coeff}${q}(${r} + ${k})$$\nThe given equation relates the positive numbers $${inOrder[0]}$, $${inOrder[1]}$, and $${inOrder[2]}$. Which equation correctly expresses $${q}$ in terms of $${givens[0]}$ and $${givens[1]}$?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: explanation
   };
 }
};
