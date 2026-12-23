import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 946
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [original: $75.74, new: $79.86, increase: $4.12, percent: 5.4%]
 * - Difficulty factors: [Percent increase with decimals, rounding to nearest tenth]
 * - Distractor patterns: [A: dollar amount read as percent, B: divides by new bill, C: rounding error]
 * - Constraints: [(new - old) / old * 100, round to 1 decimal]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 *
 * FIXED (random backslashes — the Q945 combo):
 * - Options: all four texts appended "\\%" — a LITERAL backslash+percent in
 *   plain text, nothing consuming it, so "5.4\%" displayed. All now plain %.
 * - Explanation (Q1400/Q1416 class): the formula ended "\approx 5.4\%" with
 *   \% INSIDE the $...$ segment — which this renderer chokes on. The math
 *   segment now closes before the percent, which sits outside as plain
 *   prose. No question logic changed.
 */

export const generator_946 = {
  metadata: {
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values and derive the answer from the DISPLAYED
    // (2-decimal) dollar amounts so the student's computation matches exactly.
    // Wrap in a bounded retry so the four option values are always distinct.
    // Before: one wrong choice was simply the answer plus 0.5 with the reason
    // "rounds the percent to the wrong tenth" (no rounding slip gives that),
    // and no reason named its value. Now that choice is the real slip of
    // reporting the new bill as a percent of the old one (about 106.1%,
    // forgetting to subtract 100 percent), all rounding is done exactly on
    // integer cents (draws that land on a rounding tie are redrawn), and each
    // reason names its value and slip.
    // Round num/den to the nearest integer exactly; null on an exact tie.
    const roundExact = (num: number, den: number): number | null => {
      const q = Math.floor(num / den);
      const r = num - q * den;
      if (2 * r === den) return null;
      return 2 * r > den ? q + 1 : q;
    };

    let origC = 0, newC = 0, incC = 0;
    let percentT = 0, dollarT = 0, divNewT = 0, ratioT = 0; // all in tenths

    let tries = 0;
    let ok = false;
    while (!ok && tries++ < 200) {
      origC = getRandomInt(5000, 10099);           // original bill in cents
      const pctTenths = getRandomInt(40, 89);      // true increase 4.0% to 8.9%
      newC = Math.round((origC * (1000 + pctTenths)) / 1000);
      incC = newC - origC;

      // Answer computed from the displayed cent amounts, in tenths of a percent.
      const p = roundExact(incC * 1000, origC);
      // Slips, each rounded to the nearest tenth like the answer:
      const d = roundExact(incC, 10);              // dollars of increase read as a percent
      const dn = roundExact(incC * 1000, newC);    // divides by the new bill instead of the original
      const ra = roundExact(newC * 1000, origC);   // new bill as a percent of the original (forgot to subtract 100)
      if (p === null || d === null || dn === null || ra === null) continue;
      percentT = p; dollarT = d; divNewT = dn; ratioT = ra;

      // All four visible numbers must be distinct.
      ok = incC > 0 && new Set([percentT, dollarT, divNewT, ratioT]).size === 4;
    }

    const roundedOriginal = origC / 100;
    const roundedNewBill = newC / 100;
    const actualIncrease = incC / 100;
    const tenths = (t: number) => (t / 10).toFixed(1);

    // STEP 2: Correct answer text (plain percent sign).
    const correctText = `${tenths(percentT)}%`;

    // STEP 3: Assemble options with reasons.
    const optionsData = [
      { text: `${tenths(dollarT)}%`, isCorrect: false, reason: `${tenths(dollarT)}% is the increase of \\$${actualIncrease.toFixed(2)} rounded to the nearest tenth and used as if it were the percent` },
      { text: `${tenths(divNewT)}%`, isCorrect: false, reason: `${tenths(divNewT)}% is $\\frac{${actualIncrease.toFixed(2)}}{${roundedNewBill.toFixed(2)}} \\times 100$, which divides the increase by the new bill instead of the original bill` },
      { text: `${tenths(ratioT)}%`, isCorrect: false, reason: `${tenths(ratioT)}% is $\\frac{${roundedNewBill.toFixed(2)}}{${roundedOriginal.toFixed(2)}} \\times 100$, which is the new bill as a percent of the original bill; 100 percent must be subtracted to get the increase` },
      { text: correctText, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 4: Return question data. Currency escaped as \$ everywhere.
    return {
      questionText: `A customer's monthly water bill was \\$${roundedOriginal.toFixed(2)}. Due to a rate increase, the monthly bill is now \\$${roundedNewBill.toFixed(2)}. To the nearest tenth of a percent, by what percent did the amount of the customer's water bill increase?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. The percent increase equals $\\frac{${roundedNewBill.toFixed(2)} - ${roundedOriginal.toFixed(2)}}{${roundedOriginal.toFixed(2)}} \\times 100 = \\frac{${actualIncrease.toFixed(2)}}{${roundedOriginal.toFixed(2)}} \\times 100 \\approx ${tenths(percentT)}$ percent. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};