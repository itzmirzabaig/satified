import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 620
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 4, 20, 25 creating perfect square pattern]
 * - Difficulty factors: [Recognizing perfect square trinomial pattern, factoring with coefficients]
 * - Constraints: [Must generate perfect square trinomial a²x² + 2abxy + b²y² = (ax + by)²]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None - conceptual question]
 *
 * REVIEW FIX:
 * - The choices were plain text while the stem was set in math; they are now
 *   wrapped in $...$.
 * - The reasons were vague ("may be the result of incorrectly factoring") and
 *   named no values; each one now starts with its expression and shows the
 *   slip. The choice (2A)a + Bb comes from factoring only the last two terms,
 *   since 2AB ab + B² b² = Bb(2A a + B b).
 * - The coefficients now share no common factor, so the correct factor is
 *   never a form such as 2a + 4b that can be factored further.
 */

export const generator_620 = {
  metadata: {
    id: "620",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Equivalent Expressions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));

    // Perfect square pattern (Aa + Bb)². A must differ from B: if A = B = k the
    // polynomial is k²(a + b)², and the choices a + b and k²a + k²b would both
    // be factors too. Requiring gcd(A, B) = 1 with A, B >= 2 rules that out.
    let A = 4, B = 3;
    for (let tries = 0; tries < 100; tries++) {
      const x = getRandomInt(2, 7);
      const y = getRandomInt(2, 7);
      if (gcd(x, y) !== 1) continue;
      A = x; B = y;
      break;
    }

    const first = A * A;
    const last = B * B;
    const middle = 2 * A * B;
    const polynomial = `${first}a^2 + ${middle}ab + ${last}b^2`;

    const factor = `${A}a + ${B}b`;
    const noCoeffs = `a + b`;
    const lastTwoOnly = `${2 * A}a + ${B}b`;
    const noRoots = `${first}a + ${last}b`;

    const optionsData = [
      { text: `$${factor}$`, isCorrect: true, reason: '' },
      { text: `$${noCoeffs}$`, isCorrect: false, reason: `$${noCoeffs}$ ignores the coefficients, since $(a + b)^2$ is only $a^2 + 2ab + b^2$` },
      { text: `$${lastTwoOnly}$`, isCorrect: false, reason: `$${lastTwoOnly}$ is the result of factoring only the last two terms, $${middle}ab + ${last}b^2 = ${B}b(${lastTwoOnly})$, and leaving out the first term` },
      { text: `$${noRoots}$`, isCorrect: false, reason: `$${noRoots}$ uses the coefficients $${first}$ and $${last}$ instead of their square roots, $${A}$ and $${B}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The first and last terms of the polynomial are perfect squares, since $${first}a^2 = (${A}a)^2$ and $${last}b^2 = (${B}b)^2$. The middle term is twice the product of $${A}a$ and $${B}b$, since $2(${A}a)(${B}b) = ${middle}ab$. Therefore, the polynomial is the square of a binomial, $${polynomial} = (${factor})^2$, and $${factor}$ is a factor. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `Which of the following is a factor of the polynomial $${polynomial}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
