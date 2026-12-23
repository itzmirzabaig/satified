import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 906
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: 310 (triple-digit), estimated percent: 12% (low double-digit), margin: 3.62% (decimal percentage)]
 * - Difficulty factors: [Manufacturing quality control context, calculating percentage bounds]
 * - Distractor patterns: [A=only margin value, C=exact estimate only, D=only upper bound]
 * - Constraints: [Must calculate percentage ± margin, defect rate context]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual statistics question]
 */

// Review fix: before, the explanation gave no reason for any wrong choice and wrote its
// percents as plain text, the margin of error was an unrelated random 2% to 6%, so it could be
// larger than the estimate and give a negative lower bound (5% minus 5.99%), the stem said
// "a random sample ... were inspected" and "that batch that are defective", and every draw asked
// for the percent that are defective with "more than the upper bound" as the last choice. Now the
// margin of error is the usual 95% margin, 1.96 times the square root of p(1 - p)/n, for the drawn
// sample size and estimate (as the original 3.62% for 12% and 310 is), so it is realistic and
// always smaller than the estimate; it asks about the percent that are defective or not
// defective, the outside choice is above or below the interval, and each wrong choice is a real
// slip with a reason naming its values.

export const generator_906 = {
  metadata: {
    id: "906",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Percents are handled in whole hundredths of a percent so every bound is exact.
    const pct = (h: number) => String(h / 100); // 455 -> "4.55", 450 -> "4.5", 900 -> "9"
    const mp = (h: number) => `$${pct(h)}\\%$`;

    const sampleSize = getRandomInt(200, 400);
    const estimatedPercent = getRandomInt(5, 20); // defect rates are typically low
    const p = estimatedPercent / 100;
    // 95% margin of error in hundredths of a percent; with n >= 200 and p >= 0.05 it is
    // always well below the estimate, so the lower bound stays positive.
    const marginH = Math.round(1.96 * Math.sqrt((p * (1 - p)) / sampleSize) * 10000);
    const estH = estimatedPercent * 100;
    const lowH = estH - marginH;
    const upH = estH + marginH;

    const products = ["socks", "gloves", "hats", "scarves", "belts"];
    const product = getRandomElement(products);
    const periods = [
      { typical: "in a typical week", certain: "during a certain week", that: "that week" },
      { typical: "in a typical month", certain: "during a certain month", that: "that month" },
      { typical: "in a typical production run", certain: "in a certain production run", that: "in that production run" },
      { typical: "in a typical batch", certain: "in a certain batch", that: "in that batch" }
    ];
    const period = getRandomElement(periods);

    const askNot = Math.random() < 0.5; // ask about the percent that are not defective
    const above = Math.random() < 0.5;  // outside choice above or below the interval

    type Opt = { text: string; isCorrect: boolean; reason: string };
    let options: Opt[];
    let steps: string;
    const intervalStep =
      `The estimate plus or minus the margin of error gives an interval of plausible values for the actual percent of all ${product} produced ${period.that} that are defective. ` +
      `Subtracting gives $${pct(estH)}\\% - ${pct(marginH)}\\% = ${pct(lowH)}\\%$, and adding gives $${pct(estH)}\\% + ${pct(marginH)}\\% = ${pct(upH)}\\%$.`;

    if (!askNot) {
      const correctText = `It is plausible that between ${pct(lowH)}% and ${pct(upH)}% of the ${product} are defective.`;
      options = [
        { text: correctText, isCorrect: true, reason: '' },
        {
          text: `${pct(marginH)}% of the ${product} are defective.`,
          isCorrect: false,
          reason: `${mp(marginH)} is the margin of error, which describes how far the estimate may be from the actual percent, not the percent of ${product} that are defective`
        },
        {
          text: `${pct(estH)}% of the ${product} are defective.`,
          isCorrect: false,
          reason: `${mp(estH)} is only the estimate from the sample; because of the margin of error, the actual percent could plausibly be any value from ${mp(lowH)} to ${mp(upH)}, so it cannot be concluded that exactly ${mp(estH)} are defective`
        },
        above
          ? {
            text: `It is plausible that more than ${pct(upH)}% of the ${product} are defective.`,
            isCorrect: false,
            reason: `${mp(upH)} is the upper end of the interval of plausible values, so percents greater than ${mp(upH)} are outside the interval and are not plausible`
          }
          : {
            text: `It is plausible that less than ${pct(lowH)}% of the ${product} are defective.`,
            isCorrect: false,
            reason: `${mp(lowH)} is the lower end of the interval of plausible values, so percents less than ${mp(lowH)} are outside the interval and are not plausible`
          }
      ];
      steps = `${intervalStep} Therefore, it is plausible that between ${mp(lowH)} and ${mp(upH)} of all the ${product} produced ${period.that} are defective.`;
    } else {
      const nLowH = 10000 - upH;   // not defective: 100% minus each bound
      const nUpH = 10000 - lowH;
      const nEstH = 10000 - estH;
      const correctText = `It is plausible that between ${pct(nLowH)}% and ${pct(nUpH)}% of the ${product} are not defective.`;
      options = [
        { text: correctText, isCorrect: true, reason: '' },
        {
          text: `It is plausible that between ${pct(lowH)}% and ${pct(upH)}% of the ${product} are not defective.`,
          isCorrect: false,
          reason: `${mp(lowH)} to ${mp(upH)} is the interval of plausible values for the percent that are defective; these values were not subtracted from $100\\%$ to find the percent that are not defective`
        },
        {
          text: `${pct(nEstH)}% of the ${product} are not defective.`,
          isCorrect: false,
          reason: `${mp(nEstH)} is $100\\% - ${pct(estH)}\\%$, which uses only the estimate; because of the margin of error, the actual percent could plausibly be any value from ${mp(nLowH)} to ${mp(nUpH)}, so it cannot be concluded that exactly ${mp(nEstH)} are not defective`
        },
        above
          ? {
            text: `It is plausible that more than ${pct(nUpH)}% of the ${product} are not defective.`,
            isCorrect: false,
            reason: `${mp(nUpH)} is the upper end of the interval of plausible values, so percents greater than ${mp(nUpH)} are outside the interval and are not plausible`
          }
          : {
            text: `It is plausible that less than ${pct(nLowH)}% of the ${product} are not defective.`,
            isCorrect: false,
            reason: `${mp(nLowH)} is the lower end of the interval of plausible values, so percents less than ${mp(nLowH)} are outside the interval and are not plausible`
          }
      ];
      steps =
        `${intervalStep} So between ${mp(lowH)} and ${mp(upH)} of the ${product} are plausibly defective. ` +
        `The rest are not defective, so subtracting each bound from $100\\%$ gives $100\\% - ${pct(upH)}\\% = ${pct(nLowH)}\\%$ and $100\\% - ${pct(lowH)}\\% = ${pct(nUpH)}\\%$. ` +
        `Therefore, it is plausible that between ${mp(nLowH)} and ${mp(nUpH)} of all the ${product} produced ${period.that} are not defective.`;
    }

    const optionsData = shuffle(options).map((opt, index) => ({ ...opt, letter: String.fromCharCode(65 + index) }));
    const correctOption = optionsData.find(o => o.isCorrect)!;
    const incorrectOptions = optionsData.filter(o => !o.isCorrect);

    return {
      questionText: `A company that produces ${product} wants to estimate the percent of the ${product} produced ${period.typical} that are defective. A random sample of ${sampleSize} ${product} produced ${period.certain} was inspected. Based on the sample, it is estimated that ${estimatedPercent}% of all ${product} produced by the company ${period.that} are defective, with an associated margin of error of ${pct(marginH)}%. Based on the estimate and associated margin of error, which of the following is the most appropriate conclusion about all ${product} produced by the company ${period.that}?`,
      figureCode: null,
      options: optionsData.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. It's given that, based on the sample, an estimated ${mp(estH)} of all ${product} produced ${period.that} are defective, with an associated margin of error of ${mp(marginH)}. ${steps} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
