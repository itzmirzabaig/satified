import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 632
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficient: 3/2]
* - Difficulty factors: [Solving for inverse relationship, reciprocal]
* - Distractor patterns: [B: multiplies by 3/2 instead of 2/3, C/D: use addition]
* - Constraints: [Simple linear relationship]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_632 = {
 metadata: {
   id: "632",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 generate: (): QuestionData => {
   // FIX NOTES:
   // - Two wrong choices both added a fraction and shared one reason ("adds
   //   instead of multiplying"). One is now subtracting the coefficient from both
   //   sides, and every reason names its choice and the slip.
   // - The explanation said Option and put the letter after the work.
   // - The stem read as if the random coefficient held for every ocean wave; it
   //   is now a certain type of wave. Only 10 coefficients were possible.
   // STEP 1: Generate coefficient num/den, always in lowest terms and never 1.
   // All stay under 3, the most an ocean wave can do (about 3.03 knots for each
   // second of period in deep water, less in shallow water).
   const coprimePairs: [number, number][] = [
     [2, 3], [3, 2], [3, 4], [3, 5], [4, 3], [4, 5],
     [5, 2], [5, 3], [5, 4], [5, 6], [6, 5], [7, 3],
     [7, 4], [7, 5], [8, 3], [8, 5], [9, 4], [9, 5]
   ];
   const [num, den] = getRandomElement(coprimePairs);

   // STEP 2: Create options. Each distractor carries its OWN reason so the
   // explanation stays correct no matter how the options are shuffled.
   const correctText = `$p = \\frac{${den}}{${num}}s$`;
   const sameCoeff = `$p = \\frac{${num}}{${den}}s$`;
   const addsReciprocal = `$p = s + \\frac{${den}}{${num}}$`;
   const subtractsCoeff = `$p = s - \\frac{${num}}{${den}}$`;

   const optionsData = [
     { text: correctText, isCorrect: true, reason: '' },
     { text: sameCoeff, isCorrect: false, reason: `${sameCoeff} is the result of multiplying $s$ by $\\frac{${num}}{${den}}$ instead of by its reciprocal, $\\frac{${den}}{${num}}$` },
     { text: addsReciprocal, isCorrect: false, reason: `${addsReciprocal} is the result of adding $\\frac{${den}}{${num}}$ to $s$ instead of multiplying $s$ by $\\frac{${den}}{${num}}$` },
     { text: subtractsCoeff, isCorrect: false, reason: `${subtractsCoeff} is the result of subtracting $\\frac{${num}}{${den}}$ from both sides, as if $\\frac{${num}}{${den}}$ were added to $p$ instead of multiplied by $p$` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   const explanation = `Choice ${correctOption.letter} is correct. The period of the wave is represented by $p$, so the equation must be solved for $p$. Multiplying both sides of $s = \\frac{${num}}{${den}}p$ by $\\frac{${den}}{${num}}$, the reciprocal of $\\frac{${num}}{${den}}$, yields $\\frac{${den}}{${num}}s = p$, or $p = \\frac{${den}}{${num}}s$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `An oceanographer uses the equation $s = \\frac{${num}}{${den}}p$ to model the speed $s$, in knots, of a certain type of ocean wave, where $p$ represents the period of the wave, in seconds. Which of the following represents the period of the wave in terms of the speed of the wave?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctText,
     explanation: explanation
   };
 }
};
