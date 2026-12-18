import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 665
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [base cost, hourly rate, hours threshold, total]
 * - Difficulty factors: [Piecewise cost modeling, correct equation setup]
 * - Distractor patterns: [A multiplies base by (t-thr), B uses thr*t, D uses thr*t in wrong place]
 * - Constraints: [Total = Base + Rate*(t - thr) for t > thr]
 * - Question type: [Multiple Choice Text]
 */

export const generator_665 = {
  metadata: {
    id: "665",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  // Fixed: the wrong choices had no reasons, two of them multiplied by a made up "2t"
  // that matches no student slip, totals of 1,000 or more had no comma, and one
  // context read "a construction equipment". Each wrong choice is now a real slip.
  generate: (): QuestionData => {
    const item = getRandomElement(['fishing boat', 'party venue', 'banquet hall', 'recording studio', 'moving truck', 'backhoe']);
    const baseCost = 5 * getRandomInt(50, 240);
    const hourlyRate = 5 * getRandomInt(6, 17);
    const threshold = getRandomInt(2, 5);
    const extraHours = getRandomInt(2, 6);
    const totalCost = baseCost + hourlyRate * extraHours;

    const fmt = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => fmt(n).replace(/,/g, '{,}');
    const base = tex(baseCost);
    const total = tex(totalCost);

    const optionsData = [
      {
        text: `$${base} + ${hourlyRate}(t - ${threshold}) = ${total}$`,
        isCorrect: true,
        reason: ''
      },
      {
        text: `$${base} + ${hourlyRate}t = ${total}$`,
        isCorrect: false,
        reason: `this equation charges \\$${hourlyRate} for all $t$ hours, but the first ${threshold} hours are already covered by the \\$${fmt(baseCost)}`
      },
      {
        text: `$${base} + ${hourlyRate}(t + ${threshold}) = ${total}$`,
        isCorrect: false,
        reason: `this equation adds the first ${threshold} hours to $t$ instead of subtracting them, so it charges \\$${hourlyRate} for ${2 * threshold} hours too many`
      },
      {
        text: `$${base}(t - ${threshold}) + ${hourlyRate}t = ${total}$`,
        isCorrect: false,
        reason: `this equation charges the \\$${fmt(baseCost)} again for each additional hour, but that amount is paid only once`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The cost to rent a ${item} from a certain company is \\$${fmt(baseCost)} for the first ${threshold} hours and an additional \\$${hourlyRate} per hour for each hour after the first ${threshold} hours. If the total cost to rent the ${item} for $t$ hours, where $t > ${threshold}$, is \\$${fmt(totalCost)}, which equation represents this situation?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The first ${threshold} hours cost \\$${fmt(baseCost)} in all. If $t$ is the total number of hours, then $t - ${threshold}$ is the number of hours after the first ${threshold} hours. Each of those hours costs \\$${hourlyRate}, so they add $${hourlyRate}(t - ${threshold})$ dollars to the cost. The total cost is \\$${fmt(totalCost)}, so the equation is $${base} + ${hourlyRate}(t - ${threshold}) = ${total}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
