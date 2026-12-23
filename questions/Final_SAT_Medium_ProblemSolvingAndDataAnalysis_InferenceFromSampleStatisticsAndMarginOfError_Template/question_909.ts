import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 909
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [percentage estimate: 32% (double-digit percentage), margin of error: 3.41% (decimal percentage)]
 * - Difficulty factors: [Calculating confidence interval bounds, percentage arithmetic]
 * - Distractor patterns: [A=only upper bound, C=claim no conclusion possible (wrong), D=claim no conclusion possible (wrong reasoning)]
 * - Constraints: [Must calculate percentage ± margin correctly, maintain proper decimal precision]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual statistics question]
 */

// Review fix: before, two choices were built by cutting the last two words off
// the activity ("not just those who for banking"), so they were broken
// English; percentages and the minus signs in the explanation were plain text;
// the wrong choices had no reasons in the explanation; some contexts were
// implausible (nearly every e-reader owner reads books digitally); and it
// always asked about the people who do the activity. Now every value is
// typeset, each wrong choice is a real slip with a reason naming its value,
// the contexts are plausible for a 20% to 50% estimate, and half the draws ask
// about the people who do NOT do the activity (subtract the bounds from 100%).
// Percentages are kept in hundredths as integers so the arithmetic is exact.

// Hundredths of a percent -> plain decimal text (3410 -> "34.1", 2800 -> "28").
const pct = (h: number): string => {
  const whole = Math.floor(h / 100);
  const frac = h % 100;
  if (frac === 0) return `${whole}`;
  return frac % 10 === 0 ? `${whole}.${frac / 10}` : `${whole}.${String(frac).padStart(2, '0')}`;
};
// Typeset percentage, e.g. $28.59\%$.
const P = (h: number): string => `$${pct(h)}\\%$`;

export const generator_909 = {
  metadata: {
    id: "909",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Estimated percentage: 20% to 50%, in hundredths.
    const est = getRandomInt(20, 50) * 100;
    // Margin of error: 2.01% to 5.99%, in hundredths (never a whole number,
    // like the original 3.41%).
    let moe = getRandomInt(201, 599);
    if (moe % 100 === 0) moe += 11;
    const lower = est - moe;
    const upper = est + moe;

    // group: the population (plural noun phrase); action: a bare verb phrase,
    // so "do not " + action reads correctly.
    const contexts = [
      { group: "television owners", action: "watch nature shows at least once a week" },
      { group: "smartphone owners", action: "use their phones to pay in stores" },
      { group: "bicycle owners", action: "ride their bicycles at least once a week" },
      { group: "dog owners", action: "take their dogs to a dog park at least once a month" },
      { group: "music streaming subscribers", action: "listen to podcasts every week" },
      { group: "library card holders", action: "borrow digital books from the library" }
    ];
    const { group, action } = getRandomElement(contexts);

    // Ask about those who do the activity, or those who do not.
    // At an estimate of exactly 50% the "do not" interval equals the "do"
    // interval, so two choices would match; ask only about "do" then.
    const askNot = est !== 5000 && Math.random() < 0.5;
    const verb = askNot ? `do not ${action}` : action;
    // Interval and point estimate for the group actually asked about.
    const aLow = askNot ? 10000 - upper : lower;
    const aHigh = askNot ? 10000 - lower : upper;
    const aEst = askNot ? 10000 - est : est;

    // STEP 2: Create options with tracking
    const correctText = `Between ${P(aLow)} and ${P(aHigh)} of all ${group} ${verb}.`;

    type Opt = { text: string; isCorrect: boolean; reason: string };
    const pool: Opt[] = [
      {
        text: `More than ${P(aHigh)} of all ${group} ${verb}.`,
        isCorrect: false,
        reason: `it treats ${P(aHigh)}, the largest plausible value, as the smallest one; percentages greater than ${P(aHigh)} are outside the interval of plausible values`
      },
      {
        text: `Less than ${P(aLow)} of all ${group} ${verb}.`,
        isCorrect: false,
        reason: `it treats ${P(aLow)}, the smallest plausible value, as the largest one; percentages less than ${P(aLow)} are outside the interval of plausible values`
      },
      {
        text: `Exactly ${P(aEst)} of all ${group} ${verb}.`,
        isCorrect: false,
        reason: `${P(aEst)} is only ${askNot ? `the estimate from the sample, $100\\% - ${pct(est)}\\% = ${pct(aEst)}\\%$` : 'the estimate from the sample'}; this ignores the margin of error, so the sample can't show that the true percentage is exactly ${P(aEst)}`
      },
      {
        text: `Since the sample did not include all ${group}, no conclusion can be made.`,
        isCorrect: false,
        reason: `a sample selected at random from the ${group} can be used to draw a conclusion about all ${group}; it isn't necessary to survey every one of them`
      }
    ];
    // Three wrong choices. When asking about "do not", always include the
    // real slip of using the interval for those who DO the activity.
    const wrong: Opt[] = [];
    if (askNot) {
      wrong.push({
        text: `Between ${P(lower)} and ${P(upper)} of all ${group} ${verb}.`,
        isCorrect: false,
        reason: `${P(lower)} to ${P(upper)} is the interval of plausible values for the ${group} who ${action}; the percentages for those who do not are found by subtracting these bounds from $100\\%$`
      });
    }
    for (const o of shuffle(pool)) {
      if (wrong.length < 3) wrong.push(o);
    }

    const optionsData: Opt[] = [{ text: correctText, isCorrect: true, reason: '' }, ...wrong];

    // STEP 3: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const doSteps = `Subtracting the margin of error from the estimate and adding it to the estimate gives the interval of plausible values for the percentage of all ${group} who ${action}: $${pct(est)}\\% - ${pct(moe)}\\% = ${pct(lower)}\\%$ and $${pct(est)}\\% + ${pct(moe)}\\% = ${pct(upper)}\\%$.`;
    const steps = askNot
      ? `${doSteps} The rest of the ${group} do not ${action}, so the plausible percentages for them are found by subtracting each bound from $100\\%$: $100\\% - ${pct(upper)}\\% = ${pct(aLow)}\\%$ and $100\\% - ${pct(lower)}\\% = ${pct(aHigh)}\\%$. So it's plausible that between ${P(aLow)} and ${P(aHigh)} of all ${group} do not ${action}.`
      : `${doSteps} So it's plausible that between ${P(lower)} and ${P(upper)} of all ${group} ${action}.`;

    // STEP 4: Return question data
    return {
      questionText: `A sample of ${group} was selected at random for a study. Based on the sample, it is estimated that ${P(est)} of all ${group} ${action}, with an associated margin of error of ${P(moe)}. Which of the following is the most plausible conclusion about all ${group}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. It's given that, based on a sample selected at random, it's estimated that ${P(est)} of all ${group} ${action}, with an associated margin of error of ${P(moe)}. ${steps} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
