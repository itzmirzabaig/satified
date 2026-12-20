import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 685
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 24.5, 24.75, total: 641]
 * - Difficulty factors: [Interpreting coefficients as unit prices, subtraction]
 * - Distractor patterns: [Not applicable - fill in blank]
 * - Constraints: [Price difference should be small and positive]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 *
 * The linear equation (price1) x + (price2) y = total is given; the coefficients
 * are the unit prices, so the answer is the gap between them, diff, a clean
 * multiple of 0.25. Either material may be the pricier one. Currency is written as \$ throughout; the equation and variables live
 * in proper math spans. Generic role ("a landscaper") replaces the personal name.
 */

export const generator_685 = {
  metadata: {
    id: "685",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed: totals of \$1,000 or more had no comma, a difference of exactly 1 made the
    // explanation say "Both 1 and 1 are accepted ways to enter this answer", the stem
    // asked for a decimal or fraction even when the answer was a whole number, the
    // subtraction was split into separate math pieces ($-$, $=$), and crushed stone was
    // always the pricier item. Now commas are added, the entry note appears only when a
    // fraction form differs, the subtraction is one expression, and either material can
    // cost more.
    const fmt = (v: number): string =>
      v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const mathMoney = (v: number): string => fmt(v).replace(/,/g, '{,}');
    const money = (v: number): string => `\\$${fmt(v)}`;

    // STEP 1: Prices as exact multiples of 0.25 with a small positive gap.
    // diff is the answer; quarters counts the 0.25s.
    const lowPrice = getRandomInt(20, 50) + getRandomInt(0, 3) * 0.25;
    const quarters = getRandomInt(1, 5);           // 1..5
    const diff = quarters * 0.25;                  // 0.25, 0.5, 0.75, 1, 1.25
    const highPrice = lowPrice + diff;
    const stoneCostsMore = Math.random() < 0.5;
    const price1 = stoneCostsMore ? lowPrice : highPrice;  // topsoil, per cubic yard
    const price2 = stoneCostsMore ? highPrice : lowPrice;  // crushed stone, per ton
    const qty1 = getRandomInt(10, 20);
    const qty2 = getRandomInt(10, 20);
    // total is consistent with these unit prices (all values are exact in binary,
    // since they are multiples of 0.25); the answer depends only on the coefficients.
    const total = price1 * qty1 + price2 * qty2;

    const more = stoneCostsMore ? 'a ton of crushed stone' : 'a cubic yard of topsoil';
    const less = stoneCostsMore ? 'a cubic yard of topsoil' : 'a ton of crushed stone';

    // Answer forms: decimal, and a reduced fraction only when diff is not whole.
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const g = gcd(quarters, 4);
    const fracNum = quarters / g;
    const fracDen = 4 / g;
    const decStr = String(diff);                   // "0.25","0.5","0.75","1","1.25"
    const altNote = fracDen === 1 ? '' : ` Both ${decStr} and ${fracNum}/${fracDen} are accepted ways to enter this answer.`;

    const eq = `${mathMoney(price1)}x+${mathMoney(price2)}y=${mathMoney(total)}`;

    return {
      questionText: `For a garden, a landscaper ordered topsoil and crushed stone that cost a total of ${money(total)}. The equation $${eq}$ represents the relationship between the number of cubic yards of topsoil, $x$, and the number of tons of crushed stone, $y$, that the landscaper ordered. How much more, in dollars, did ${more} cost than ${less}?`,
      figureCode: null,
      options: [],
      correctAnswer: decStr,
      explanation: `The correct answer is ${decStr}. The equation $${eq}$ models the total cost, where $x$ is the number of cubic yards of topsoil and $y$ is the number of tons of crushed stone. Because $${mathMoney(price1)}x$ is the total cost of the topsoil, the cost of one cubic yard of topsoil is ${money(price1)}. Likewise, because $${mathMoney(price2)}y$ is the total cost of the crushed stone, the cost of one ton of crushed stone is ${money(price2)}. Since $${mathMoney(highPrice)}-${mathMoney(lowPrice)}=${diff.toFixed(2)}$, ${more} cost ${money(diff)} more than ${less}.${altNote}`
    };
  }
};
