import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 705
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [smaller price 3.00-6.00, larger price = smaller + 1..3, integer counts]
 * - Difficulty factors: [Interpreting a coefficient as a unit price]
 * - Distractor patterns: [Not applicable - fill in the blank]
 * - Constraints: [Direct interpretation; clean 2-decimal money values]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 *
 * MATH: total = priceSmall*nSmall + priceLarge*nLarge. Both prices carry exactly
 * two decimals and the counts are integers, so total has at most two decimals
 * (no float artifact). The coefficient of x (or y) IS the smaller (or larger)
 * container price, so the fill-in answer is that coefficient. All currency is written as \$ (escaped) and
 * the equation lives inside $...$ math.
 */

export const generator_705 = {
  metadata: {
    id: "705",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate clean money parameters in whole cents, so the total is
    // exact (no float artifacts).
    const smallCents = getRandomInt(300, 600);
    const largeCents = smallCents + 100 * getRandomInt(1, 3);
    const nSmall = getRandomInt(50, 100);
    const nLarge = getRandomInt(50, 100);
    const totalCents = smallCents * nSmall + largeCents * nLarge;

    // Fixed: totals of 1,000+ had no comma. Plain text uses toLocaleString,
    // math uses {,}.
    const money = (c: number) => (c / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const moneyM = (c: number) => money(c).replace(/,/g, '{,}');
    const priceSmall = money(smallCents);
    const priceLarge = money(largeCents);

    // Fixed: it always asked for the smaller container's price; now it asks
    // for either size.
    const askSmall = getRandomInt(0, 1) === 0;
    const askSize = askSmall ? 'smaller' : 'larger';
    const askVar = askSmall ? 'x' : 'y';
    const answer = askSmall ? priceSmall : priceLarge;

    const equation = `${priceSmall}x + ${priceLarge}y = ${moneyM(totalCents)}`;

    // Fixed: math used \( \) (the site renders $...$) and the stem said
    // "different-sized" (hyphenated compound); now math uses $...$ and the
    // stem says "two sizes of containers".
    return {
      questionText: `A store sells blueberries in two sizes of containers. The store's sales of these blueberries totaled \\$${money(totalCents)} last month. The equation $${equation}$ represents this situation, where $x$ is the number of smaller containers sold and $y$ is the number of larger containers sold. According to the equation, what is the price, in dollars, of each ${askSize} container?`,
      figureCode: null,
      options: [],
      correctAnswer: answer,
      explanation: `The correct answer is ${answer}. In the equation $${equation}$, $x$ is the number of smaller containers sold, $y$ is the number of larger containers sold, and $${moneyM(totalCents)}$ is the store's total sales in dollars. The term $${answer}${askVar}$ represents the sales from the ${askSize} containers, so the coefficient of $${askVar}$ is the price of one ${askSize} container. Therefore, each ${askSize} container costs \\$${answer}.`
    };
  }
};
