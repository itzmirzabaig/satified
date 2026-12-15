import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1421
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: increase 120–199%, decrease 10–30%
 * - Difficulty factors: [Compound percentage changes with increase then decrease]
 * - Distractor patterns: [Adding percentages, subtracting percentages, reversing the order]
 * - Constraints: value increases BY increasePct% (multiplier 1+I/100) then decreases BY decreasePct%.
 *   Net increase = ((1+I/100)(1-D/100) - 1) * 100. Because I and D are integers, this value
 *   equals (I-D) - D*I/100, which has at most two decimal places exactly (no rounding artifact).
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None - compound percentage problem]
 *
 * FIXED (stray backslash next to every option's percent — Q1229/Q1239/Q1410
 * class): all four option texts appended "\\%" — a LITERAL backslash+percent
 * at runtime, in plain text with no math wrapper, so the browser rendered
 * "43.70\%". House rule (Q454/Q1225/Q1229/Q1239/Q1400/Q1410): percent signs
 * are plain text — never escaped, never inside math delimiters. Options are
 * now `value + "%"`; correctAnswer shares the same string. The stem's
 * percents were already plain and the explanation's `\\%` usages sit inside
 * balanced $...$ segments — both audited and unchanged. No question logic
 * changed.
 */

export const generator_1421 = {
  metadata: {
    id: "1421",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // FIXED (Q955): the explanation printed "2.45 \times 0.89 = 2.1805" as plain text,
    // so a raw \times showed; the "reversed order" choice claimed that doing the
    // changes in the other order changes the result (multiplication is commutative,
    // so it does not); "adding the percentages" was not a believable slip for an
    // increase followed by a decrease; reasons named no values. Now the product is in
    // math, and the wrong choices are real slips with their numbers:
    //   I - D                    subtracting the percents instead of compounding
    //   I(1 - D/100)             taking D% off the I% increase itself
    //   100(1 + I/100)(1 - D/100) the final value as a percent of the original,
    //                            without subtracting the original 100%
    // With I in [120, 199] and D in [10, 30] these differ from the answer by
    // D*I/100, D and 100, so all four are always distinct.
    const increasePct = getRandomInt(120, 199);
    const decreasePct = getRandomInt(10, 30);

    // Exact values from integers (at most 2 decimals for percents, 4 for multipliers).
    const fmtNum = (n: number) => Number(n.toFixed(4)).toString();
    const multiplier1 = (100 + increasePct) / 100;
    const multiplier2 = (100 - decreasePct) / 100;
    const finalMultiplierTenThousandths = (100 + increasePct) * (100 - decreasePct);
    const finalMultiplier = finalMultiplierTenThousandths / 10000;
    const netIncreasePct = (finalMultiplierTenThousandths - 10000) / 100;   // exact, <= 2 decimals
    const subtractPcts = increasePct - decreasePct;
    const shrinkIncrease = (increasePct * (100 - decreasePct)) / 100;       // I(1 - D/100)
    const finalAsPct = finalMultiplierTenThousandths / 100;                  // forgot to subtract 100%

    // Same number format as the explanation (92.5%, not 92.50%), as the SAT prints it.
    const pct = (n: number) => fmtNum(n) + "%";
    const correctText = pct(netIncreasePct);

    const optionsData = [
      { text: correctText, isCorrect: true, reason: "" },
      { text: pct(subtractPcts), isCorrect: false, reason: `${pct(subtractPcts)} comes from subtracting the percents, $${increasePct} - ${decreasePct}$, but the ${decreasePct}% decrease applies to the larger value at the end of 2012, so the changes must be multiplied, not subtracted` },
      { text: pct(shrinkIncrease), isCorrect: false, reason: `${pct(shrinkIncrease)} comes from taking ${decreasePct}% off the ${increasePct}% increase, $${increasePct}(${fmtNum(multiplier2)}) = ${fmtNum(shrinkIncrease)}$, instead of taking ${decreasePct}% off the whole value at the end of 2012` },
      { text: pct(finalAsPct), isCorrect: false, reason: `${pct(finalAsPct)} is the value at the end of 2013 as a percent of the value at the end of 2011; the original 100% must be subtracted to get the increase` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The value of a collectible comic book increased by ${increasePct}% from the end of 2011 to the end of 2012 and then decreased by ${decreasePct}% from the end of 2012 to the end of 2013. What was the net percentage increase in the value of the collectible comic book from the end of 2011 to the end of 2013?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. An increase of ${increasePct}% multiplies the value by $1 + \\frac{${increasePct}}{100} = ${fmtNum(multiplier1)}$, and a decrease of ${decreasePct}% multiplies it by $1 - \\frac{${decreasePct}}{100} = ${fmtNum(multiplier2)}$. So the value at the end of 2013 is $${fmtNum(multiplier1)} \\times ${fmtNum(multiplier2)} = ${fmtNum(finalMultiplier)}$ times the value at the end of 2011. The net percentage increase is $(${fmtNum(finalMultiplier)} - 1) \\times 100\\% = ${fmtNum(netIncreasePct)}\\%$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
