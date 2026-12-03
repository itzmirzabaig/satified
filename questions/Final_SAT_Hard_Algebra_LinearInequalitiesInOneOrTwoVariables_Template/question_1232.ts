import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1232
 * Skill: Linear Inequalities In One Or Two Variables
 * Difficulty: Hard
 * 
 * Description: Optimization problem involving budget and quantity constraints.
 * Fixes:
 * - Escaped currency symbols (\$) to prevent LaTeX errors.
 * - Formatted budget with commas.
 */
export const generator_1232 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Let s = small, L = large. All three constraints must hold:
    //   s >= 0,  s + L >= minCandles,  smallPrice*s + largePrice*L <= budget
    // When the budget cannot cover minCandles large candles, the most large candles come
    // from buying exactly minCandles in all, which gives
    //   L <= (budget - smallPrice*minCandles) / (largePrice - smallPrice).
    //
    // Before: some draws had a budget large enough that the minimum number of candles did
    // not matter, so the answer was just the budget divided by the large price. Rounded
    // quotients were shown as exact, the wording was hyphenated ("250-candle"), and
    // commas inside math added a space. Draws now always need both conditions.
    let budget = 0, minCandles = 0, smallCents = 0, diffDollars = 0, largeCents = 0;
    do {
      budget = getRandomInt(200, 300) * 10;
      minCandles = getRandomInt(15, 25) * 10;
      smallCents = getRandomInt(45, 65) * 10;   // prices in integer cents, so exact
      diffDollars = getRandomInt(6, 8);
      largeCents = smallCents + diffDollars * 100;
    } while (minCandles * largeCents <= budget * 100);

    // smallCents and minCandles are both multiples of 10, so this is a whole number of dollars.
    const smallTotal = (smallCents * minCandles) / 100;
    const remaining = budget - smallTotal;
    const maxLarge = Math.floor(remaining / diffDollars);
    const smallCount = minCandles - maxLarge;
    const cost = (smallCents * smallCount + largeCents * maxLarge) / 100;

    const small = (smallCents / 100).toFixed(2);
    const large = (largeCents / 100).toFixed(2);
    const text = (n: number) => n.toLocaleString('en-US');
    const math = (n: number) => text(n).replace(/,/g, '{,}');
    const costText = cost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const lastStep = remaining % diffDollars === 0
      ? `Dividing both sides by ${diffDollars} gives $\\ell \\le ${maxLarge}$.`
      : `Dividing both sides by ${diffDollars} gives $\\ell \\le \\frac{${math(remaining)}}{${diffDollars}}$, where $\\frac{${math(remaining)}}{${diffDollars}} ${(remaining * 100) % diffDollars === 0 ? '=' : '\\approx'} ${(remaining / diffDollars).toFixed(2)}$. The number of candles must be a whole number, so $\\ell$ is at most ${maxLarge}.`;

    return {
      questionText: `A small business owner budgets \\$${text(budget)} to purchase candles. The owner must purchase a minimum of ${minCandles} candles to maintain the discounted pricing. If the owner pays \\$${small} per candle to purchase small candles and \\$${large} per candle to purchase large candles, what is the maximum number of large candles the owner can purchase to stay within the budget and maintain the discounted pricing?`,
      figureCode: null,
      options: [], // Fill-in-the-blank
      correctAnswer: maxLarge.toString(),
      explanation: `The correct answer is ${maxLarge}. Let $s$ be the number of small candles and let $\\ell$ be the number of large candles. The minimum purchase gives $s + \\ell \\ge ${minCandles}$, and the budget gives $${small}s + ${large}\\ell \\le ${math(budget)}$. Buying ${minCandles} large candles would cost more than \\$${text(budget)}, so some small candles are needed to reach the minimum. Each small candle uses money that could go toward large candles, so the most large candles are possible when exactly ${minCandles} candles are purchased. In that case, $s = ${minCandles} - \\ell$. Substituting this into the budget inequality gives $${small}(${minCandles} - \\ell) + ${large}\\ell \\le ${math(budget)}$, or $${math(smallTotal)} + ${diffDollars}\\ell \\le ${math(budget)}$. Subtracting ${text(smallTotal)} from both sides gives $${diffDollars}\\ell \\le ${math(remaining)}$. ${lastStep} Purchasing ${maxLarge} large candles and ${smallCount} small candles costs \\$${costText}, which is within the budget, so the maximum number of large candles is ${maxLarge}.`
    };
  }
};
