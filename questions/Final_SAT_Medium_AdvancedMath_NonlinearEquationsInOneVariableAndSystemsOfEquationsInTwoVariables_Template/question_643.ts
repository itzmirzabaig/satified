import { getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 643
*
* ORIGINAL ANALYSIS:
* - Number ranges: [constant: 12]
* - Difficulty factors: [Factoring, finding factor pairs, sum of roots]
* - Distractor patterns: [Not applicable - fill in]
* - Constraints: [Two positive-integer roots, a > 0]
* - Question type: [Fill-in-the-blank]
* - Figure generation: [None]
*
* FIX: The original returned several comma-separated values as the answer,
* which the grader (single typed number/fraction) cannot accept. We now ask
* for the least or the greatest possible value of a, which is a single,
* uniquely determined integer.
*/

export const generator_643 = {
 metadata: {
   id: "643",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },

 generate: (): QuestionData => {
   // x^2 - a x + product = 0 with two positive-integer roots p, q means
   //   p + q = a,  p * q = product,  a > 0.
   // Every factor pair (p, q) of `product` yields a valid a = p + q, so the
   // least (or greatest) such a is a single unique integer.
   //
   // None of these constants is a perfect square, so the two solutions are
   // always different, and each has at least three factor pairs.
   // Before, only 7 constants were used and the question always asked for the
   // least value; the explanation left the answer to its second to last sentence.
   const product = getRandomElement([12, 18, 20, 24, 28, 30, 32, 40, 42, 45, 48, 50, 54, 56, 60]);
   const word = getRandomElement(['least', 'greatest']);

   // All unordered factor pairs (p <= q) and their sums.
   const pairs: Array<[number, number]> = [];
   for (let p = 1; p * p <= product; p++) {
     if (product % p === 0) pairs.push([p, product / p]);
   }
   const sums = pairs.map(([p, q]) => p + q);
   const answer = word === 'least' ? Math.min(...sums) : Math.max(...sums);
   const [pAns, qAns] = pairs[sums.indexOf(answer)];

   const list = (items: string[]) => `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
   const sumList = list(pairs.map(([p, q]) => `$${p}+${q}=${p + q}$`));

   return {
     questionText: `In the equation $x^2-ax+${product}=0$, $a$ is a constant and $a>0$. If the equation has two positive integer solutions, what is the ${word} possible value of $a$?`,
     figureCode: null,
     options: [],
     correctAnswer: String(answer),
     explanation: `The correct answer is ${answer}. If the two solutions are $p$ and $q$, then $x^2-ax+${product}=(x-p)(x-q)=x^2-(p+q)x+pq$. Matching the two sides gives $a=p+q$ and $pq=${product}$, so $a$ is the sum of two positive integers whose product is ${product}. The sums of the factor pairs of ${product} are ${sumList}. The ${word} of these sums is $${answer}$, when the solutions are $${pAns}$ and $${qAns}$, so the ${word} possible value of $a$ is $${answer}$.`
   };
 }
};
