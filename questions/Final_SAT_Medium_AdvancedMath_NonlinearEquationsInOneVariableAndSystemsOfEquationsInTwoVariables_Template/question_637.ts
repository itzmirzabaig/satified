import { getRandomInt, shuffle, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 637
*
* Solve x^2 + p x + q = 0 with the quadratic formula.
* Roots: (-p ± sqrt(disc)) / 2, where disc = p^2 - 4q.
* p is odd and disc has no perfect square factor, so the roots are irrational
* and already in simplest form.
*/

export const generator_637 = {
 metadata: {
   id: "637",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },

 generate: (): QuestionData => {
   // STEP 1: pick p, q for x^2 + p x + q = 0.
   // Before, p = -2 gave the answer (2 + sqrt(8))/2, which is not simplified,
   // only a few equations were possible, and one wrong choice was a random pair
   // of integers. Now p is odd, and both the discriminant and the value found
   // with the sign slip (b^2 + 4ac) have no perfect square factor, so every
   // radical on the page is in simplest form and none is a whole number.
   const squareFree = (n: number) => {
     if (n < 2) return false;
     for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return false;
     return true;
   };
   let p = 0, q = 0, disc = 0, wrongDisc = 0;
   do {
     p = getRandomElement([3, 5, 7, 9]) * getRandomElement([1, -1]);
     q = getRandomInt(1, 11) * getRandomElement([1, -1]);
     disc = p * p - 4 * q;
     wrongDisc = p * p + 4 * q;
   } while (!squareFree(disc) || !squareFree(wrongDisc));

   const negP = -p;
   const pTerm = `${p > 0 ? '+' : '-'}${Math.abs(p)}x`;
   const qTerm = `${q > 0 ? '+' : '-'}${Math.abs(q)}`;
   const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

   // STEP 2: options. Each is a compound "$x=..$ and $x=..$" string.
   const half = (first: number, d: number) =>
     `$x=\\frac{${first}+\\sqrt{${d}}}{2}$ and $x=\\frac{${first}-\\sqrt{${d}}}{2}$`;
   const correctText = half(negP, disc);

   const optionsData = [
     { text: correctText, isCorrect: true, reason: '' },
     { text: `$x=${negP}+\\sqrt{${disc}}$ and $x=${negP}-\\sqrt{${disc}}$`, isCorrect: false, reason: `$${negP}\\pm\\sqrt{${disc}}$ is only the numerator of the quadratic formula, before dividing by $2a=2$` },
     { text: half(p, disc), isCorrect: false, reason: `$\\frac{${p}\\pm\\sqrt{${disc}}}{2}$ comes from using $b$ instead of $-b$ in the numerator` },
     { text: half(negP, wrongDisc), isCorrect: false, reason: `$\\frac{${negP}\\pm\\sqrt{${wrongDisc}}}{2}$ comes from using $b^2+4ac$ instead of $b^2-4ac$ under the square root` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   // STEP 3: explanation (numbers from live vars, letters post-shuffle).
   const explanation = `Choice ${correctOption.letter} is correct. By the quadratic formula, the solutions to $ax^2+bx+c=0$ are $x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$. In the given equation, $a=1$, $b=${p}$, and $c=${q}$. The value under the square root is $b^2-4ac=${par(p)}^2-4(1)(${q})=${disc}$, and $-b=${negP}$. So $x=\\frac{${negP}\\pm\\sqrt{${disc}}}{2}$, which means the two solutions are ${correctText}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `What are the solutions to the equation $x^{2}${pTerm}${qTerm}=0$?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctText,
     explanation: explanation
   };
 }
};
