import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 664
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [a: 2-9, c: 2-9, d: -15 to 15, not 0]
 * - Difficulty factors: [Two-parameter infinite solutions condition]
 * - Distractor patterns: [wrong sign for a, a not distributed to c, sign dropped when solving for b]
 * - Constraints: [For infinite solutions: coefficients must match AND constants must match]
 * - Question type: [Multiple Choice Text]
 *
 * REVIEW FIX:
 * - Two wrong choices had b moved by 3 or by 2 from the answer, and one was just
 *   both values with the opposite sign, which no real mistake gives. The wrong
 *   choices are now a = -e (missed the minus sign in -ax), a not distributed to c,
 *   and the minus sign on b dropped when solving -b = d - ac.
 * - No wrong choice had a reason, and the explanation used colons and a check mark
 *   instead of sentences. It is now step by step, with a reason for each choice.
 * - The stem said "the equation above"; it now says "the given equation".
 * - Only 27 versions existed (a and c from 2 to 4, d from -3 to -1); the ranges
 *   are wider and d can be positive.
 */

export const generator_664 = {
  metadata: {
    id: "664",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Equation a(c - x) - b = d - ex. Distributing gives ac - ax - b = d - ex.
    // Infinitely many solutions: -a = -e (so a = e) and ac - b = d (so b = ac - d).
    let e = 3, c = 2, d = -1;
    for (let tries = 0; tries < 5000; tries++) {
      const ee = getRandomInt(2, 9);
      const cc = getRandomInt(2, 9);
      const dd = (getRandomInt(0, 1) === 0 ? 1 : -1) * getRandomInt(1, 15);
      const bb = ee * cc - dd;
      // b must not be 0 (its negative would be the same choice), and the
      // "dropped sign" b must differ from the "not distributed" b.
      if (bb === 0 || -bb === cc - dd) continue;
      e = ee; c = cc; d = dd;
      break;
    }
    const a = e;
    const b = a * c - d;
    const bWrongA = -e * c - d;   // using a = -e
    const bNoDistribute = c - d;  // constant taken as c - b instead of ac - b
    const bDropSign = d - a * c;  // -b = d - ac read as b = d - ac

    const choice = (av: number, bv: number) => `$a = ${av}$ and $b = ${bv}$`;
    const optionsData = [
      { text: choice(a, b), isCorrect: true, reason: '' },
      { text: choice(-e, bWrongA), isCorrect: false, reason: `$a = ${-e}$ comes from setting $a$ equal to $${-e}$, the coefficient of $x$ on the right side, but after distributing, the coefficient of $x$ on the left side is $-a$, not $a$` },
      { text: choice(a, bNoDistribute), isCorrect: false, reason: `$b = ${bNoDistribute}$ comes from not distributing $a$ to $${c}$, which makes the constant term on the left side $${c} - b$ instead of $${c}a - b$` },
      { text: choice(a, bDropSign), isCorrect: false, reason: `$b = ${bDropSign}$ comes from solving $-b = ${bDropSign}$ as $b = ${bDropSign}$, dropping the negative sign on $b$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const step = a * c > 0 ? `Subtracting $${a * c}$ from both sides` : `Adding $${-a * c}$ to both sides`;
    const explanation = `Choice ${correctOption.letter} is correct. Distributing $a$ on the left side gives $${c}a - ax - b = ${d} - ${e}x$. An equation has infinitely many solutions when its two sides are the same expression, so the coefficients of $x$ must be equal and the constant terms must be equal. Setting the coefficients of $x$ equal gives $-a = ${-e}$, so $a = ${a}$. Setting the constant terms equal gives $${c}a - b = ${d}$. Substituting $${a}$ for $a$ gives $${a * c} - b = ${d}$. ${step} gives $-b = ${d - a * c}$, so $b = ${b}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `$a(${c} - x) - b = ${d} - ${e}x$

In the given equation, $a$ and $b$ are constants. If the equation has infinitely many solutions, what are the values of $a$ and $b$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
