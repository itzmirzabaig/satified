import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 648
*
* ORIGINAL ANALYSIS:
* - Number ranges: [integer root s = 1..3, so constant b = s^2 is a perfect square]
* - Difficulty factors: [System of linear and quadratic, substitution method, checking solutions]
* - Distractor patterns: [B: x=0 (y-intercept confusion), C/D: values that don't satisfy both equations]
* - Constraints: [Negative solution -s in options, others must not satisfy system]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_648 = {
 metadata: {
   id: "648",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },

 // FIX: there were only three versions, the answer was always the negative
 // root, two wrong choices were the root moved by 2 with no slip behind them,
 // and the stem said "equations below". Now the x terms and the root vary,
 // either root can be the answer, and each wrong choice comes from a real slip.
 generate: (): QuestionData => {
   // STEP 1: Generate a system with integer solutions.
   //   y = px + c and y = x^2 + px meet where x^2 = c, so c = s^2 gives x = s or x = -s.
   // Wrong choices:
   //   c = s^2 : stops at x^2 = c and reports c
   //   y value : reports the y-coordinate of the solution
   //   0       : leaves out the constant
   let s = 3;
   let p = 1;
   let answer = -3;
   let yValue = 6;
   let tries = 0;
   const valid = () => new Set([s, -s, s * s, yValue, 0]).size === 5;
   do {
     s = getRandomInt(2, 9);
     p = getRandomElement([-1, 1]) * getRandomInt(1, 6);
     answer = getRandomElement([-1, 1]) * s;
     yValue = p * answer + s * s;
   } while (!valid() && tries++ < 200);
   if (!valid()) { s = 3; p = 1; answer = -3; yValue = 6; }
   const c = s * s;

   const size = Math.abs(p) === 1 ? '' : `${Math.abs(p)}`;
   const lead = `${p < 0 ? '-' : ''}${size}x`;               // px at the start
   const tail = `${p < 0 ? '-' : '+'} ${size}x`;             // px after another term
   const line = `${lead} + ${c}`;
   const curve = `x^2 ${tail}`;

   // STEP 2: Create options
   const optionsData = [
     { text: `$${answer}$`, isCorrect: true, reason: '' },
     { text: `$0$`, isCorrect: false, reason: `0 is the solution to $x^2 = 0$, which leaves out the constant ${c} in the first equation` },
     { text: `$${c}$`, isCorrect: false, reason: `${c} is the value of $x^2$, not the value of $x$` },
     { text: `$${yValue}$`, isCorrect: false, reason: `$${yValue}$ is the value of $y$ when $x = ${answer}$, not the value of $x$` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   // STEP 3: Build explanation (all numbers derived from the live draw).
   const move = p > 0 ? `Subtracting $${size}x$ from` : `Adding $${size}x$ to`;
   const explanation = `Choice ${correctOption.letter} is correct. Both equations give the value of $y$, so the expressions for $y$ are equal: $${line} = ${curve}$. ${move} both sides gives $${c} = x^2$. Taking the square root of both sides gives $x = ${s}$ or $x = ${-s}$. Of these two values, only $${answer}$ is one of the choices. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$y = ${line}$$\n$$y = ${curve}$$\nIf $(x, y)$ is a solution to the given system of equations, which of the following could be the value of $x$?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: explanation
   };
 }
};
