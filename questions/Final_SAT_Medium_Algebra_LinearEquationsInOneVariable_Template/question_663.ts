import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 663
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Solving for expression (x+c) rather than x]
 * - Constraints: [Let u = x+c, solve hi*u = lo*u + d, so u = d/(hi - lo)]
 * - Question type: [Multiple Choice Text]
 *
 * REVIEW FIX:
 * - The coefficients always differed by 1, so the answer was always the constant
 *   printed in the equation and no division was needed. They now differ by 2 to 6.
 * - Two wrong choices were -c ("mishandling the constant term") and the answer
 *   plus c. They are now the constant d (did not divide) and d divided by the
 *   wrong number.
 * - One reason was joined with a semicolon; each one now starts with its value.
 */

export const generator_663 = {
  metadata: {
    id: "663",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const sign = () => (getRandomInt(0, 1) === 0 ? 1 : -1);

    // hi(x + c) = lo(x + c) + d gives (hi - lo)(x + c) = d. Redraw until d can
    // also be divided by hi or by hi + lo and all four choices are different.
    let hi = 5, lo = 3, c = 4, u = 10, third = 4;
    for (let tries = 0; tries < 5000; tries++) {
      const ll = getRandomInt(2, 9);
      const hh = ll + getRandomInt(2, 6);
      const cc = sign() * getRandomInt(2, 12);
      const uu = sign() * getRandomInt(2, 24);
      const dd = (hh - ll) * uu;
      const pool = [dd / hh, dd / (hh + ll)].filter(v => Number.isInteger(v));
      if (pool.length === 0 || Math.abs(dd) > 120) continue;
      const pick = shuffle(pool)[0];
      if (uu === cc || new Set([uu, uu - cc, dd, pick]).size !== 4) continue;
      hi = hh; lo = ll; c = cc; u = uu; third = pick;
      break;
    }
    const k = hi - lo;
    const d = k * u;
    const x = u - c;
    const expr = `x ${c < 0 ? '-' : '+'} ${Math.abs(c)}`;
    const signedD = `${d < 0 ? '-' : '+'} ${Math.abs(d)}`;

    const optionsData = [
      { text: `$${u}$`, isCorrect: true, reason: '' },
      { text: `$${x}$`, isCorrect: false, reason: `$${x}$ is the value of $x$, not the value of $${expr}$` },
      { text: `$${d}$`, isCorrect: false, reason: `$${d}$ is the value of $${k}(${expr})$, not the value of $${expr}$` },
      { text: `$${third}$`, isCorrect: false, reason: third * (hi + lo) === d
        ? `$${third}$ is the result of dividing $${d}$ by $${hi} + ${lo} = ${hi + lo}$ instead of by $${hi} - ${lo} = ${k}$`
        : `$${third}$ is the result of dividing $${d}$ by $${hi}$ without first subtracting $${lo}(${expr})$ from both sides` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Subtracting $${lo}(${expr})$ from both sides gives $${hi}(${expr}) - ${lo}(${expr}) = ${d}$, or $${k}(${expr}) = ${d}$. Dividing both sides by $${k}$ gives $${expr} = ${u}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `If $${hi}(${expr}) = ${lo}(${expr}) ${signedD}$, what is the value of $${expr}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
