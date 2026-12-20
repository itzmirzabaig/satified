import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 652
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficients: 7, 5]
* - Difficulty factors: [Literal equation, distribution, isolation]
* - Distractor patterns: [A: divides by 7m, C: multiplies instead of divides, D: subtracts 5 instead of dividing]
* - Constraints: [All positive numbers]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_652 = {
 metadata: {
   id: "652",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 // FIX: the two coefficients could share a factor or be equal, as in 6m/3 or
 // 5m/5, so the answer was not in simplest form; one wrong choice (5p/7m) came
 // from no real step; and the explanation ended with lines such as "Option A
 // incorrectly multiplies instead of dividing". Now the fraction is always in
 // simplest form, the letters vary, and each wrong choice is one named slip.
 generate: (): QuestionData => {
   // STEP 1: c1 * m = c2(n + p), solve for n.
   const [m, n, p] = getRandomElement([
     ['m', 'n', 'p'],
     ['x', 'y', 'z'],
     ['r', 's', 't'],
     ['a', 'b', 'c'],
     ['h', 'j', 'k']
   ]);
   const gcd = (u: number, v: number): number => (v === 0 ? u : gcd(v, u % v));
   let c1 = 7;
   let c2 = 5;
   let tries = 0;
   do {
     c1 = getRandomInt(2, 11);
     c2 = getRandomInt(2, 9);
   } while (gcd(c1, c2) !== 1 && tries++ < 100);
   if (gcd(c1, c2) !== 1) { c1 = 7; c2 = 5; }

   // STEP 2: Create options
   const right = `${n} = \\frac{${c1}${m}}{${c2}} - ${p}`;
   const plus = `${n} = \\frac{${c1}${m}}{${c2}} + ${p}`;
   const partial = `${n} = \\frac{${c1}${m} - ${p}}{${c2}}`;
   const minus = `${n} = ${c1}${m} - ${c2} - ${p}`;

   const optionsData = [
     { text: `$${right}$`, isCorrect: true, reason: '' },
     { text: `$${plus}$`, isCorrect: false, reason: `$${plus}$ is the result of adding $${p}$ to one side in the last step instead of subtracting $${p}$ from both sides` },
     { text: `$${partial}$`, isCorrect: false, reason: `$${partial}$ is the result of writing $${c2}(${n} + ${p})$ as $${c2}${n} + ${p}$, which multiplies only $${n}$ by ${c2}` },
     { text: `$${minus}$`, isCorrect: false, reason: `$${minus}$ is the result of subtracting ${c2} from $${c1}${m}$ instead of dividing $${c1}${m}$ by ${c2}` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   // STEP 3: Build explanation
   const explanation = `Choice ${correctOption.letter} is correct. In the given equation, the sum $${n} + ${p}$ is multiplied by ${c2}. Dividing both sides by ${c2} gives $\\frac{${c1}${m}}{${c2}} = ${n} + ${p}$. Subtracting $${p}$ from both sides gives $\\frac{${c1}${m}}{${c2}} - ${p} = ${n}$, which is the same as $${right}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$${c1}${m} = ${c2}(${n} + ${p})$$\nThe given equation relates the positive numbers $${m}$, $${n}$, and $${p}$. Which equation correctly gives $${n}$ in terms of $${m}$ and $${p}$?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: explanation
   };
 }
};
