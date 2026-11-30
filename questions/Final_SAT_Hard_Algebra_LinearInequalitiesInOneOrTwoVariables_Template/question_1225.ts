import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1225
 * Skill: Linear Inequalities In One Or Two Variables
 * Difficulty: Hard
 *
 * Description: Modeling a commission-based salary inequality.
 * Earnings E = base salary x + (rate/100) * sales s.
 * Goal: minMult * x <= E <= maxMult * x. Solve for s.
 * Issues fixed:
 * - correctAnswer was a bare letter (CORRECT_MISMATCH); now the correct option text.
 * - Distractor letters in the explanation now taken from the shuffled array.
 * - The commission percent showed a literal "$" ("$11%"): it was wrapped in
 *   math delimiters ($11\%$), and the renderer chokes on the escaped percent
 *   and falls back to raw display (same bug class as Question 454's
 *   $39\%$). The percent is now plain text — a bare number + % needs no
 *   math mode. All other math segments in this stem ($x$, $2$, $5$, $s$)
 *   render correctly and are unchanged.
 */
export const generator_1225 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: one choice and the explanation showed "1x" whenever the lower multiple was
    // 2, and the reasons for the wrong choices did not name the choice.
    const rate = getRandomInt(8, 15);           // commission, as an integer percent
    const minMultiplier = getRandomInt(2, 3);   // lower bound factor for base salary
    const maxMultiplier = getRandomInt(4, 5);   // upper bound factor for base salary

    // minMultiplier * x <= x + (rate/100)s <= maxMultiplier * x
    // [100(minMultiplier - 1)/rate] x <= s <= [100(maxMultiplier - 1)/rate] x
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

    // num/den times x, reduced, without a coefficient of 1.
    const xTerm = (num: number, den = 1): string => {
      const g = gcd(num, den);
      const n = num / g;
      const d = den / g;
      if (d === 1) return n === 1 ? 'x' : `${n}x`;
      return `\\frac{${n}}{${d}}x`;
    };

    const low = minMultiplier - 1;
    const high = maxMultiplier - 1;
    const range = (a: string, b: string) => `$${a} \\le s \\le ${b}$`;

    const correctText = range(xTerm(100 * low, rate), xTerm(100 * high, rate));
    const noSubtract = range(xTerm(100 * minMultiplier, rate), xTerm(100 * maxMultiplier, rate));
    const noRate = range(xTerm(low), xTerm(high));
    const neither = range(xTerm(minMultiplier), xTerm(maxMultiplier));

    // The four ranges are always different: the multiples 1 to 5 never match after
    // scaling by 100/rate, because the rate is at most 15.
    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      { text: noSubtract, isCorrect: false, reason: `${noSubtract} is the result of multiplying $${xTerm(minMultiplier)}$ and $${xTerm(maxMultiplier)}$ by $\\frac{100}{${rate}}$ without first subtracting the base salary $x$` },
      { text: noRate, isCorrect: false, reason: `${noRate} gives the possible commission earnings rather than the possible total sales, since it was not divided by the commission rate of ${rate}%` },
      { text: neither, isCorrect: false, reason: `${neither} gives the possible total earnings rather than the possible total sales, ignoring both the base salary and the commission rate of ${rate}%` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A salesperson's total earnings consist of a base salary of $x$ dollars per year, plus commission earnings of ${rate}% of the total sales the salesperson makes during the year. This year, the salesperson has a goal for the total earnings to be at least $${minMultiplier}$ times and at most $${maxMultiplier}$ times the base salary. Which of the following inequalities represents all possible values of total sales $s$, in dollars, the salesperson can make this year in order to meet that goal?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The total earnings, in dollars, are the base salary plus the commission, or $x + \\frac{${rate}}{100}s$. The goal is for the total earnings to be at least $${minMultiplier}x$ and at most $${maxMultiplier}x$, so $${minMultiplier}x \\le x + \\frac{${rate}}{100}s \\le ${maxMultiplier}x$. Subtracting $x$ from each part gives $${xTerm(low)} \\le \\frac{${rate}}{100}s \\le ${xTerm(high)}$. Multiplying each part by $\\frac{100}{${rate}}$ gives ${correctText}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
