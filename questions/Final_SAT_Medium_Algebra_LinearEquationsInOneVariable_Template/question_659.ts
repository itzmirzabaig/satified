import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 659
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Solving for the expression x-c rather than x]
 * - Constraints: [(a+b)(x-c) = d, so x-c = targetValue]
 * - Question type: [Multiple Choice Text]
 *
 * MATH NOTE: The equation is a(x-c) + b(x-c) = d. Letting u = x-c gives
 * (a+b)u = d, so u = d/(a+b). We build d = (a+b)*targetValue so u = targetValue
 * exactly. The question asks for u = x-c.
 *
 * REVIEW FIX:
 * - The wrong choices were c, x and x + c ("adds c one extra time"), so the
 *   answer was always the smallest choice. They are now x, d/a, d/b or d/(ab),
 *   which come from real mistakes with the coefficients.
 * - The reasons were one sentence joined with semicolons that named no choice
 *   letters; each wrong choice now has its own.
 * - The expression can now be x + c as well as x - c, and the answer can be
 *   negative.
 */

export const generator_659 = {
  metadata: {
    id: "659",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const sign = () => (getRandomInt(0, 1) === 0 ? 1 : -1);

    // a(x + c) + b(x + c) = d with x + c = u. Redraw until x and two of the
    // other wrong choices are whole numbers and all four choices are different.
    let a = 2, b = 4, c = -5, u = 4;
    let others = [12, 6];
    for (let tries = 0; tries < 3000; tries++) {
      const aa = getRandomInt(2, 9);
      const bb = getRandomInt(2, 9);
      const cc = sign() * getRandomInt(2, 12);
      const uu = sign() * getRandomInt(2, 12);
      const dd = (aa + bb) * uu;
      const pool = [dd / aa, dd / bb, dd / (aa * bb)].filter(v => Number.isInteger(v));
      if (aa === bb || pool.length < 2 || Math.abs(dd) > 150) continue;
      const picked = shuffle(pool).slice(0, 2);
      if (uu === cc || new Set([uu, uu - cc, ...picked]).size !== 4) continue;
      a = aa; b = bb; c = cc; u = uu; others = picked;
      break;
    }
    const d = (a + b) * u;
    const x = u - c;
    const expr = `x ${c < 0 ? '-' : '+'} ${Math.abs(c)}`;

    const slip = (v: number) =>
      v === d / a ? `is the result of dividing $${d}$ by only $${a}$ instead of by $${a} + ${b} = ${a + b}$`
        : v === d / b ? `is the result of dividing $${d}$ by only $${b}$ instead of by $${a} + ${b} = ${a + b}$`
          : `is the result of dividing $${d}$ by $${a}(${b}) = ${a * b}$ instead of by $${a} + ${b} = ${a + b}$`;

    const optionsData = [
      { text: `$${u}$`, isCorrect: true, reason: '' },
      { text: `$${x}$`, isCorrect: false, reason: `$${x}$ is the value of $x$, not the value of $${expr}$` },
      ...others.map(v => ({ text: `$${v}$`, isCorrect: false, reason: `$${v}$ ${slip(v)}` }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Both terms on the left side have the factor $${expr}$, so they can be combined to give $(${a} + ${b})(${expr}) = ${d}$, or $${a + b}(${expr}) = ${d}$. Dividing both sides by $${a + b}$ gives $${expr} = ${u}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `If $${a}(${expr}) + ${b}(${expr}) = ${d}$, what is the value of $${expr}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
