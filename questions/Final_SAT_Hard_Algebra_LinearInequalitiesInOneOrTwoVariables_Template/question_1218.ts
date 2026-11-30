import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1218
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [employees: 81, budget: 14000, tax: 7%]
 * - Difficulty factors: [Working backwards from total including tax, division]
 * - Distractor patterns: [A: wrong calculation with tax ~148, C: no tax ~172.84, D: adds tax instead of removing ~184.94]
 * - Constraints: [total = chairs * price * 1.07]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1218 = {
  metadata: {
    id: "1218",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: a dollar sign inside math turned the rest of the explanation into one
    // italic math line, the wrong choices had no reasons, and the budget had no comma.
    const employees = getRandomInt(70, 99);
    const budget = getRandomInt(120, 160) * 100; // 12000-16000
    const taxRate = getRandomInt(5, 10); // 5-10%

    const budgetText = `\\$${budget.toLocaleString('en-US')}`;
    const budgetMath = budget.toLocaleString('en-US').replace(/,/g, '{,}');
    const rateMath = `0.${taxRate < 10 ? `0${taxRate}` : '1'}`;
    const multiplier = (100 + taxRate) / 100;
    // employees * (100 + taxRate) is an integer number of hundredths, so this is exact.
    const coefficient = (employees * (100 + taxRate)) / 100;

    const money = (num: number) => num.toFixed(2);
    const maxPrice = budget / coefficient;
    const taxOffBudget = (budget * (100 - taxRate)) / 100 / employees;
    const noTax = budget / employees;
    const taxAdded = (budget * (100 + taxRate)) / 100 / employees;

    const optionsData = [
      { text: `\\$${money(taxOffBudget)}`, isCorrect: false, reason: `\\$${money(taxOffBudget)} comes from subtracting $${taxRate}\\%$ of the budget and then dividing by ${employees}, but the sales tax is $${taxRate}\\%$ of the price of the chairs, not of the budget` },
      { text: `\\$${money(maxPrice)}`, isCorrect: true, reason: '' },
      { text: `\\$${money(noTax)}`, isCorrect: false, reason: `\\$${money(noTax)} is the budget divided by ${employees}, which is the maximum price per chair with the sales tax included` },
      { text: `\\$${money(taxAdded)}`, isCorrect: false, reason: `\\$${money(taxAdded)} comes from adding $${taxRate}\\%$ to the budget before dividing by ${employees}, but the budget already includes the sales tax` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A business owner plans to purchase the same model of chair for each of the ${employees} employees at the business. The total budget to spend on these chairs is ${budgetText}, which includes a $${taxRate}\\%$ sales tax. Which of the following is closest to the maximum possible price per chair, before sales tax, the business owner could pay based on this budget?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Let $x$ represent the price per chair, in dollars, before sales tax. The ${employees} chairs cost $${employees}x$ dollars before tax, and the $${taxRate}\\%$ sales tax adds $${rateMath}(${employees}x)$ dollars, so the total cost is $${multiplier}(${employees}x)$, or $${coefficient}x$, dollars. The total cost can be at most ${budgetText}, so $${coefficient}x \\le ${budgetMath}$. Dividing both sides by $${coefficient}$ gives $x \\le \\frac{${budgetMath}}{${coefficient}}$. Since $\\frac{${budgetMath}}{${coefficient}} \\approx ${money(maxPrice)}$, the maximum possible price per chair before sales tax is closest to \\$${money(maxPrice)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
