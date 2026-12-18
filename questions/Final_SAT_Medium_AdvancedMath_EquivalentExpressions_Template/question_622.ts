import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 622
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [exponents: 2-5, coefficients: 2-4, variable combinations]
 * - Difficulty factors: [Exponent rules, power of a product, power of a power, combining exponents]
 * - Distractor patterns: [Adding instead of multiplying exponents, mishandling coefficients, forgetting to distribute outer exponent]
 * - Constraints: [Must use power of a power rule: (a^m)^n = a^(mn), clean integer results]
 * - Question type: [Exponent simplification→Multiple Choice Text]
 * - Figure generation: [None - exponent manipulation]
 *
 * REVIEW FIX:
 * - Two wrong choices mixed two slips at once (coefficient times the power,
 *   plus a second mistake with the exponents), so only the correct choice had
 *   the right coefficient. Each wrong choice now comes from one slip: adding
 *   exponents, leaving the coefficient alone, or multiplying the coefficient
 *   by the power.
 * - The reasons named no values; each one now starts with its expression.
 * - Options are wrapped in $...$ and the explanation is plain sentences.
 */

export const generator_622 = {
  metadata: {
    id: "622",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Equivalent Expressions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // (c x^m y^n)^p, redrawn until all four choices differ:
    //   c * p === c ** p only for (c, p) = (2, 2)
    //   m + p === m * p only for m = p = 2 (and the same for n)
    let c = 3, m = 2, n = 1, p = 3;
    for (let tries = 0; tries < 200; tries++) {
      const cc = getRandomInt(2, 5);
      const mm = getRandomInt(1, 4);
      const nn = getRandomInt(1, 4);
      const pp = getRandomInt(2, 3);
      if (cc * pp === Math.pow(cc, pp)) continue;
      if (mm + pp === mm * pp && nn + pp === nn * pp) continue;
      c = cc; m = mm; n = nn; p = pp;
      break;
    }

    const pw = (v: string, e: number) => (e === 1 ? v : `${v}^{${e}}`);
    const monomial = (k: number, ex: number, ey: number) => `${k}${pw('x', ex)}${pw('y', ey)}`;

    const coeff = Math.pow(c, p);
    const inner = monomial(c, m, n);
    const original = `(${inner})^{${p}}`;
    const answer = monomial(coeff, m * p, n * p);

    const addedExponents = monomial(coeff, m + p, n + p);
    const coeffAlone = monomial(c, m * p, n * p);
    const coeffTimesPower = monomial(c * p, m * p, n * p);

    const sumText = `$${m} + ${p} = ${m + p}$ and $${n} + ${p} = ${n + p}$`;

    const optionsData = [
      { text: `$${answer}$`, isCorrect: true, reason: '' },
      { text: `$${addedExponents}$`, isCorrect: false, reason: `$${addedExponents}$ is the result of adding the exponents, ${sumText}, instead of multiplying them` },
      { text: `$${coeffAlone}$`, isCorrect: false, reason: `$${coeffAlone}$ is the result of raising the variables to the power of $${p}$ but leaving the coefficient $${c}$ unchanged` },
      { text: `$${coeffTimesPower}$`, isCorrect: false, reason: `$${coeffTimesPower}$ is the result of multiplying the coefficient by $${p}$, $${c} \\cdot ${p} = ${c * p}$, instead of raising it to the power of $${p}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. When a product is raised to a power, each factor is raised to that power. The coefficient becomes $${c}^{${p}} = ${coeff}$. When a power is raised to another power, the exponents are multiplied, so the exponent of $x$ becomes $${m} \\cdot ${p} = ${m * p}$ and the exponent of $y$ becomes $${n} \\cdot ${p} = ${n * p}$. Therefore, $${original} = ${answer}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `Which of the following is equivalent to $${original}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
