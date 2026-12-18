import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 669
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient: 2.00, fixed cost: 4500, profit: 15000 (mixed ranges)]
 * - Difficulty factors: [Contextual interpretation, algebraic modeling]
 * - Distractor patterns: [B confuses per-unit vs total revenue, C confuses cost/revenue, D confuses fixed cost with revenue]
 * - Constraints: [Profit equation structure: Profit = Revenue - Cost]
 * - Question type: [Contextual interpretation - Multiple Choice Text]
 * - Figure generation: [None - conceptual question]
 */

export const generator_669 = {
  metadata: {
    id: "669",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },
  
  // Fixed: the reasons read "because it This would be just the price" and "conceptual
  // confusion", the number of items sold was often not a whole number, and every draw
  // asked about the same term. Now the term asked about changes, x is always whole, and
  // each wrong choice says which part of the equation it describes.
  // Fixed: the reasons read "because it This would be just the price" and "conceptual
  // confusion", the number of items sold was often not a whole number, and every draw
  // asked about the same term. Now the term asked about changes, x is always whole, and
  // each wrong choice says which part of the equation it describes.
  generate: (): QuestionData => {
    const product = getRandomElement(['tape dispensers', 'pencil sharpeners', 'notebook holders', 'desk organizers', 'file folders', 'staplers', 'picture frames', 'coffee mugs']);
    const single = product.slice(0, -1);

    let cents = 160, units = 10000, fixedCost = 6000, revenue = 16000, profit = 10000;
    do {
      cents = 5 * getRandomInt(30, 75);        // price from 1.50 to 3.75 dollars
      units = 100 * getRandomInt(30, 95);      // whole number of items
      fixedCost = 100 * getRandomInt(20, 80);
      revenue = (cents * units) / 100;         // whole number of dollars
      profit = revenue - fixedCost;
    } while (cents % 100 === 0 || profit < 2000 || profit === fixedCost);

    const tex = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const price = (cents / 100).toFixed(2);
    const equation = `${tex(profit)} = ${price}x - ${tex(fixedCost)}`;

    // Each statement, the part of the equation it describes, and the reason used when wrong.
    const revenueText = `The monthly sales revenue, in dollars, from selling ${product}`;
    const eachText = `The sales revenue, in dollars, from each ${single} sold`;
    const fixedText = 'The fixed monthly costs, in dollars';
    const profitText = 'The monthly profit, in dollars';
    const makeText = `The cost, in dollars, of creating each ${single}`;
    const reasons: Record<string, string> = {
      [revenueText]: `the monthly sales revenue from selling $x$ ${product} is $${price}x$`,
      [eachText]: `the sales revenue from each ${single} is $${price}$, the number that is multiplied by $x$`,
      [fixedText]: `the fixed monthly costs are $${tex(fixedCost)}$, the number that is subtracted`,
      [profitText]: `the monthly profit is $${tex(profit)}$, the result of the subtraction`,
      [makeText]: `the equation does not show the cost of creating each ${single}, and the only cost in it is the fixed monthly cost of $${tex(fixedCost)}$ dollars`
    };

    const target = getRandomElement([
      {
        term: `${price}x`,
        text: revenueText,
        wrong: [eachText, fixedText, makeText],
        step: `The amount before the subtraction is the monthly sales revenue, so $${price}x$ is the monthly sales revenue, in dollars, from selling $x$ ${product}`
      },
      {
        term: price,
        text: eachText,
        wrong: [revenueText, makeText, getRandomElement([fixedText, profitText])],
        step: `The amount before the subtraction is the monthly sales revenue, so $${price}x$ is the sales revenue, in dollars, from $x$ ${product}. Since $x$ is the number of ${product} sold, $${price}$ is the sales revenue, in dollars, from each ${single} sold`
      },
      {
        term: tex(fixedCost),
        text: fixedText,
        wrong: [revenueText, profitText, makeText],
        step: `The number that is subtracted is the fixed monthly costs, so $${tex(fixedCost)}$ represents the fixed monthly costs, in dollars`
      }
    ]);

    const optionsData = [
      { text: target.text, isCorrect: true, reason: '' },
      ...target.wrong.map(text => ({ text, isCorrect: false, reason: reasons[text] }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `A company that creates and sells ${product} calculates its monthly profit, in dollars, by subtracting its fixed monthly costs, in dollars, from its monthly sales revenue, in dollars. The equation $${equation}$ represents this situation for a month where $x$ ${product} are created and sold. Which statement is the best interpretation of $${target.term}$ in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The monthly profit is the monthly sales revenue minus the fixed monthly costs, and the equation $${equation}$ has the same form. ${target.step}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
