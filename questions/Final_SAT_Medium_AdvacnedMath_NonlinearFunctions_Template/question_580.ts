import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 580
 *
 * ORIGINAL ANALYSIS:
 * - Type: Exponential model from two points
 * - Number ranges: Initial ~36100, final ~68071 after 13 years
 * - Difficulty: Medium - deriving exponential equation from data points
 * - Distractor patterns: Wrong initial value, decay instead of growth
 *
 * FIXED:
 * - Currency is now escaped (\$) everywhere, so every field has a balanced,
 *   even count of math-$ delimiters (was TEX_UNBALANCED / DOLLAR_RISK).
 * - Final balance cents are computed from initial * (1 + r)^years (integer
 *   cents), not a fabricated hardcoded ".93" appended to a rounded value.
 * - Options are proper math-mode strings ($A(t) = ...$) so ^t renders;
 *   correctAnswer exactly equals the correct option string.
 * - Explanation verifies the correct equation against the given balance
 *   using the same live variables.
 */

export const generator_580 = {
  metadata: {
    id: "580",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: the rate was always 5%, initial amounts showed .00 inside the
    // equations, one wrong choice combined two slips at once, the reasons did
    // not start with their values, said "base of the exponent" and used a
    // semicolon. Now the rate varies from 3% to 7%, whole dollar amounts are
    // written without cents in the equations, the combined slip is replaced by
    // using the final balance as the starting value, and each reason names its value.
    let initialAmount = 0, years = 0, ratePct = 0;
    let initialCents = 0, finalCents = 0, diffCents = 0;
    // Redraw (never nudge) until the three starting values are all different.
    do {
      initialAmount = getRandomInt(30000, 40000); // whole dollars
      years = getRandomInt(10, 15);
      ratePct = getRandomInt(3, 7);
      // Work in integer cents so displayed amounts are exact for every draw.
      initialCents = initialAmount * 100;
      finalCents = Math.round(initialAmount * Math.pow(1 + ratePct / 100, years) * 100);
      diffCents = finalCents - initialCents;
    } while (diffCents === initialCents || diffCents === finalCents);
    const factorStr = `1.0${ratePct}`;
    const rateStr = `0.0${ratePct}`;

    // Prose (plain text) money with cents: "36,100.00", always prefixed with \$ below.
    const money = (cents: number): string =>
      (cents / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    // Math-mode money: braced commas, and no ".00" on whole dollar amounts.
    const moneyTex = (cents: number): string =>
      (cents % 100 === 0 ? (cents / 100).toLocaleString('en-US') : money(cents)).replace(/,/g, '{,}');

    const questionText = `A company opens a savings account with an initial balance of \\$${money(initialCents)}. The account earns interest, and no additional deposits or withdrawals are made. The account balance is given by an exponential function $A$, where $A(t)$ is the account balance, in dollars, $t$ years after the account is opened. The account balance after ${years} years is \\$${money(finalCents)}. Which equation could define $A$?`;

    const correctText = `$A(t) = ${moneyTex(initialCents)}(${factorStr})^t$`;

    const optionsData = [
      { text: correctText, isCorrect: true, reason: `` },
      { text: `$A(t) = ${moneyTex(diffCents)}(${factorStr})^t$`, isCorrect: false, reason: `\\$${money(diffCents)} is the interest earned over ${years} years, $${moneyTex(finalCents)} - ${moneyTex(initialCents)}$, but the coefficient must be the initial balance, \\$${money(initialCents)}, which is the value of $A(0)$` },
      { text: `$A(t) = ${moneyTex(finalCents)}(${factorStr})^t$`, isCorrect: false, reason: `\\$${money(finalCents)} is the balance after ${years} years, but the coefficient must be the balance when $t = 0$, which is \\$${money(initialCents)}` },
      { text: `$A(t) = ${moneyTex(initialCents)}(${rateStr})^t$`, isCorrect: false, reason: `${rateStr} is the interest rate written as a decimal, but the base must be the growth factor $1 + ${rateStr} = ${factorStr}$, and a base of ${rateStr} would make the balance shrink each year` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const correctAnswer = correctOption.text;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. An exponential function that models the account balance can be written as $A(t) = a(b)^t$, where $a$ is the initial balance, in dollars, and $b$ is the growth factor for each year. The initial balance is \\$${money(initialCents)}, so $a = ${moneyTex(initialCents)}$. Because the balance grows, the growth factor must be greater than 1. With a growth factor of $b = ${factorStr}$, which corresponds to ${ratePct} percent interest earned each year, the balance after ${years} years is $A(${years}) = ${moneyTex(initialCents)}(${factorStr})^{${years}} \\approx ${moneyTex(finalCents)}$, which matches the given account balance of \\$${money(finalCents)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};
