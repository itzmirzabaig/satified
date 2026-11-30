import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1229
 * Skill: Linear Inequalities In One Or Two Variables
 * Difficulty: Hard
 *
 * Description: Least number of additional hours needed to reach a savings goal given a
 *   two-rate weekly wage. Earn firstRate/hr for firstHours, then secondRate/hr for the
 *   rest; save savingsPercent% of total earnings.
 *   Inequality: savingsDecimal*(firstEarnings + secondRate*x) >= targetSavings
 *   -> x >= (targetSavings/savingsDecimal - firstEarnings)/secondRate ; answer = ceil.
 * Fixes (repair pass):
 *   - Distractors "too high" (finalAnswer + 5..10) and "forgot to subtract first earnings"
 *     collided frequently (43/300 draws -> DUP_OPTIONS, smoke draws 2, 17). Rebuilt the
 *     distractor set as distinct integers with a bounded uniqueness retry.
 *   - Replaced the personal name ("Ken", "he/his") with a generic role ("a student",
 *     "they/their") per house style.
 *   - Rewrote the muddled closing line of the explanation into a clean round-up step and
 *     added the reason for each distractor.
 *   - Currency stays escaped as \\$ (no bare $ that MathJax could pair).
 *   - FIXED (stray "/" next to a number): the explanation's percent was written \\% —
 *     a LITERAL backslash + % at runtime — sitting outside any $...$ math segment,
 *     so nothing consumed it and the browser drew "80\%" (backslash after the
 *     number). Now a plain % in prose. House rule from Q454/Q1225: percent signs
 *     live in plain text, never escaped, never inside math delimiters.
 */
export const generator_1229 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the goal was rounded down and the solution showed rounded values as exact,
    // two wrong choices were the answer plus or minus a random number, and the solution
    // was a bold numbered outline. Values are now exact and every wrong choice is a slip.
    let savingsPercent = 90, firstHours = 10, firstRate = 8, secondRate = 10, hours = 22;
    let firstEarnings = 0, totalEarnings = 0, goal = 0;
    let slips: { value: number; reason: string }[] = [];
    do {
      savingsPercent = getRandomElement([60, 70, 75, 80, 90]);
      firstHours = getRandomElement([5, 8, 10, 12, 15]);
      firstRate = getRandomInt(8, 14);
      secondRate = firstRate + getRandomInt(2, 5);
      hours = getRandomInt(12, 30);
      firstEarnings = firstHours * firstRate;
      totalEarnings = firstEarnings + hours * secondRate;
      goal = (totalEarnings * savingsPercent) / 100;

      const candidates = [
        { value: (goal - firstEarnings) / secondRate, reason: `is the number of hours needed to earn a total of \\$${goal}, but the student must save \\$${goal} after keeping only ${savingsPercent}% of the earnings` },
        { value: totalEarnings / secondRate, reason: `comes from dividing \\$${totalEarnings} by \\$${secondRate} without first subtracting the \\$${firstEarnings} already earned` },
        { value: firstHours + hours, reason: `is the total number of hours for the week, including the first ${firstHours} hours` },
        { value: (totalEarnings - firstEarnings) / firstRate, reason: `comes from dividing the remaining \\$${totalEarnings - firstEarnings} by the first rate of \\$${firstRate} per hour instead of \\$${secondRate} per hour` },
        { value: ((goal * savingsPercent) / 100 - firstEarnings) / secondRate, reason: `comes from multiplying \\$${goal} by ${savingsPercent / 100} instead of dividing by it to find the total earnings needed` }
      ].filter(s => Number.isInteger(s.value) && s.value > 0);
      slips = shuffle(candidates).slice(0, 3);
    } while (
      !Number.isInteger(goal) ||
      slips.length < 3 ||
      new Set([hours, ...slips.map(s => s.value)]).size !== 4
    );

    const savingsDecimal = savingsPercent / 100;

    const optionsData = [
      { text: hours.toString(), isCorrect: true, reason: '' },
      ...slips.map(s => ({ text: s.value.toString(), isCorrect: false, reason: `${s.value} ${s.reason}` }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A student is working this summer as part of a crew on a farm. The student earned \\$${firstRate} per hour for the first ${firstHours} hours worked this week. Because of the student's performance, the crew leader raised the student's pay to \\$${secondRate} per hour for the rest of the week. The student saves ${savingsPercent}% of the earnings from each week. What is the least number of hours the student must work the rest of the week to save at least \\$${goal} for the week?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. For the first ${firstHours} hours, the student earned $${firstHours}(${firstRate}) = ${firstEarnings}$ dollars. Let $x$ be the number of hours the student works the rest of the week, so the total earnings for the week, in dollars, are $${firstEarnings} + ${secondRate}x$. The student saves ${savingsPercent}% of this amount and needs to save at least \\$${goal}, so $${savingsDecimal}(${firstEarnings} + ${secondRate}x) \\ge ${goal}$. Dividing both sides by ${savingsDecimal} gives $${firstEarnings} + ${secondRate}x \\ge ${totalEarnings}$. Subtracting ${firstEarnings} from both sides gives $${secondRate}x \\ge ${totalEarnings - firstEarnings}$, and dividing both sides by ${secondRate} gives $x \\ge ${hours}$. The least number of hours is ${hours}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
