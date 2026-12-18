import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Helper function to format linear expressions like "3x + 2" or "x - 4".
 * Here a >= 1 and b is never 0.
 */
function formatLinearExpression(a: number, b: number): string {
  return `${a === 1 ? '' : a}x ${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
}

/**
 * Question 621
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [rational expression with linear numerator and denominator]
 * - Difficulty factors: [Simplifying rational expressions, factoring common terms]
 * - Constraints: [Must have common factor to cancel, resulting expression must be simpler]
 * - Question type: [Simplification→Multiple Choice Text]
 * - Figure generation: [None - algebraic simplification]
 *
 * REVIEW FIX:
 * - One choice was a constant that could print as 2/1, and another was a "sign
 *   error" in an expression that had no minus signs. The wrong choices are now
 *   real slips: dividing only the numerator, only the x terms, or only the
 *   constant terms by the common factor.
 * - The stem said "the expression below" although the expression sits beside
 *   the words; it is now part of the sentence.
 * - Constants can now be negative, options are wrapped in $...$, and each
 *   reason starts with its expression and names the slip.
 */

export const generator_621 = {
  metadata: {
    id: "621",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Equivalent Expressions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const signed = (v: number) => (getRandomInt(0, 1) === 0 ? v : -v);

    // Simplified form: (mx + n) / (px + q), with two guards:
    //   (1) mq !== np, otherwise the fraction is a constant and the choices
    //       that divide only some terms would be equivalent to it too.
    //   (2) gcd(m, n, p, q) === 1, otherwise it could be reduced further.
    let m = 4, n = 5, p = 2, q = 3;
    for (let tries = 0; tries < 200; tries++) {
      const mm = getRandomInt(1, 4);
      const nn = signed(getRandomInt(1, 6));
      const pp = getRandomInt(1, 4);
      const qq = signed(getRandomInt(1, 6));
      if (mm * qq === nn * pp) continue;
      if (gcd(gcd(mm, nn), gcd(pp, qq)) !== 1) continue;
      m = mm; n = nn; p = pp; q = qq;
      break;
    }

    // Common factor
    const k = getRandomInt(2, 4);

    const frac = (top: string, bottom: string) => `\\dfrac{${top}}{${bottom}}`;
    const num = formatLinearExpression(k * m, k * n);
    const den = formatLinearExpression(k * p, k * q);
    const simpleNum = formatLinearExpression(m, n);
    const simpleDen = formatLinearExpression(p, q);
    const original = frac(num, den);
    const simplified = frac(simpleNum, simpleDen);

    // None of these is equivalent to the original. The first is the original
    // divided by k (k >= 2). The other two agree with it only if mq = np.
    const topOnly = frac(simpleNum, den);
    const xTermsOnly = frac(formatLinearExpression(m, k * n), formatLinearExpression(p, k * q));
    const constantsOnly = frac(formatLinearExpression(k * m, n), formatLinearExpression(k * p, q));

    const optionsData = [
      { text: `$${simplified}$`, isCorrect: true, reason: '' },
      { text: `$${topOnly}$`, isCorrect: false, reason: `$${topOnly}$ is the result of dividing the numerator by $${k}$ but not the denominator` },
      { text: `$${xTermsOnly}$`, isCorrect: false, reason: `$${xTermsOnly}$ is the result of dividing only the $x$ terms by $${k}$ and leaving the constants $${k * n}$ and $${k * q}$ unchanged` },
      { text: `$${constantsOnly}$`, isCorrect: false, reason: `$${constantsOnly}$ is the result of dividing only the constants by $${k}$ and leaving the $x$ terms $${k * m}x$ and $${k * p}x$ unchanged` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Every term of the numerator and the denominator has a factor of $${k}$. The numerator can be rewritten as $${num} = ${k}(${simpleNum})$, and the denominator can be rewritten as $${den} = ${k}(${simpleDen})$. Dividing both the numerator and the denominator by $${k}$ gives $${original} = ${frac(`${k}(${simpleNum})`, `${k}(${simpleDen})`)} = ${simplified}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `Which of the following is equivalent to $${original}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
