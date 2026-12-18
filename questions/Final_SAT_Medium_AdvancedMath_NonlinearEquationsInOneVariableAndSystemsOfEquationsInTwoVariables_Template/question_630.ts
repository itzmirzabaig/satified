import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 630
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficient: 150 (triple-digit)]
* - Difficulty factors: [Literal equation with negative sign, isolating variable in denominator]
* - Distractor patterns: [B: divides instead of multiplies, C: swaps variables, D: treats as linear]
* - Constraints: [Distinct positive numbers ensures no zero/negative issues]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_630 = {
 metadata: {
   id: "630",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 generate: (): QuestionData => {
   // FIX NOTES: the stem called v, w and x positive numbers, which is impossible
   // here (if w and x are positive, v = -w/(cx) is negative). It now only says
   // that x is not 0. Two wrong choices had reasons that worked backward from the
   // choice ("results from v = -x/(cw) (swapping variables)"); every wrong choice
   // is now one slip a student makes while solving for w.
   // STEP 1: Generate random coefficient (three digits, like 150)
   const coeff = getRandomInt(100, 300);

   // STEP 2: Create options with tracking
   const correctText = `$w=-${coeff}vx$`;
   const noSign = `$w=${coeff}vx$`;
   const dividesByX = `$w=-\\frac{${coeff}v}{x}$`;
   const swapped = `$w=-\\frac{v}{${coeff}x}$`;

   const optionsData = [
     { text: correctText, isCorrect: true, reason: '' },
     { text: noSign, isCorrect: false, reason: `${noSign} is the result of multiplying both sides by $${coeff}x$ and dropping the negative sign` },
     { text: dividesByX, isCorrect: false, reason: `${dividesByX} is the result of multiplying $v$ by $-${coeff}$ but dividing by $x$ instead of multiplying by $x$` },
     { text: swapped, isCorrect: false, reason: `${swapped} is the result of switching $v$ and $w$ in the given equation instead of solving the equation for $w$` }
   ];

   // STEP 3: Shuffle and assign letters
   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   // STEP 4: Build explanation
   const explanation = `Choice ${correctOption.letter} is correct. Since $w$ is divided by $${coeff}x$ and the quotient has a negative sign, multiplying both sides of the given equation by $-${coeff}x$ leaves $w$ by itself. This yields $-${coeff}x(v)=w$, or $w=-${coeff}vx$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$v=-\\frac{w}{${coeff}x}$$\nThe given equation relates the numbers $v$, $w$, and $x$, where $x$ is not equal to $0$. Which equation correctly expresses $w$ in terms of $v$ and $x$?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctText,
     explanation: explanation
   };
 }
};
