import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 834 (Placeholder ID for infinitely many solutions question)
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 2, 16, 8 (small integers)]
 * - Difficulty factors: [Understanding infinite solutions condition for linear equations]
 * - Distractor patterns: [Various integers that don't satisfy both coefficient and constant equality]
 * - Constraints: [For infinite solutions: ax + b = cx + d requires a=c and b=d]
 * - Question type: [Fill-in-the-blank]
 */

export const generator_834 = {
  metadata: {
    id: "834",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  // Fixed (Q1305): the explanation did not start with "The correct answer is N.", used the
  // hyphenated "left-hand side" and "right-hand side", and left the final value outside math; every
  // draw had the same form (always "+", always asking for the factor a). Now the signs vary, it asks
  // either for the factor a in mx + n = a(x + p) or for the constant b in k(cx + d) = kcx + b, and
  // the explanation starts with the answer and typesets every value.
  generate: (): QuestionData => {
    // Signed term helpers: term(-3, 'a') -> "- 3a", term(5, '') -> "+ 5".
    const term = (v: number, s: string) => `${v < 0 ? '-' : '+'} ${Math.abs(v)}${s}`;
    const num = (v: number) => (v < 0 ? `$${v}$` : `${v}`);
    const askFactor = getRandomInt(0, 1) === 1;

    if (askFactor) {
      // mx + n = a(x + p) is an identity only when a = m and ap = n, so build n = m * p.
      const m = getRandomInt(2, 7);
      const p = getRandomInt(2, 6) * getRandomElement([1, -1]);
      const n = m * p;
      const eq = `${m}x ${term(n, '')} = a(x ${term(p, '')})`;
      return {
        questionText: `$${eq}$\n\nIn the given equation, $a$ is a constant. If the equation has infinitely many solutions, what is the value of $a$?`,
        figureCode: null,
        options: [],
        correctAnswer: m.toString(),
        explanation: `The correct answer is ${m}. A linear equation has infinitely many solutions when its two sides are equivalent expressions. Distributing $a$ on the right side of $${eq}$ gives $${m}x ${term(n, '')} = ax ${term(p, 'a')}$. For the two sides to be equivalent, the coefficients of $x$ must be equal, so $a = ${m}$. The constant terms must also be equal, and with $a = ${m}$ the constant term on the right side is $${p}(${m}) = ${n}$, which matches the left side. Therefore, the value of $a$ is $${m}$.`
      };
    }

    // k(cx + d) = kcx + b is an identity only when b = kd.
    const k = getRandomInt(2, 6);
    const c = getRandomInt(1, 4);
    const d = getRandomInt(2, 9) * getRandomElement([1, -1]);
    const b = k * d;
    const cx = c === 1 ? 'x' : `${c}x`; // never show "1x"
    const eq = `${k}(${cx} ${term(d, '')}) = ${k * c}x + b`;
    return {
      questionText: `$${eq}$\n\nIn the given equation, $b$ is a constant. If the equation has infinitely many solutions, what is the value of $b$?`,
      figureCode: null,
      options: [],
      correctAnswer: b.toString(),
      explanation: `The correct answer is ${num(b)}. A linear equation has infinitely many solutions when its two sides are equivalent expressions. Distributing $${k}$ on the left side of $${eq}$ gives $${k * c}x ${term(b, '')} = ${k * c}x + b$. The coefficients of $x$ are already equal, so the two sides are equivalent only when the constant terms are equal. Therefore, $b = ${b}$.`
    };
  }
};
