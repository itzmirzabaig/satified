import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 642
*
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficients: 1, 12, -40]
* - Difficulty factors: [Quadratic formula with simplification, radical form]
* - Distractor patterns: [A: wrong sign on -b, B: dropped -b term, C: unsimplified radical]
* - Constraints: [Discriminant not a perfect square; radical must genuinely simplify]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_642 = {
 metadata: {
   id: "642",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },

 generate: (): QuestionData => {
   // ANSWER-FIRST CONSTRUCTION: the solutions are  first +/- kRad*sqrt(mRad)
   // with mRad square-free and kRad >= 2, so the radical genuinely simplifies.
   // The equation is then  w^2 - 2*first*w + (first^2 - kRad^2*mRad) = 0.
   //   Discriminant D = 4*kRad^2*mRad, so sqrt(D) = 2*kRad*sqrt(mRad).
   // Before, the middle term was always positive, the constant was always
   // negative and the keyed solution always had a plus sign. The explanation
   // put the letter after the work, and one wrong choice just dropped the -b
   // term; it is now the numerator before dividing by 2.
   const squareFree = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
   let half = 0, kRad = 0, mRad = 0, con = 0;
   do {
     half = getRandomInt(2, 9);
     kRad = getRandomInt(2, 4);
     mRad = getRandomElement(squareFree);
     con = half * half - kRad * kRad * mRad;
   } while (Math.abs(con) < 2 || Math.abs(con) > 99);
   const first = half * getRandomElement([1, -1]);
   const pm = getRandomElement(['+', '-']);

   const B = -2 * first;
   const disc = 4 * kRad * kRad * mRad;       // = B^2 - 4*con, never a perfect square
   const signed = (n: number) => `${n > 0 ? '+' : '-'}${Math.abs(n)}`;
   const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
   const sol = (f: number, k: number) => `${f}${pm}${k === 1 ? '' : k}\\sqrt{${mRad}}`;

   const optionsData = [
     { text: `$${sol(first, kRad)}$`, isCorrect: true, reason: '' },
     { text: `$${sol(-first, kRad)}$`, isCorrect: false, reason: `$${sol(-first, kRad)}$ comes from using $b$ instead of $-b$ in the numerator of the quadratic formula` },
     { text: `$${sol(first, 1)}$`, isCorrect: false, reason: `$${sol(first, 1)}$ comes from leaving out the factor of $${kRad}$ when simplifying the radical` },
     { text: `$${sol(2 * first, 2 * kRad)}$`, isCorrect: false, reason: `$${sol(2 * first, 2 * kRad)}$ is only the numerator of the quadratic formula, before dividing by $2a=2$` }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   const explanation = `Choice ${correctOption.letter} is correct. By the quadratic formula, the solutions to $aw^2+bw+c=0$ are $w=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}$. In the given equation, $a=1$, $b=${B}$, and $c=${con}$. The value under the square root is $b^2-4ac=${par(B)}^2-4(1)(${con})=${disc}$, so $w=\\frac{${2 * first}\\pm\\sqrt{${disc}}}{2}$. Since $${disc}=${4 * kRad * kRad}\\cdot${mRad}$, it follows that $\\sqrt{${disc}}=${2 * kRad}\\sqrt{${mRad}}$. Dividing both terms of the numerator by 2 gives $w=${first}\\pm${kRad}\\sqrt{${mRad}}$. One of these solutions is $${sol(first, kRad)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$w^2${signed(B)}w${signed(con)}=0$$\nWhich of the following is a solution to the given equation?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: explanation
   };
 }
};
