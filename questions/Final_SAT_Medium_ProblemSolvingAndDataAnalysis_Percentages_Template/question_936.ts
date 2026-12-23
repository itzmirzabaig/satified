import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 936
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [multiplier: 1.13, base: 100, percent greater: 13%]
 * - Difficulty factors: [Given multiplier, find percent increase]
 * - Distractor patterns: [A: 11.3 (confusing with 0.113), C: 130 (using 1.3), D: 213 (random error)]
 * - Constraints: [Percent greater = (multiplier - 1) * 100]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 *
 * FIXED (site Q1407 review): the explanation wrote ${p}\\% in plain prose,
 * so a literal "10\%" showed on the page; the multiplier printed a trailing
 * zero (1.10); one wrong choice (10 times the percent, "misplacing the
 * decimal point") was not a real slip for most values and no reason named
 * its value; and the base was always 100, so the only arithmetic was z
 * itself. Now the base varies (200 to 800), the multiplier prints as 1.1 or
 * 1.13, and the wrong choices are real slips: the decimal form (0.13), z as
 * a percent of the base (113), and the difference z minus the base, each with
 * a reason naming its value.
 */

export const generator_936 = {
  metadata: {
    id: "936",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values. base is a multiple of 100, so
    // z = base * (100 + p) / 100 and the difference are whole numbers.
    let p = 0, base = 0, diff = 0;
    do {
      p = getRandomInt(5, 35);
      base = getRandomElement([200, 300, 400, 500, 600, 800]);
      diff = (base * p) / 100;
    } while (diff === 100 + p); // keep all four choices distinct by value
    const z = base + diff;
    const zm = z.toLocaleString('en-US').replace(/,/g, '{,}'); // z can reach 1,000 or more
    const multiplierStr = String((100 + p) / 100); // 1.13, 1.1 (no trailing zero)
    const decimalStr = String(p / 100);              // 0.13, 0.1

    // STEP 2: Build options (answer is the percent, a plain number).
    const optionsData = [
      { text: String(p), isCorrect: true, reason: '' },
      { text: decimalStr, isCorrect: false, reason: `${decimalStr} is the increase written as a decimal; as a percent it is ${p}` },
      { text: String(100 + p), isCorrect: false, reason: `${100 + p} is $z$ as a percent of ${base} ($z$ is ${100 + p}% of ${base}), not how many percent greater than ${base} it is` },
      { text: String(diff), isCorrect: false, reason: `${diff} is the amount by which $z$ is greater than ${base}, $${zm} - ${base}$, not that amount as a percent of ${base}` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 3: Return question data
    return {
      questionText: `The value of $z$ is ${multiplierStr} times ${base}. The value of $z$ is what percent greater than ${base}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: String(p),
      explanation: `Choice ${correctOption.letter} is correct. Since $z = ${multiplierStr} \\times ${base}$, it follows that $z = ${zm}$. The amount by which $z$ is greater than ${base} is $${zm} - ${base} = ${diff}$, and as a percent of ${base} this is $\\frac{${diff}}{${base}} \\times 100 = ${p}$. So $z$ is ${p}% greater than ${base}. (In general, multiplying by ${multiplierStr} increases a number by ${p}%.) ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
