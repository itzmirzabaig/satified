import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 607
 *
 * ORIGINAL ANALYSIS:
 * - Type: Exponential growth (Moore's Law)
 * - Number ranges: [startYear: 1980-1990, initialTransistors: 200000-300000]
 * - Difficulty: Medium - requires understanding doubling time
 *
 * Before: the target was rounded (266,000 doubled 3 times is 2,128,000 but the stem said 2.1 million),
 * the explanation gave no reason for any wrong choice, and one choice was the answer
 * plus 5 years with no slip behind it. Now the target is exact in millions with one decimal
 * place, and each wrong year is a real slip: 1 year per doubling, adding instead of doubling, or
 * multiplying 2 years by the growth factor.
 */

export const generator_607 = {
  metadata: {
    id: "607",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const startYear = getRandomInt(1980, 1990);
    const doublings = getRandomInt(2, 4);
    const factor = Math.pow(2, doublings); // 4, 8 or 16
    // initial is a multiple of 100,000 / factor, so the target is a whole number of
    // hundred thousands and "1.1 million" is exact
    const step = 100000 / factor;
    const initial = step * getRandomInt(200000 / step, 300000 / step); // 200,000 to 300,000
    const target = initial * factor;
    const yearsNeeded = 2 * doublings;
    const targetYear = startYear + yearsNeeded;

    const plain = (n: number) => n.toLocaleString('en-US');
    const inMath = (n: number) => plain(n).replace(/,/g, '{,}');
    const millions = String(target / 1000000);

    const questionText = `According to Moore's law, the number of transistors included on microprocessors doubles every 2 years. In ${startYear}, a microprocessor was introduced that had ${plain(initial)} transistors. Based on this information, in which of the following years does Moore's law estimate the number of transistors to reach ${millions} million?`;

    // Years after the start: correct 4, 6, 8; wrong 2, 3, 4 (doublings), 6, 14, 30 (adding)
    // and 8, 16, 32 (2 times the factor). The four never coincide.
    const addYears = 2 * (factor - 1);
    const factorYears = 2 * factor;
    const optionsData = [
      { text: `${targetYear}`, isCorrect: true, reason: '' },
      { text: `${startYear + doublings}`, isCorrect: false, reason: `${startYear + doublings} is ${doublings} years after ${startYear}, which allows 1 year for each of the ${doublings} doublings instead of 2 years` },
      { text: `${startYear + addYears}`, isCorrect: false, reason: `${startYear + addYears} is ${addYears} years after ${startYear}, which comes from adding ${plain(initial)} transistors every 2 years instead of doubling the number` },
      { text: `${startYear + factorYears}`, isCorrect: false, reason: `${startYear + factorYears} is ${factorYears} years after ${startYear}, which comes from multiplying 2 years by ${factor}, the number of times as many transistors, instead of by ${doublings}, the number of doublings` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since ${millions} million is ${plain(target)}, the number of transistors is multiplied by $\\frac{${inMath(target)}}{${inMath(initial)}} = ${factor}$. Since $${factor} = 2^{${doublings}}$, the number doubles ${doublings} times. Each doubling takes 2 years, so this takes $${doublings}(2) = ${yearsNeeded}$ years, and $${startYear} + ${yearsNeeded} = ${targetYear}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
