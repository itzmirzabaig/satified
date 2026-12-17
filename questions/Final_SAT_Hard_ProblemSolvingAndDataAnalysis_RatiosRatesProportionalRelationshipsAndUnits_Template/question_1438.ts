import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1438
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [250 sq ft/hour, conversion 1m = 3.28ft]
 * - Difficulty factors: [Area unit conversion with squared units, time conversion, small result]
 * - Distractor patterns: [0.39: correct, others are various miscalculations]
 * - Constraints: [1 sq m = 10.7584 sq ft, 1 hour = 60 min, result is small ~0.39]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual]
 *
 * REVIEW FIX: before, the wrong choices were the rounded answer times 3.2, 35
 * and 60 (no student slip gives those; "omitting the time conversion" was 60
 * times the ROUNDED answer, so it did not match the real value), and the
 * reasons were generic ("significant calculation errors"). Now each wrong
 * choice is a real slip computed from the rate itself, as in the original
 * SAT item (0.39, 1.27, 13.67, 23.24 for 250):
 *   - divides by 3.28 instead of 3.28^2 (forgot to square the length factor)
 *   - multiplies by 3.28 instead of dividing by 3.28^2
 *   - leaves the rate per hour (forgot to divide by 60)
 * Their ranges (about 0.31 to 0.47, 1.0 to 1.6, 10.9 to 16.4, 18.6 to 27.9)
 * never overlap, so the four choices are always distinct.
 */

export const generator_1438 = {
  metadata: {
    id: "1438",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate rate (250 in original)
    const rate = getRandomInt(200, 300);
    const feetPerMeter = 3.28; // Given conversion
    const sqFtPerSqMeter = 10.7584; // 3.28^2, exact

    // STEP 2: Convert
    const perHour = rate / sqFtPerSqMeter;
    const perMinute = perHour / 60;
    const r2 = (v: number) => v.toFixed(2);
    const correctText = r2(perMinute);

    // STEP 3: Distractors, each a real slip
    const notSquared = r2(rate / feetPerMeter / 60);
    const multiplied = r2((rate * feetPerMeter) / 60);
    const noMinutes = r2(perHour);

    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      { text: notSquared, isCorrect: false, reason: `${notSquared} comes from dividing by $3.28$ instead of by $3.28^2 = 10.7584$; a square meter is $3.28$ feet by $3.28$ feet, so the length factor must be squared` },
      { text: multiplied, isCorrect: false, reason: `${multiplied} comes from multiplying by $3.28$ instead of dividing by $3.28^2$, which converts in the wrong direction and does not square the length factor` },
      { text: noMinutes, isCorrect: false, reason: `${noMinutes} is about the rate in square meters per hour; it leaves out dividing by $60$ minutes per hour` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. Since $1$ meter $=$ $3.28$ feet, $1$ square meter $= 3.28^2 = 10.7584$ square feet. So $${rate}$ square feet per hour is $\\frac{${rate}}{10.7584} \\approx ${noMinutes}$ square meters per hour. There are $60$ minutes in an hour, so the rate is $\\frac{${rate}}{10.7584 \\times 60} \\approx ${correctText}$ square meters per minute. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The area of a rectangular region is increasing at a rate of $${rate}$ square feet per hour. Which of the following is closest to this rate in square meters per minute? (Use $1$ meter $=$ $${feetPerMeter}$ feet.)`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: explanation
    };
  }
};
