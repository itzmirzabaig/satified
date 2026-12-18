import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 619
 *
 * FIXES:
 * - Removed undefined helper function `formatFactor`.
 * - Fixed logical errors in constructing the distractors (ensure unique options).
 * - Fixed return type of options (string[]).
 *
 * REVIEW FIX:
 * - The explanation was a markdown list (**Identify Pattern:** ...) and gave
 *   no reason for any wrong choice; it is now plain sentences in the standard
 *   format, and each reason starts with its expression and names the slip.
 * - An exponent of 1 printed as x^{1}; powers now print x, x^2, ...
 * - The "mixed error" choice always used + even when the correct factor used
 *   -; all wrong choices now use the same sign as the correct factor, so the
 *   sign never gives the answer away.
 * - Options are wrapped in $...$.
 */

export const generator_619 = {
  metadata: {
    id: "619",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Equivalent Expressions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Difference of Squares: (Ax^n)^2 - (By^m)^2 = (Ax^n + By^m)(Ax^n - By^m)
    const A = getRandomInt(2, 6);
    // B must differ from A: when A === B, distractor d1 (A^2 x^n ± B^2 y^m)
    // becomes A·(correct factor), which is itself a genuine factor of the
    // polynomial — giving the question two correct answers.
    let B = getRandomInt(2, 6);
    let bGuard = 0;
    while (B === A && bGuard++ < 50) B = getRandomInt(2, 6);
    if (B === A) B = A === 6 ? 5 : A + 1;
    const n = getRandomInt(1, 3);
    const m = getRandomInt(1, 3);

    const coeff1 = A * A;
    const exp1 = 2 * n;
    const coeff2 = B * B;
    const exp2 = 2 * m;

    const pw = (v: string, e: number) => (e === 1 ? v : `${v}^{${e}}`);
    const term = (c: number, v: string, e: number) => `${c}${pw(v, e)}`;

    const sq1 = term(coeff1, 'x', exp1);
    const sq2 = term(coeff2, 'y', exp2);
    const polynomial = `${sq1} - ${sq2}`;

    const term1 = term(A, 'x', n);
    const term2 = term(B, 'y', m);

    // Randomly choose which correct factor to display
    const isPlusCorrect = Math.random() < 0.5;
    const s = isPlusCorrect ? '+' : '-';
    const correctFactor = `${term1} ${s} ${term2}`;

    // Wrong coefficients (A^2, B^2 instead of A, B)
    const d1 = `${term(coeff1, 'x', n)} ${s} ${term(coeff2, 'y', m)}`;
    // Exponents not halved
    const d2 = `${term(A, 'x', exp1)} ${s} ${term(B, 'y', exp2)}`;
    // Square root taken of the first coefficient only
    const d3 = `${term1} ${s} ${term(coeff2, 'y', m)}`;

    const optionsData = [
      { text: `$${correctFactor}$`, isCorrect: true, reason: '' },
      { text: `$${d1}$`, isCorrect: false, reason: `$${d1}$ uses the coefficients $${coeff1}$ and $${coeff2}$ instead of their square roots, $${A}$ and $${B}$` },
      { text: `$${d2}$`, isCorrect: false, reason: `$${d2}$ keeps the exponents $${exp1}$ and $${exp2}$ instead of halving them to $${n}$ and $${m}$` },
      { text: `$${d3}$`, isCorrect: false, reason: `$${d3}$ uses the square root of $${coeff1}$ but keeps $${coeff2}$ instead of its square root, $${B}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `Which of the following is a factor of the polynomial $${polynomial}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Each term of $${polynomial}$ is a perfect square, since $${sq1} = (${term1})^2$ and $${sq2} = (${term2})^2$. A difference of squares factors as $a^2 - b^2 = (a - b)(a + b)$, so $${polynomial} = (${term1} - ${term2})(${term1} + ${term2})$. One of these factors, $${correctFactor}$, is among the choices. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
