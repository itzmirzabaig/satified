import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 658
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Infinite solutions condition with fractions]
 * - Constraints: [For infinitely many solutions: a = m*k AND n = m*p]
 * - Question type: [Multiple Choice Text]
 *
 * MATH NOTE: The equation is  m*x + n = a(x + p)/k.  Expanding the right side
 * gives (a/k)x + (a*p)/k. For the equation to have infinitely many solutions
 * both sides must be identical, which forces TWO conditions:
 *   coefficient of x:  m = a/k        =>  a = m*k
 *   constant term:     n = (a*p)/k = (m*k*p)/k = m*p
 * So n must equal m*p, or the premise of the question is false.
 *
 * REVIEW FIX:
 * - Two wrong choices were m + k and a + k, dismissed as "over-counts the
 *   product by k". They are now m/k (divided instead of multiplied) and nk
 *   (matched a/k with the constant term).
 * - The reasons were one sentence joined with semicolons that named no choice
 *   letters; each wrong choice now has its own.
 * - m and p can now be negative, so the answer is not always the second or
 *   third smallest positive number.
 */

export const generator_658 = {
  metadata: {
    id: "658",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const signed = (v: number) => (v < 0 ? `- ${-v}` : `+ ${v}`);
    const sign = () => (getRandomInt(0, 1) === 0 ? 1 : -1);

    // m is a multiple of k, so the choice m/k is a whole number. The four
    // choices mk, m, m/k and nk = mkp are always different because k >= 2 and
    // p is a whole number other than -1, 0 and 1.
    const k = getRandomInt(2, 5);
    const j = sign() * getRandomInt(1, 3);
    const m = k * j;
    const p = sign() * getRandomInt(2, 7);
    const n = m * p;          // forced by the constant terms
    const a = m * k;          // the value being asked for

    const right = `\\dfrac{a(x ${signed(p)})}{${k}}`;
    const equation = `${m}x ${signed(n)} = ${right}`;

    const optionsData = [
      { text: `$${a}$`, isCorrect: true, reason: '' },
      { text: `$${m}$`, isCorrect: false, reason: `$${m}$ is the value of $\\dfrac{a}{${k}}$, not the value of $a$` },
      { text: `$${j}$`, isCorrect: false, reason: `$${j}$ is the result of dividing $${m}$ by $${k}$ instead of multiplying $${m}$ by $${k}$` },
      { text: `$${n * k}$`, isCorrect: false, reason: `$${n * k}$ is the result of setting $\\dfrac{a}{${k}}$ equal to the constant term $${n}$ instead of to the coefficient of $x$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. A linear equation has infinitely many solutions only when its two sides are the same expression. Since $\\dfrac{a(x ${signed(p)})}{${k}} = \\dfrac{a}{${k}}(x ${signed(p)})$ and $${m}x ${signed(n)} = ${m}(x ${signed(p)})$, the two sides are the same when $\\dfrac{a}{${k}} = ${m}$. Multiplying both sides by $${k}$ gives $a = ${a}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `$$${equation}$$\nIn the given equation, $a$ is a constant. If the equation has infinitely many solutions, what is the value of $a$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
