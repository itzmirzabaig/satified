import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 668
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [initial: 17, rate: 1oz/4hrs, remaining: 6, answer: 44]
 * - Difficulty factors: [Rate problem, units conversion]
 * - Distractor patterns: [A forgets to scale by the rate, B uses remaining instead
 *   of burned, C uses the starting amount instead of the amount burned]
 * - Constraints: [(Initial - Remaining) × hoursPerOunce = Time]
 * - Question type: [Multiple Choice Text]
 */

export const generator_668 = {
  metadata: {
    id: "668",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  // Fixed: the wrong choices were real slips but none of them had a reason in the
  // explanation. Each one now names its value and the slip.
  generate: (): QuestionData => {
    // The candle loses 1 ounce every `rateDen` hours.
    let initial = 20, rateDen = 4, remaining = 5;
    let burned = 0, hours = 0, remainingHours = 0, totalHours = 0;
    do {
      initial = getRandomInt(14, 25);
      rateDen = getRandomInt(3, 6);
      remaining = getRandomInt(3, 15);
      burned = initial - remaining;
      hours = burned * rateDen;               // correct answer
      remainingHours = remaining * rateDen;   // used the wax that is left
      totalHours = initial * rateDen;         // used all of the wax
    } while (burned < 4 || new Set([hours, burned, remainingHours, totalHours]).size !== 4);

    const optionsData = [
      { text: `$${hours}$`, isCorrect: true, reason: '' },
      {
        text: `$${burned}$`,
        isCorrect: false,
        reason: `$${burned}$ is the number of ounces of wax that have burned away, not the number of hours`
      },
      {
        text: `$${remainingHours}$`,
        isCorrect: false,
        reason: `$${remainingHours}$ is the number of hours the $${remaining}$ ounces that remain will take to burn, since $${remaining} \\times ${rateDen} = ${remainingHours}$`
      },
      {
        text: `$${totalHours}$`,
        isCorrect: false,
        reason: `$${totalHours}$ is the number of hours all $${initial}$ ounces would take to burn, since $${initial} \\times ${rateDen} = ${totalHours}$`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `A candle is made of $${initial}$ ounces of wax. When the candle is burning, the amount of wax in the candle decreases by $1$ ounce every $${rateDen}$ hours. If $${remaining}$ ounces of wax remain in this candle, for how many hours has it been burning?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The candle started with $${initial}$ ounces and $${remaining}$ ounces remain, so $${initial} - ${remaining} = ${burned}$ ounces have burned away. The wax decreases by $1$ ounce every $${rateDen}$ hours, so the candle has been burning for $${burned} \\times ${rateDen} = ${hours}$ hours. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
