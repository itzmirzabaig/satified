import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1207
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [fixed cost: 220 (triple-digit), hourly rate derived: 60 (double-digit), hours: 5 (single-digit)]
 * - Difficulty factors: [Multi-step word problem, requires setting up linear equation from context, solving for unknown rate]
 * - Constraints: [x >= 2, positive constants, derived rate must be positive integer]
 * - Question type: [Word problem → Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1207 = {
  metadata: {
    id: "1207",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the average rate in two wrong choices was rounded but described as the
    // total cost divided by the total hours, and the reasons named no values. Draws are
    // now kept only when that division is exact.
    let baseCost = 0, firstPeriodHours = 0, additionalHours = 0, totalHours = 0;
    let hourlyRate = 0, totalCost = 0, avgRate = 0, intercept = 0;
    do {
      baseCost = getRandomInt(20, 35) * 10;
      firstPeriodHours = getRandomInt(2, 4);
      additionalHours = getRandomInt(2, 4);
      totalHours = firstPeriodHours + additionalHours;
      hourlyRate = getRandomInt(40, 80);
      totalCost = baseCost + hourlyRate * additionalHours;
      avgRate = totalCost / totalHours;
      intercept = baseCost - hourlyRate * firstPeriodHours;
    } while (!Number.isInteger(avgRate) || avgRate === hourlyRate || intercept === 0);

    const signed = (n: number) => (n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`);
    const coveredCost = hourlyRate * firstPeriodHours;

    const optionsData = [
      { text: `$f(x) = ${hourlyRate}x ${signed(intercept)}$`, isCorrect: true, reason: '' },
      { text: `$f(x) = ${hourlyRate}x + ${baseCost}$`, isCorrect: false, reason: `it charges the \\$${hourlyRate} hourly fee for all $x$ hours, including the first ${firstPeriodHours} hours that the \\$${baseCost} already covers` },
      { text: `$f(x) = ${avgRate}x$`, isCorrect: false, reason: `it uses the average cost per hour, $\\frac{${totalCost}}{${totalHours}} = ${avgRate}$, for every hour and leaves out the \\$${baseCost} charge for the first ${firstPeriodHours} hours` },
      { text: `$f(x) = ${avgRate}x + ${baseCost}$`, isCorrect: false, reason: `it uses the average cost per hour, $\\frac{${totalCost}}{${totalHours}} = ${avgRate}$, as the hourly fee and then adds the \\$${baseCost} a second time` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `A window repair specialist charges \\$${baseCost} for the first ${firstPeriodHours} hours of repair plus a fixed hourly fee for each additional hour. The total cost for ${totalHours} hours of repair is \\$${totalCost}. Which function $f$ gives the total cost, in dollars, for $x$ hours of repair, where $x \\ge ${firstPeriodHours}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Let $h$ be the fee, in dollars, for each hour beyond the first ${firstPeriodHours} hours. The first ${firstPeriodHours} hours cost \\$${baseCost}, and the remaining $x - ${firstPeriodHours}$ hours cost $h$ dollars each, so $f(x) = ${baseCost} + h(x - ${firstPeriodHours})$. The total for ${totalHours} hours is \\$${totalCost}, so $${baseCost} + h(${totalHours} - ${firstPeriodHours}) = ${totalCost}$. Subtracting ${baseCost} from both sides gives $${additionalHours}h = ${totalCost - baseCost}$, so $h = ${hourlyRate}$. Substituting ${hourlyRate} for $h$ gives $f(x) = ${baseCost} + ${hourlyRate}(x - ${firstPeriodHours}) = ${baseCost} + ${hourlyRate}x - ${coveredCost}$, or $f(x) = ${hourlyRate}x ${signed(intercept)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
