import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1422
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [140, 10]
 * - Difficulty factors: ["Percent greater than" formulation]
 * - Distractor patterns: [Confusing percentage with absolute difference]
 * - Constraints: [140 = (1 + p/100) * 10, so p = 1300]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None - algebraic percentage problem]
 */

export const generator_1422 = {
  metadata: {
    id: "1422",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // FIXED (Q956): p and the "multiplier read as the percent" choice reach 2,500 but
    // had no commas; the "inverted ratio" choice was round(10000 / multiplier), a
    // rounded number no real slip produces; the equation in the explanation started
    // outside math ("308 $= ...$"); reasons named no values. Now numbers of 1,000 and
    // up have commas, the fourth choice is the real slip of stopping at p/100 = m - 1
    // (forgetting to multiply by 100), the equation is fully in math, and every
    // reason gives its numbers.
    // result = (1 + p/100) * baseValue, with result = baseValue * multiplier,
    // so p = (multiplier - 1) * 100 (an exact integer for every draw).
    const baseValue = getRandomInt(8, 25);
    const multiplier = getRandomInt(11, 25);

    const result = baseValue * multiplier;
    const percentGreater = (multiplier - 1) * 100;   // correct value of p

    // Distractors (each a specific misconception, all exact integers):
    const simpleMultiple = multiplier * 100;          // result as a percent of the base
    const absoluteDiff = result - baseValue;          // difference, not a percent
    const forgotTimes100 = multiplier - 1;            // stopped at p/100 = m - 1
    // Pairwise distinct for base in [8, 25] and multiplier in [11, 25]:
    // 100(m - 1), 100m, b(m - 1) with b <= 25 < 100 and b >= 8 > 1, and m - 1.

    const fmt = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => fmt(n).replace(/,/g, '{,}');

    const optionsData = [
      { text: fmt(simpleMultiple), isCorrect: false, reason: `${fmt(simpleMultiple)} is ${result} as a percent of ${baseValue}, $\\frac{${result}}{${baseValue}} \\times 100 = ${tex(simpleMultiple)}$; the percent greater must leave out the original 100%` },
      { text: fmt(percentGreater), isCorrect: true, reason: "" },
      { text: fmt(absoluteDiff), isCorrect: false, reason: `${fmt(absoluteDiff)} is the difference $${result} - ${baseValue}$, not a percent of ${baseValue}` },
      { text: fmt(forgotTimes100), isCorrect: false, reason: `${forgotTimes100} is the value of $\\frac{p}{100}$, not $p$; it must still be multiplied by 100` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `${result} is $p$% greater than ${baseValue}. What is the value of $p$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: fmt(percentGreater),
      explanation: `Choice ${correctOption.letter} is correct. Saying ${result} is $p$% greater than ${baseValue} means $${result} = \\left(1 + \\frac{p}{100}\\right)(${baseValue})$. Dividing both sides by ${baseValue} gives $\\frac{${result}}{${baseValue}} = 1 + \\frac{p}{100}$, so $1 + \\frac{p}{100} = ${multiplier}$. Then $\\frac{p}{100} = ${multiplier - 1}$, so $p = ${tex(percentGreater)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
