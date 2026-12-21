import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 781
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [venue fee: 35, per attendee: 10.25, budget: 300]
 * - Difficulty factors: [Real-world rounding down, inequality solving]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [35 + 10.25x ≤ 300, x must be integer]
 * - Question type: [Word Problem→Fill in the Blank]
 * - Figure generation: [None]
 */

export const generator_781 = {
  metadata: {
    id: "781",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1252): the explanation did not start "The correct answer is N.", and it gave the
    // bound as a decimal cut to two places ("x \le 29.50" when the bound is 29.502...), which
    // shows a rounded value as exact; the stem said "a one-time fee" (hyphenated compound), the
    // cost could be a whole dollar amount shown as "8.00x", and the event was always a party.
    // Now the explanation starts with the answer, shows the bound as a fraction and checks the
    // two whole numbers around it exactly in cents, the cost always shows cents, and the event
    // varies.
    const venueFee = getRandomInt(20, 50);
    const budget = getRandomInt(200, 400);
    // Cost per attendee in whole cents (8.01 .. 15.99), never a whole dollar amount.
    const costCents = getRandomInt(8, 15) * 100 + getRandomInt(1, 99);

    // Solve venueFee + cost * x <= budget in whole cents so every comparison is exact.
    const remaining = budget - venueFee;            // always at least 150
    const remainingCents = remaining * 100;
    const maxAttendees = Math.floor(remainingCents / costCents);

    // Money in the stem keeps two decimals; in math, drop trailing zeros (14.50 -> 14.5).
    const money = (cents: number) => (cents / 100).toFixed(2);
    const num = (cents: number) => String(Number((cents / 100).toFixed(2)));
    const perAttendee = money(costCents);
    const c = num(costCents);
    const below = num(costCents * maxAttendees);
    const above = num(costCents * (maxAttendees + 1));

    const events = ['a party', 'a graduation party', 'a retirement dinner', 'a fundraiser', 'a club banquet', 'an anniversary celebration'];
    const event = events[getRandomInt(0, events.length - 1)];

    return {
      questionText: `An event planner is organizing ${event}. It costs \\$${venueFee} to rent the venue, plus \\$${perAttendee} for each attendee. The planner has a budget of \\$${budget}. What is the greatest number of attendees possible without exceeding the budget?`,
      figureCode: null,
      options: [], // Fill in the blank
      correctAnswer: maxAttendees.toString(),
      explanation: `The correct answer is ${maxAttendees}. Let $x$ be the number of attendees. The total cost is $${venueFee} + ${c}x$ dollars, and it must not exceed the budget, so $${venueFee} + ${c}x \\leq ${budget}$. Subtracting $${venueFee}$ from both sides gives $${c}x \\leq ${remaining}$, and dividing both sides by $${c}$ gives $x \\leq \\frac{${remaining}}{${c}}$. Since $${c}(${maxAttendees}) = ${below}$, which is not more than $${remaining}$, and $${c}(${maxAttendees + 1}) = ${above}$, which is more than $${remaining}$, the greatest whole number of attendees is $${maxAttendees}$.`
    };
  }
};
