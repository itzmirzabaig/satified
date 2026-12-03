import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1231
 * Skill: Linear Inequalities In One Or Two Variables
 * Difficulty: Hard
 * 
 * Description: Optimization problem determining minimum trips for a pass to be cost-effective.
 * Fixes:
 * - Escaped currency symbols (\$) to prevent LaTeX parsing errors.
 * - Maintained fill-in-the-blank structure.
 */
export const generator_1231 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Prices are held in cents so every product is exact.
    const monthlyPass = getRandomInt(80, 110);
    const baseCents = getRandomElement([150, 175, 200, 225]);
    const stepCents = getRandomElement([50, 75, 100]);
    const prices = [baseCents, baseCents + stepCents, baseCents + 2 * stepCents];
    const maxCents = prices[2];
    const money = (cents: number) => (cents / 100).toFixed(2);

    // The pass must cost strictly less than n tickets at the highest price, so n is the
    // least integer greater than monthlyPass / highest price.
    const minTrips = Math.floor((monthlyPass * 100) / maxCents) + 1;

    // Before: the quotient was rounded to two places and shown as exact, and when it was
    // a whole number the solution said to round it up. The solution was a bold numbered
    // outline that also used italics.
    const exact = (monthlyPass * 100) % maxCents === 0;
    const lastStep = exact
      ? `Dividing both sides by ${money(maxCents)} gives $n > ${minTrips - 1}$. With ${minTrips - 1} trips, the tickets would cost exactly \\$${monthlyPass}, the same as the pass, so the pass costs less only when there are at least ${minTrips} trips.`
      : `With ${minTrips - 1} trips, the tickets would cost at most $${minTrips - 1}(${money(maxCents)}) = ${money((minTrips - 1) * maxCents)}$ dollars, which is less than \\$${monthlyPass}. With ${minTrips} trips, the tickets could cost $${minTrips}(${money(maxCents)}) = ${money(minTrips * maxCents)}$ dollars, which is greater than \\$${monthlyPass}. The number of trips must be a whole number, so the least possible value of $n$ is ${minTrips}.`;

    return {
      questionText: `A local transit company sells a monthly pass for \\$${monthlyPass} that allows an unlimited number of trips of any length. Tickets for individual trips cost \\$${money(prices[0])}, \\$${money(prices[1])}, or \\$${money(prices[2])}, depending on the length of the trip. What is the minimum number of trips per month for which a monthly pass could cost less than purchasing individual tickets for trips?`,
      figureCode: null,
      options: [], // Fill-in-the-blank question
      correctAnswer: minTrips.toString(),
      explanation: `The correct answer is ${minTrips}. The cost of individual tickets passes \\$${monthlyPass} in the fewest trips when every trip uses the most expensive ticket, which costs \\$${money(maxCents)}. Let $n$ be the number of trips per month. At this price, the tickets cost $${money(maxCents)}n$ dollars, so the monthly pass costs less when $${monthlyPass} < ${money(maxCents)}n$. ${lastStep}`
    };
  }
};
