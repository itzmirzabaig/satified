import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 736
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [c(x) = mx + 500, c(100) = 800, find c(1000)]
 * - Difficulty factors: [Two-step: find m, then evaluate at new point]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [None - straightforward calculation]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_736 = {
  metadata: {
    id: "736",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: the explanation did not start with "The correct answer is N." and was a chain of
  // colons, numbers of 1,000 or more had no commas (such as "1023 shirts"), and every draw
  // asked for the cost of shirts. Now the explanation is full sentences that start with the
  // answer, 1,000+ values show commas (toLocaleString in text, {,} in math), the product
  // varies, and it asks either for a total cost or for the number of items for a given cost.
  generate: (): QuestionData => {
    const fmt = (n: number) => n.toLocaleString('en-US');
    const fm = (n: number) => fmt(n).replace(/,/g, '{,}');

    // STEP 1: Generate random values
    const item = getRandomElement(['shirts', 'mugs', 'posters', 'hats', 'tote bags']);
    const fixedCost = getRandomInt(300, 600);
    const m = getRandomInt(2, 6);
    const amount1 = getRandomInt(50, 150);
    const cost1 = fixedCost + m * amount1;
    const amount2 = getRandomInt(800, 1200);
    const cost2 = m * amount2 + fixedCost;
    const askCount = getRandomElement([true, false]);

    // STEP 2: Shared steps for finding m
    const findM = `Since the total cost to produce ${amount1} ${item} is \\$${fmt(cost1)}, $c(${amount1}) = ${fm(cost1)}$. Substituting $${amount1}$ for $x$ in $c(x) = mx + ${fixedCost}$ gives $${amount1}m + ${fixedCost} = ${fm(cost1)}$. Subtracting $${fixedCost}$ from both sides gives $${amount1}m = ${fm(cost1 - fixedCost)}$, so $m = \\frac{${fm(cost1 - fixedCost)}}{${amount1}} = ${m}$. Therefore, $c(x) = ${m}x + ${fixedCost}$.`;

    const base = `A company's total cost, in dollars, to produce $x$ ${item} is given by the function $c(x) = mx + ${fixedCost}$, where $m$ is a constant. The total cost to produce ${amount1} ${item} is \\$${fmt(cost1)}.`;

    if (askCount) {
      return {
        questionText: `${base} How many ${item} does the company produce when the total cost is \\$${fmt(cost2)}?`,
        figureCode: null,
        options: [],
        correctAnswer: amount2.toString(),
        explanation: `The correct answer is ${fmt(amount2)}. ${findM} Setting $${m}x + ${fixedCost} = ${fm(cost2)}$ and subtracting $${fixedCost}$ from both sides gives $${m}x = ${fm(cost2 - fixedCost)}$. Dividing both sides by $${m}$ gives $x = ${fm(amount2)}$, so the company produces ${fmt(amount2)} ${item}.`
      };
    }

    // STEP 3: Return question data
    return {
      questionText: `${base} What is the total cost, in dollars, to produce ${fmt(amount2)} ${item}?`,
      figureCode: null,
      options: [],
      correctAnswer: cost2.toString(),
      explanation: `The correct answer is ${fmt(cost2)}. ${findM} The total cost to produce ${fmt(amount2)} ${item} is $c(${fm(amount2)}) = ${m}(${fm(amount2)}) + ${fixedCost} = ${fm(m * amount2)} + ${fixedCost} = ${fm(cost2)}$ dollars.`
    };
  }
};
