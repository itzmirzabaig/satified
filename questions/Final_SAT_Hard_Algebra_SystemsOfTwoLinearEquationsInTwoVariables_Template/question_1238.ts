import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1238
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [prices: $5.50, $3.00, $6.50, $8.00, totals: $37, $66, answer: 5]
 * - Difficulty factors: [Word problem, two stores, system of two equations]
 * - Distractor patterns: [Raspberry quantity instead of blackberry, total pints]
 * - Constraints: [System must have integer solution]
 * - Question type: [Figure+Table→Multiple Choice Text]
 * - Figure generation: [Two lines intersecting]
 */

export const generator_1238 = {
  metadata: {
    id: "1238",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the explanation did not start with the answer, skipped the
    // elimination ("solving this system gives"), printed coefficients as (4)b,
    // and one wrong choice was "twice the blackberries", which is no real slip.
    // That choice is now the result of ignoring the raspberry price difference.
    // Answer-first construction: choose the integer solution (r raspberry pints,
    // b blackberry pints) and clean store prices, then derive the two totals.
    let r = 0, b = 0;
    let r1 = 0, b1 = 0, r2 = 0, b2 = 0;
    let total1 = 0, total2 = 0, naive = 0;

    let tries = 0;
    let ready = false;
    while (!ready && tries++ < 500) {
      // r is even so a half-dollar raspberry price still yields whole totals.
      r = 2 * getRandomInt(1, 4);        // {2,4,6,8}
      b = getRandomInt(2, 8);            // {2..8}

      r1 = getRandomInt(4, 7) + 0.5;     // {4.5,5.5,6.5,7.5}
      b1 = getRandomInt(2, 4);           // {2,3,4}
      r2 = r1 + getRandomInt(1, 3);      // Store B raspberries cost more
      b2 = b1 + getRandomInt(3, 6);      // Store B blackberries cost more

      // Unique solution requires a nonzero determinant.
      if (r1 * b2 - r2 * b1 === 0) continue;

      total1 = r1 * r + b1 * b;          // integer by construction
      total2 = r2 * r + b2 * b;

      // Slip: subtract the totals and divide by the blackberry price difference
      // only, as if the raspberry prices were the same at both stores.
      naive = (total2 - total1) / (b2 - b1);
      if (!Number.isInteger(naive)) continue;

      if (new Set([b, r, r + b, naive]).size !== 4) continue;
      ready = true;
    }

    if (!ready) {
      // Clean fallback that satisfies every guard: naive = 5 + (2*4)/4 = 7.
      r = 4; b = 5;
      r1 = 5.5; b1 = 2; r2 = 7.5; b2 = 6;
      total1 = r1 * r + b1 * b;          // 32
      total2 = r2 * r + b2 * b;          // 60
      naive = (total2 - total1) / (b2 - b1);
    }

    const optionsData = [
      { text: `${b}`, isCorrect: true, reason: '' },
      { text: `${r}`, isCorrect: false, reason: `${r} is the number of pints of raspberries, not blackberries` },
      { text: `${r + b}`, isCorrect: false, reason: `${r + b} is the total number of pints of raspberries and blackberries, $${r} + ${b}$` },
      { text: `${naive}`, isCorrect: false, reason: `${naive} results from dividing the difference in the totals, $${total2} - ${total1} = ${total2 - total1}$, by the difference in the blackberry prices, $${b2} - ${b1} = ${b2 - b1}$, which ignores that raspberries also cost more at Store B` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index),
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // Currency stays escaped (\$) and OUTSIDE math so MathJax cannot pair it.
    const price = (p: number) => `\\$${p.toFixed(2)}`;
    const n = (x: number) => String(Number(x.toFixed(2)));
    const term = (c: number, v: string) => (c === 1 ? v : `${n(c)}${v}`);

    // Eliminate b: multiply Store A by b2 and Store B by b1.
    const p = r1 * b2, q = r2 * b1, T1 = total1 * b2, T2 = total2 * b1;
    const eqA = `${term(r1, 'r')} + ${term(b1, 'b')} = ${total1}`;
    const eqB = `${term(r2, 'r')} + ${term(b2, 'b')} = ${total2}`;
    const scaledA = `${term(p, 'r')} + ${term(b1 * b2, 'b')} = ${n(T1)}`;
    const scaledB = `${term(q, 'r')} + ${term(b1 * b2, 'b')} = ${n(T2)}`;
    const subtract = p > q
      ? `Subtracting the second of these equations from the first gives $${term(p - q, 'r')} = ${n(T1 - T2)}$`
      : `Subtracting the first of these equations from the second gives $${term(q - p, 'r')} = ${n(T2 - T1)}$`;

    return {
      questionText: `Store A sells raspberries for ${price(r1)} per pint and blackberries for ${price(b1)} per pint. Store B sells raspberries for ${price(r2)} per pint and blackberries for ${price(b2)} per pint. A certain purchase of raspberries and blackberries would cost ${price(total1)} at Store A or ${price(total2)} at Store B. How many pints of blackberries are in this purchase?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Let $r$ be the number of pints of raspberries and $b$ the number of pints of blackberries in the purchase. The cost at Store A gives $${eqA}$, and the cost at Store B gives $${eqB}$. Multiplying the first equation by $${b2}$ and the second by $${b1}$ gives $${scaledA}$ and $${scaledB}$. ${subtract}, so $r = ${r}$. Substituting $${r}$ for $r$ in the first equation gives $${n(r1 * r)} + ${term(b1, 'b')} = ${total1}$, so $${term(b1, 'b')} = ${total1 - r1 * r}$ and $b = ${b}$. The purchase has ${b} pints of blackberries. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`,
    };
  }
};
