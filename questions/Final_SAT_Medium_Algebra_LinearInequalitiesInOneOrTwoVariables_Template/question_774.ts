import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 774
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [venue: 35, per attendee: 10.25, budget: 200]
 * - Difficulty factors: [Same as b78cd5df but with different values, rounding down]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [35 + 10.25x ≤ 200, x ≤ 16.098... → 16]
 * - Question type: [Word Problem→Fill in the Blank]
 * - Figure generation: [None]
 */

export const generator_774 = {
  metadata: {
    id: "774",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1245): the explanation did not start "The correct answer is N.", its numbers sat
    // outside math, and it gave the bound as a truncated decimal ("x <= 10.58" when the bound
    // is 10.588...), which states a false inequality; the stem said "a onetime fee" (onetime
    // means former) and the event was always a party. Now the explanation starts with the
    // answer, keeps values in math, shows the bound as a fraction and checks the two whole
    // numbers around it exactly, and the event varies.
    const venueFee = getRandomInt(25, 45);
    const budget = getRandomInt(180, 250);
    // Cost per attendee in whole cents, never a whole dollar amount, so it always shows cents.
    const costCents = getRandomInt(8, 15) * 100 + getRandomInt(1, 99);

    // Work in whole cents so every comparison is exact.
    const remaining = budget - venueFee;            // always at least 135
    const remainingCents = remaining * 100;
    const maxAttendees = Math.floor(remainingCents / costCents);

    // Money in the stem keeps two decimals; in math, drop trailing zeros (14.50 -> 14.5).
    const money = (cents: number) => (cents / 100).toFixed(2);
    const num = (cents: number) => String(Number((cents / 100).toFixed(2)));
    const perAttendee = money(costCents);
    const c = num(costCents);
    const below = num(costCents * maxAttendees);
    const above = num(costCents * (maxAttendees + 1));

    const events = ['a party', 'a banquet', 'a reunion', 'an awards dinner', 'a workshop'];
    const event = events[getRandomInt(0, events.length - 1)];

    return {
      questionText: `An event planner is organizing ${event}. It costs \\$${venueFee} to rent the venue, plus \\$${perAttendee} for each attendee. The planner has a budget of \\$${budget}. What is the greatest number of attendees possible without exceeding the budget?`,
      figureCode: null,
      options: [],
      correctAnswer: maxAttendees.toString(),
      explanation: `The correct answer is ${maxAttendees}. Let $x$ be the number of attendees. The total cost must satisfy $${venueFee} + ${c}x \\leq ${budget}$. Subtracting $${venueFee}$ from both sides gives $${c}x \\leq ${remaining}$, and dividing both sides by $${c}$ gives $x \\leq \\frac{${remaining}}{${c}}$. Since $${c}(${maxAttendees}) = ${below}$, which is not more than $${remaining}$, and $${c}(${maxAttendees + 1}) = ${above}$, which is more than $${remaining}$, the greatest whole number of attendees is $${maxAttendees}$.`
    };
  }
};
