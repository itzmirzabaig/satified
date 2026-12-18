import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 631
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [331.3, 0.606 (decimals)]
* - Difficulty factors: [Literal equation with decimals, solving for T]
* - Distractor patterns: [A: adds instead of subtracts, B: subtracts 0.606, C: adds 331.3]
* - Constraints: [Real-world context]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_631 = {
 metadata: {
   id: "631",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 generate: (): QuestionData => {
   // FIX NOTES:
   // - The stem gave random constants (316.9 + 0.617T) as the speed of sound in
   //   dry air. The real model is about 331.3 + 0.606T, so almost every draw stated
   //   a false fact. The context is now the resistance of a certain sensor, where
   //   any constants in this range are possible.
   // - The choices used display math, so each was a tall block set off center and
   //   the list needed a scrollbar; they are inline now.
   // - The wrong choices had no reasons, and (v + rate)/base took two slips at once.
   // - The constants could end in 0 (317.0, 0.610).
   // STEP 1: Generate decimal constants whose last digit is not 0
   const base = `${getRandomInt(300, 340)}.${getRandomInt(1, 9)}`;
   const rate = `0.${getRandomInt(30, 79)}${getRandomInt(1, 9)}`;

   // STEP 2: Create options
   const correctText = `$T=\\frac{R-${base}}{${rate}}$`;
   const addsBase = `$T=\\frac{R+${base}}{${rate}}$`;
   const switched = `$T=\\frac{R-${rate}}{${base}}$`;
   const split = `$T=\\frac{R}{${rate}}-${base}$`;

   const optionsData = [
     { text: correctText, isCorrect: true, reason: '' },
     { text: addsBase, isCorrect: false, reason: `${addsBase} is the result of adding $${base}$ to $R$ instead of subtracting $${base}$ from $R$` },
     { text: switched, isCorrect: false, reason: `${switched} is the result of switching the two constants, subtracting $${rate}$ and dividing by $${base}$ instead of subtracting $${base}$ and dividing by $${rate}$` },
     { text: split, isCorrect: false, reason: `${split} is the result of dividing only $R$ by $${rate}$ instead of dividing the whole expression $R-${base}$ by $${rate}$` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   const explanation = `Choice ${correctOption.letter} is correct. Subtracting $${base}$ from both sides of the given formula yields $R-${base}=${rate}T$. Dividing both sides of this equation by $${rate}$ yields $T=\\frac{R-${base}}{${rate}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `The electrical resistance of a certain temperature sensor can be modeled by the formula $R = ${base} + ${rate}T$, where $R$ is the resistance, in ohms, and $T$ is the temperature, in degrees Celsius. Which of the following correctly expresses $T$ in terms of $R$?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctText,
     explanation: explanation
   };
 }
};
