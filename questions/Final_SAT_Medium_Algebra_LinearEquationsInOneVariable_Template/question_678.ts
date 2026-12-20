import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 678
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [revenue per unit: 14, expenses: 112, profit: 406]
 * - Difficulty factors: [Word problem, profit equation setup]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Profit = Revenue - Expenses, solve for quantity]
 * - Question type: [Fill-in-the-blank]
 *
 * FIXED (missing dollar signs on money values in the stem): the three
 * monetary amounts (revenue per unit, profit, daily expenses) appeared as
 * bare numbers. They are now escaped currency (`\\$` in source), the house
 * convention used throughout the bank. The explanation already had its
 * dollar-sign math and is unchanged. No question logic changed.
 */

export const generator_678 = {
  metadata: {
    id: "678",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },
  
  // Fixed: the expenses could be larger than the revenue, so the stem could say the museum
  // earned a negative amount "in profit". The quantity is now redrawn until the profit is at
  // least $50. "Headphone" and "charger" are replaced by things a museum rents one at a time,
  // and revenue of 1,000 or more has its comma.
  generate: (): QuestionData => {
    let pricePerUnit = 14;
    let expenses = 112;
    let quantity = 37;
    let profit = 406;
    do {
      pricePerUnit = getRandomInt(8, 20);
      expenses = getRandomInt(50, 150) * 2;
      quantity = getRandomInt(15, 50);
      profit = pricePerUnit * quantity - expenses;
    } while (profit < 50 || quantity === pricePerUnit);

    const revenue = profit + expenses;
    const fmtTex = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    const product = getRandomElement([
      { one: 'tablet', many: 'tablets' },
      { one: 'audio guide', many: 'audio guides' },
      { one: 'stroller', many: 'strollers' },
      { one: 'locker', many: 'lockers' }
    ]);

    return {
      questionText: `A museum rents ${product.many} to visitors. The museum earns revenue of \\$${pricePerUnit} for each ${product.one} rented for the day. On Wednesday, the museum earned \\$${profit} in profit from renting ${product.many} after paying daily expenses of \\$${expenses}. How many ${product.many} did the museum rent on Wednesday? (profit = total revenue minus total expenses)`,
      figureCode: null,
      options: [],
      correctAnswer: quantity.toString(),
      explanation: `The correct answer is ${quantity}. Let $x$ represent the number of ${product.many} the museum rented on Wednesday. The total revenue, in dollars, is $${pricePerUnit}x$. Profit is total revenue minus total expenses, so $${pricePerUnit}x - ${expenses} = ${profit}$. Adding ${expenses} to both sides gives $${pricePerUnit}x = ${fmtTex(revenue)}$. Dividing both sides by ${pricePerUnit} gives $x = ${quantity}$.`
    };
  }
};