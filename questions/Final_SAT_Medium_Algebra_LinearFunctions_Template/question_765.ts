import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 765
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [earnings: 215, fraction: 2/5, weeks: 9]
 * - Difficulty factors: [Fraction multiplication, multi-step calculation]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [None - straightforward calculation]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_765 = {
  metadata: {
    id: "765",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values.
    // FIX: before, the fraction could be unreduced (2/4, 3/6, 2/6), which the
    // SAT never prints; now only reduced proper fractions are used, and none
    // above 3/4 so the share of pay saved stays believable.
    const fractions: [number, number][] = [[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6]];
    const [num, denom] = getRandomElement(fractions);
    // Weeks: 6-12.
    const weeks = getRandomInt(6, 12);

    // STEP 2: Choose weekly earnings as a multiple of denom in [180, 250]
    // so the weekly savings (num/denom of earnings) is always a clean integer.
    const minMult = Math.ceil(180 / denom);
    const maxMult = Math.floor(250 / denom);
    const weeklyEarnings = getRandomInt(minMult, maxMult) * denom;

    // STEP 3: Calculate values (all integer by construction).
    const weeklySavings = (num * weeklyEarnings) / denom; // integer
    const totalSavings = weeklySavings * weeks;           // integer

    // FIX: totals of 1,000 or more had no comma; m() is for math, t() for plain text.
    const m = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const t = (n: number) => n.toLocaleString('en-US');
    const frac = `\\frac{${num}}{${denom}}`;
    // Reciprocal for the earnings step; written as a whole number when num is 1 (never 3/1).
    const recip = num === 1 ? `${denom}` : `\\frac{${denom}}{${num}}`;

    // FIX: before, it always asked for the total saved; now it asks for the
    // total saved, the number of weeks, or the weekly earnings.
    const ask = getRandomElement(['total', 'weeks', 'earnings']);

    // STEP 4: Return question data. Currency is always written as \$ so
    // MathJax never pairs a bare $ with the $...$ math delimiters.
    // FIX: the explanation did not start with "The correct answer is N." and
    // its numbers were outside math; now it does and they are typeset.
    if (ask === 'weeks') {
      return {
        questionText: `A worker saves $${frac}$ of the \\$${weeklyEarnings} they earn each week from their job. If the worker continues to save at this rate, how many weeks will it take the worker to save a total of \\$${t(totalSavings)}?`,
        figureCode: null,
        options: [],
        correctAnswer: weeks.toString(),
        explanation: `The correct answer is ${weeks}. Each week the worker saves $${frac}$ of \\$${weeklyEarnings}, which is $${frac} \\times ${weeklyEarnings} = ${weeklySavings}$ dollars. Dividing the total by the amount saved each week gives $${m(totalSavings)} \\div ${weeklySavings} = ${weeks}$. So it takes the worker $${weeks}$ weeks to save \\$${t(totalSavings)}.`
      };
    }

    if (ask === 'earnings') {
      return {
        questionText: `A worker earns the same amount of money each week from their job and saves $${frac}$ of it. After ${weeks} weeks, the worker has saved a total of \\$${t(totalSavings)}. How much money, in dollars, does the worker earn each week?`,
        figureCode: null,
        options: [],
        correctAnswer: weeklyEarnings.toString(),
        explanation: `The correct answer is ${weeklyEarnings}. The worker saves \\$${t(totalSavings)} in $${weeks}$ weeks, so each week the worker saves $${m(totalSavings)} \\div ${weeks} = ${weeklySavings}$ dollars. Let $e$ be the amount, in dollars, the worker earns each week. Then $${frac}e = ${weeklySavings}$. Multiplying both sides by $${recip}$ gives $e = ${weeklySavings} \\times ${recip} = ${weeklyEarnings}$. So the worker earns \\$${weeklyEarnings} each week.`
      };
    }

    return {
      questionText: `A worker saves $${frac}$ of the \\$${weeklyEarnings} they earn each week from their job. If the worker continues to save at this rate, how much money, in dollars, will they save in ${weeks} weeks?`,
      figureCode: null,
      options: [],
      correctAnswer: totalSavings.toString(),
      explanation: `The correct answer is ${t(totalSavings)}. Each week the worker saves $${frac}$ of \\$${weeklyEarnings}, which is $${frac} \\times ${weeklyEarnings} = ${weeklySavings}$ dollars. Over $${weeks}$ weeks, the total saved is $${weeklySavings} \\times ${weeks} = ${m(totalSavings)}$ dollars. So the worker saves \\$${t(totalSavings)} in $${weeks}$ weeks.`
    };
  }
};
