import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1400
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [11.70, 80%, 30%]
 * - Difficulty factors: [Chained percentage reversals, multi-step]
 * - Distractor patterns: [Wrong base for each percentage]
 * - Constraints: [Sale = 0.2 * 11.70, sale = 1.3 * cost, so cost = sale/1.3]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None - word problem]
 *
 * FIXED (the "4-digit percentage" — two percentages jammed together):
 * - Both percentage values were wrapped in math delimiters around an escaped
 *   percent (`$80\%$` at runtime — the Q454/Q1225 bug class). The renderer
 *   chokes on `\%` inside math; the broken segment's dollars then re-pair,
 *   swallowing the words between the two percentages and jamming their digits
 *   together (discount 80 + markup 35 -> "8035"). Both values are always
 *   two-digit, which is why the jam always read as one suspicious 4-digit
 *   "percentage". It is not a real value in the question.
 * - House rule (Q454/Q1225/Q1229/Q1239): percent signs are plain text —
 *   never escaped, never inside $...$. Applied to both stem percents and both
 *   explanation percents. Currency stays escaped as \$, and the genuine math
 *   segments (\times, \frac, \text inside $...$) are unchanged. Generation
 *   logic untouched.
 */

export const generator_1400 = {
  metadata: {
    id: "1400",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Fixed: the regular price was drawn from 0.80 to 2.00 dollars (a shirt for \$0.90) though
    // the comment meant 8 to 20 dollars; the sale price and the cost were rounded to the cent
    // but shown as exact ("0.90 × 0.32 = 0.29", "0.29 / 1.39 = 0.21"); the explanation did not
    // start with the answer. Now the cost, sale price and regular price are whole numbers of
    // cents by construction (worked in integer cents), the regular price is 8 to 30 dollars,
    // and the explanation starts with the answer and shows each exact step.
    let costC = 180, saleC = 234, regC = 1170, d = 80, m = 30;
    for (let tries = 0; tries < 20000; tries++) {
      const dd = getRandomInt(50, 85);
      const mm = getRandomInt(15, 50);
      const c = getRandomInt(100, 1200);
      if ((c * (100 + mm)) % 100 !== 0) continue;
      const s = (c * (100 + mm)) / 100;
      if ((s * 100) % (100 - dd) !== 0) continue;
      const r = (s * 100) / (100 - dd);
      if (r < 800 || r > 3000) continue;
      costC = c; saleC = s; regC = r; d = dd; m = mm;
      break;
    }
    const money = (cents: number) => (cents / 100).toFixed(2);
    const keep = ((100 - d) / 100).toFixed(2);
    const grow = ((100 + m) / 100).toFixed(2);

    return {
      questionText: `The regular price of a shirt at a store is \\$${money(regC)}. The sale price of the shirt is ${d}% less than the regular price, and the sale price is ${m}% greater than the store's cost for the shirt. What was the store's cost, in dollars, for the shirt? (Disregard the \\$ sign when entering your answer. For example, if your answer is \\$4.97, enter 4.97.)`,
      figureCode: null,
      options: [],
      correctAnswer: money(costC),
      explanation: `The correct answer is ${money(costC)}. Since the sale price is ${d}% less than the regular price, the sale price is ${100 - d}% of the regular price: $${money(regC)} \\times ${keep} = ${money(saleC)}$, so the sale price is \\$${money(saleC)}. Since the sale price is ${m}% greater than the store's cost, the sale price is ${100 + m}% of the cost. If $c$ is the store's cost, in dollars, then $${grow}c = ${money(saleC)}$, so $c = \\frac{${money(saleC)}}{${grow}} = ${money(costC)}$. The store's cost for the shirt was \\$${money(costC)}.`
    };
  }
};
