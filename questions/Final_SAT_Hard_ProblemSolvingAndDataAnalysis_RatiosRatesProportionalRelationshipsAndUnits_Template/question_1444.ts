import { getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1444
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [area: 11,863,808 sq yards, answer: 3.83 sq miles]
 * - Difficulty factors: [Large number division, square unit conversion]
 * - Distractor patterns: [1.96: sqrt error, 3444.39: linear conversion, 6740.8: divide by 1760 not 1760²]
 * - Constraints: [Must divide by 3,097,600 (1760²)]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual]
 */

export const generator_1444 = {
  metadata: {
    id: "1444",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // FIX: before, one wrong choice divided by 1,760 × 1.76 (a made up factor, not a
    // real slip), the square root choice was rounded but shown as exact, a filler
    // loop could add answer ± 0.5k values, the reasons named no values, and the math
    // used raw commas (1,760 inside $...$). Now the answer in square miles is the
    // square of a number with one decimal (for example 4.41 = 2.1²), so every choice
    // is exact: the answer (2 decimals), its square root (1 decimal), the area
    // divided by 1,760 and the area divided by 2 × 1,760 (at most 1 decimal).
    const yardsPerMile = 1760;
    const sqYdPerSqMi = yardsPerMile * yardsPerMile; // 3,097,600

    const rootTenths = getRandomElement([11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29]);
    const hundredths = rootTenths * rootTenths;          // answer × 100, e.g. 441
    const areaSqYd = (sqYdPerSqMi / 100) * hundredths;   // 30,976 × hundredths, an integer

    const fmt = (n: number) => n.toLocaleString('en-US');
    // Writes a count of tenths as a decimal with at most 1 decimal place: 77616 -> "7,761.6".
    const fmtTenths = (t: number) => fmt(Math.floor(t / 10)) + (t % 10 ? `.${t % 10}` : '');

    const answerText = (hundredths / 100).toFixed(2);          // e.g. "4.41"
    const rootText = (rootTenths / 10).toFixed(1);             // e.g. "2.1"
    const linearText = fmtTenths(hundredths * 176);            // area ÷ 1,760 = answer × 1,760
    const doubledText = fmtTenths(hundredths * 88);            // area ÷ 3,520 = answer × 880

    const optionsData = [
      { text: answerText, isCorrect: true, reason: '' },
      {
        text: linearText,
        isCorrect: false,
        reason: `${linearText} is ${fmt(areaSqYd)} ÷ ${fmt(yardsPerMile)}, which divides by the linear factor only once instead of by ${fmt(yardsPerMile)}², so it is not in square miles`
      },
      {
        text: doubledText,
        isCorrect: false,
        reason: `${doubledText} is ${fmt(areaSqYd)} ÷ (2 × ${fmt(yardsPerMile)}), which multiplies the conversion factor by 2 instead of squaring it`
      },
      {
        text: rootText,
        isCorrect: false,
        reason: `${rootText} is the square root of ${answerText}, which takes a square root after the conversion even though the area in square miles is already ${answerText}`
      }
    ];

    // The values are always distinct (the answer is at least 1.21, so its square root
    // is smaller than it, and the other two are at least 880 times the answer).
    if (new Set(optionsData.map(o => o.text)).size !== 4) {
      throw new Error('question_1444: duplicate option values');
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Since 1 mile = ${fmt(yardsPerMile)} yards, 1 square mile = ${fmt(yardsPerMile)} yards × ${fmt(yardsPerMile)} yards = ${fmt(sqYdPerSqMi)} square yards. So the area in square miles is ${fmt(areaSqYd)} ÷ ${fmt(sqYdPerSqMi)} = ${answerText}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `A certain park has an area of ${fmt(areaSqYd)} square yards. What is the area, in square miles, of this park? $(1 \\text{ mile} = 1{,}760 \\text{ yards})$`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: answerText,
      explanation: explanation
    };
  }
};
