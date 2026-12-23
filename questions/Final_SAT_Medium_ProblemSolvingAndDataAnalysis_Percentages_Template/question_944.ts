import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 944
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [increase: 6%, result: 318, original: 300]
 * - Difficulty factors: [Working backwards from increased value to original]
 * - Distractor patterns: [A: 199 (wrong formula), B: 299 (off by 1), D: 337 (increased instead of decreased)]
 * - Constraints: [n = result / (1 + percent/100)]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 */

export const generator_944 = {
  metadata: {
    id: "944",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Answer-first construction so the result is an EXACT integer and
    // n = result / (1 + percent/100) recovers the original exactly.
    //
    // For an integer increase we need original*percent divisible by 100, so we
    // pick a percent and draw the original as a multiple of 100/gcd(percent,100).
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

    // Before: the "take the percent off the result" and "increase the result
    // again" distractors were Math.round'ed (e.g. 189 less 8% = 173.88 shown as
    // 174), so their reasons named a value the slip does not produce, and the
    // reasons never named a value. Now every (percent, original) pair is chosen
    // so result * percent is a multiple of 100, which makes all four choices
    // exact integers, and each reason names its value and slip.
    void gcd;
    const pairs: Array<[number, number]> = [];
    for (const p of [5, 10, 15, 20, 25, 30, 40, 50]) {
      for (let o = 100; o <= 800; o++) {
        if ((o * p) % 100 !== 0) continue; // result must be an integer
        const r = o + (o * p) / 100;
        if ((r * p) % 100 !== 0) continue; // both distractors must be integers
        if (r + (r * p) / 100 >= 1000) continue; // keep every value below 1,000 (no comma formatting needed)
        pairs.push([p, o]);
      }
    }
    const percents = Array.from(new Set(pairs.map(pr => pr[0])));

    let percent = 0, original = 0, result = 0;
    let distractorDown = 0, distractorUp = 0, distractorNaive = 0;
    let tries = 0;
    do {
      percent = getRandomElement(percents);
      original = getRandomElement(pairs.filter(pr => pr[0] === percent))[1];

      result = original + (original * percent) / 100; // exact integer

      // Distractors (each a genuine student error), exact integers:
      // - reverse a % increase by taking a % decrease of the result
      distractorDown = result - (result * percent) / 100;
      // - increase the result again instead of undoing the increase
      distractorUp = result + (result * percent) / 100;
      // - subtract the percentage as a raw amount from the result
      distractorNaive = result - percent;
    } while (
      tries++ < 200 &&
      new Set([original, distractorDown, distractorUp, distractorNaive]).size !== 4
    );

    // Multiplier shown in the explanation, e.g. 1.10 -> "1.1", 1.25 -> "1.25".
    const multiplierStr = (1 + percent / 100).toFixed(2).replace(/\.?0+$/, '');

    const correctText = original.toString();

    const optionsData = [
      { text: distractorDown.toString(), isCorrect: false, reason: `${distractorDown} is ${result} decreased by ${percent}%, which takes ${percent}% of the result rather than of $n$; the result must instead be divided by $${multiplierStr}$` },
      { text: distractorNaive.toString(), isCorrect: false, reason: `${distractorNaive} is ${result} minus ${percent}, which treats the ${percent}% increase as an increase of ${percent}` },
      { text: correctText, isCorrect: true, reason: '' },
      { text: distractorUp.toString(), isCorrect: false, reason: `${distractorUp} is ${result} increased by ${percent}%, which applies the increase a second time instead of undoing it` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 3: Return question data
    return {
      questionText: `A number $n$ is increased by ${percent}%. If the result is ${result}, what is the value of $n$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. Increasing $n$ by ${percent}% gives $n\\left(1 + \\frac{${percent}}{100}\\right) = ${result}$. Solving for $n$: $n = \\frac{${result}}{${multiplierStr}} = ${correctText}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
