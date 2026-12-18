import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 656
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [initial: 15-30, rate: 1 oz every 3-6 days, remaining: 5 or more]
 * - Difficulty factors: [Rate problem, working backwards]
 * - Distractor patterns: [forgot rate, used remaining instead of lost, used initial]
 * - Constraints: [(Initial - Remaining) * DaysPerOunce = Time]
 * - Question type: [Multiple Choice Text]
 *
 * REVIEW FIX:
 * - One wrong choice was (ounces lost) x (days per ounce - 1), which no real
 *   mistake gives. It is now (ounces remaining) x (days per ounce).
 * - No wrong choice had a reason; each one now has its own.
 * - Leftover filler code could have used the answer plus 1; collisions are now
 *   removed by drawing again.
 */

export const generator_656 = {
  metadata: {
    id: "656",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // The bowl loses 1 ounce every `rate` days, so losing `lost` ounces takes
    // lost * rate days. Redraw until the four choices are all different.
    let initial = 20, rate = 4, remaining = 9;
    for (let tries = 0; tries < 200; tries++) {
      const ii = getRandomInt(15, 30);
      const rr = getRandomInt(3, 6);
      const mm = getRandomInt(5, ii - 5);
      const values = [(ii - mm) * rr, ii - mm, ii * rr, mm * rr];
      if (new Set(values).size !== 4) continue;
      initial = ii; rate = rr; remaining = mm;
      break;
    }
    const lost = initial - remaining;
    const days = lost * rate;

    const optionsData = [
      { text: `$${days}$`, isCorrect: true, reason: '' },
      { text: `$${lost}$`, isCorrect: false, reason: `$${lost}$ is the number of ounces of water lost, not the number of days it took to lose them` },
      { text: `$${initial * rate}$`, isCorrect: false, reason: `$${initial * rate}$ is the number of days it would take to lose all $${initial}$ ounces` },
      { text: `$${remaining * rate}$`, isCorrect: false, reason: `$${remaining * rate}$ is the number of days it would take to lose $${remaining}$ ounces, but $${remaining}$ is the number of ounces that remain, not the number lost` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Let $d$ be the number of days the bowl has been uncovered. The bowl loses $1$ ounce every $${rate}$ days, so it loses $\\dfrac{d}{${rate}}$ ounces in $d$ days. The amount remaining is $${remaining}$ ounces, so $${initial} - \\dfrac{d}{${rate}} = ${remaining}$. Subtracting $${initial}$ from both sides and then multiplying both sides by $-1$ gives $\\dfrac{d}{${rate}} = ${lost}$. Multiplying both sides by $${rate}$ gives $d = ${days}$, so the bowl has been uncovered for $${days}$ days. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `A bowl contains $${initial}$ ounces of water. When the bowl is uncovered, the amount of water in the bowl decreases by $1$ ounce every $${rate}$ days. If $${remaining}$ ounces of water remain in this bowl, for how many days has it been uncovered?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
