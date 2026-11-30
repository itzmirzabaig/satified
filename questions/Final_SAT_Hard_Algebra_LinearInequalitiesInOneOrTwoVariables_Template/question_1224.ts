import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1224
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [budget ~100-139, large price 12-18, small price 10..large-1]
 * - Difficulty factors: [Interpreting a linear term in context, budget constraint]
 * - Distractor patterns: [each large price, each small price, total for smalls]
 * - Constraints: [large-price * y = total cost for y large pizzas]
 * - Question type: [Text -> Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1224 = {
  metadata: {
    id: "1224",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: every draw asked about the same term (the large pizzas), so the correct
    // choice never changed. The draw now picks the pizza size and whether the question
    // asks about the whole term or only its coefficient.
    const budget = getRandomInt(100, 139);
    const largePrice = getRandomInt(12, 18);
    const smallPrice = getRandomInt(10, largePrice - 1); // strictly less than large price

    const size = getRandomElement(['small', 'large']);
    const asksTerm = getRandomElement([true, false]);
    const asked = `$${size === 'small' ? smallPrice : largePrice}${asksTerm ? (size === 'small' ? 'x' : 'y') : ''}$`;

    const sizes = [
      { name: 'small', price: smallPrice, variable: 'x' },
      { name: 'large', price: largePrice, variable: 'y' }
    ];

    const optionsData = sizes.flatMap(s => {
      const eachCorrect = s.name === size && !asksTerm;
      const totalCorrect = s.name === size && asksTerm;
      return [
        {
          text: `The amount, in dollars, the team captain will spend on each ${s.name} cheese pizza`,
          isCorrect: eachCorrect,
          reason: eachCorrect ? '' : `it describes $${s.price}$, the price, in dollars, of each ${s.name} cheese pizza, rather than ${asked}`
        },
        {
          text: `The total amount, in dollars, the team captain will spend on ${s.name} cheese pizzas`,
          isCorrect: totalCorrect,
          reason: totalCorrect ? '' : `it describes $${s.price}${s.variable}$, the price of each ${s.name} cheese pizza multiplied by the number of ${s.name} cheese pizzas, rather than ${asked}`
        }
      ];
    });

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const own = sizes.find(s => s.name === size)!;

    const solution = asksTerm
      ? `The variable $${own.variable}$ is the number of ${size} cheese pizzas, and its coefficient, $${own.price}$, is the price, in dollars, of each ${size} cheese pizza. Multiplying the price of each pizza by the number of pizzas gives the total spent on them, so ${asked} is the total amount, in dollars, the team captain will spend on ${size} cheese pizzas.`
      : `The variable $${own.variable}$ is the number of ${size} cheese pizzas, so the term $${own.price}${own.variable}$ is the total amount, in dollars, spent on ${size} cheese pizzas. That total is the price of each pizza multiplied by the number of pizzas, so ${asked} is the amount, in dollars, the team captain will spend on each ${size} cheese pizza.`;

    return {
      questionText: `A team captain will spend at most \\$${budget} to purchase $x$ small cheese pizzas and $y$ large cheese pizzas for a team dinner. The inequality $${smallPrice}x + ${largePrice}y \\leq ${budget}$ represents this situation. Which of the following is the best interpretation of ${asked} in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
