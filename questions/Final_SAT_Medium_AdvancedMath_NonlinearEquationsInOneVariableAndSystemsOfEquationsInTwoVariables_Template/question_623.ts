import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 623
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient a: 2-6, inside sqrt: bx with b: 2-5]
 * - Difficulty factors: [Radical equation, isolation, final calculation of kx not just x]
 * - Constraints: [Must result in integer x — enforced answer-first:
 *   x = b*s^2 so that sqrt(b*x) = b*s is an exact integer for every draw]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * REVIEW FIX:
 * - The wrong choices were always 3x, 9x and 12x, so the answer was always
 *   the second smallest choice, and nothing in the work leads to 9x or 12x.
 *   They are now x, bx (both are stopping too early) and the result of not
 *   squaring the right side. A redraw loop keeps the four values distinct.
 * - The question always asked for 6x; the multiple now varies.
 * - Reasons were joined with a colon ("is incorrect: it is ..."); each one
 *   now starts with its value and names the slip.
 */

export const generator_623 = {
  metadata: {
    id: "623",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Answer-first construction: a*sqrt(bx) = c, find kx.
    // x = b*s^2 gives sqrt(bx) = b*s = q, so every step is an integer.
    let a = 4, b = 3, s = 2, k = 5; // x = 12, choices 60, 12, 36, 10
    for (let tries = 0; tries < 200; tries++) {
      const aa = getRandomInt(2, 9);
      const bb = getRandomInt(2, 7);
      const ss = getRandomInt(2, 4);
      const kk = getRandomInt(2, 8);
      const xx = bb * ss * ss;
      if (xx > 64) continue;
      if (new Set([kk * xx, xx, bb * xx, kk * ss]).size < 4) continue;
      a = aa; b = bb; s = ss; k = kk;
      break;
    }

    const x = b * s * s;
    const q = b * s;          // sqrt(bx)
    const c = a * q;          // right-hand side
    const answer = k * x;

    const optionsData = [
      { text: String(answer), isCorrect: true, reason: '' },
      { text: String(x), isCorrect: false, reason: `$${x}$ is the value of $x$, not the value of $${k}x$` },
      { text: String(b * x), isCorrect: false, reason: `$${b * x}$ is the value of $${b}x$, not the value of $${k}x$` },
      { text: String(k * s), isCorrect: false, reason: `$${k * s}$ is the result of not squaring $${q}$, which gives $${b}x = ${q}$ and $x = ${s}$ instead of $x = ${x}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Dividing both sides of $${a}\\sqrt{${b}x} = ${c}$ by $${a}$ gives $\\sqrt{${b}x} = ${q}$. Squaring both sides gives $${b}x = ${q * q}$. Dividing both sides by $${b}$ gives $x = ${x}$. Therefore, $${k}x = ${k}(${x}) = ${answer}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `If $${a}\\sqrt{${b}x} = ${c}$, what is the value of $${k}x$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
