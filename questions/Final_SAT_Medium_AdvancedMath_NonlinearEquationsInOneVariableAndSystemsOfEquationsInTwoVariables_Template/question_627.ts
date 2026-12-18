import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 627
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [constant: 20, numerator: 16]
* - Difficulty factors: [Rational equation, isolating reciprocal]
* - Distractor patterns: [A: subtracts 20 from numerator, B/C: wrong operations]
* - Constraints: [n ≠ 0, p > 20 ensures denominator positive]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_627 = {
 metadata: {
   id: "627",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 generate: (): QuestionData => {
   // FIX NOTES: the wrong choices had no reasons ("Other options result from
   // incorrect algebraic manipulation"), the explanation said Option and put the
   // letter after the work, and p/c + b was not a slip that follows from the
   // equation. Every wrong choice now comes from a named step.
   // STEP 1: Generate constants (different, so each reason is clear)
   const base = getRandomInt(10, 30); // Like 20
   let numer = getRandomInt(5, 25); // Like 16
   while (numer === base) numer = getRandomInt(5, 25);

   // STEP 2: Create options
   const correctText = `$n=\\frac{${numer}}{p-${base}}$`;
   const inverted = `$n=\\frac{p-${base}}{${numer}}$`;
   const split = `$n=\\frac{${numer}}{p}-${base}$`;
   const splitInverted = `$n=\\frac{p}{${numer}}-${base}$`;

   const optionsData = [
     { text: correctText, isCorrect: true, reason: '' },
     { text: inverted, isCorrect: false, reason: `${inverted} is the result of dividing $p-${base}$ by $${numer}$ in the last step instead of dividing $${numer}$ by $p-${base}$` },
     { text: split, isCorrect: false, reason: `${split} is the result of dividing $${numer}$ by only $p$ and then subtracting $${base}$, instead of dividing $${numer}$ by the whole expression $p-${base}$` },
     { text: splitInverted, isCorrect: false, reason: `${splitInverted} is the result of dividing only $p$ by $${numer}$ and then subtracting $${base}$, which also turns the fraction upside down` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   const explanation = `Choice ${correctOption.letter} is correct. Subtracting $${base}$ from both sides of the given equation yields $p-${base}=\\frac{${numer}}{n}$. Multiplying both sides of this equation by $n$ yields $n(p-${base})=${numer}$. Since $p>${base}$, the expression $p-${base}$ is not equal to $0$, so dividing both sides by $p-${base}$ yields $n=\\frac{${numer}}{p-${base}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$p=${base}+\\frac{${numer}}{n}$$\nThe given equation relates the numbers $p$ and $n$, where $n$ is not equal to $0$ and $p>${base}$. Which equation correctly expresses $n$ in terms of $p$?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctText,
     explanation: explanation
   };
 }
};
