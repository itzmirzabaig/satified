import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 910
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [population: 50,000 (large), sample: 1,000 (moderate), percent: 35% (clean), margin: 3% (clean)]
 * - Difficulty factors: [Scaling sample proportion to population, large number multiplication]
 * - Distractor patterns: [A=35% of sample, B=65% of sample (complement), D=wrong calculation]
 * - Constraints: [Must calculate population proportion: (percent/100) * total_population]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual statistics question]
 */

// Review fix: before, the explanation was a multiline block with "Choice B
// (405): This ..." notes instead of the standard "Choice X is incorrect
// because ..." sentences, used capitals for emphasis (do NOT), and left the
// percentages, minus signs and a times sign outside math; one wrong choice
// was simply the estimate plus 20 points, which is no real slip; the correct
// value was an odd number like 44,426; and it always asked about supporters.
// Now the explanation is plain typeset sentences, the wrong choices are real
// slips (percent of the sample instead of the population, the complement,
// the margin of error alone applied to the population), the correct value is
// a round number inside the plausible range, and half the draws ask for the
// number of people who do NOT support the proposal.

const fmt = (n: number): string => n.toLocaleString('en-US');
// Number inside math: commas written as {,}.
const m = (n: number): string => fmt(n).replace(/,/g, '{,}');

export const generator_910 = {
  metadata: {
    id: "910",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Topic: support is a bare verb phrase so "do not " + support reads well.
    const topics = [
      { issue: "proposed piece of legislation", support: "support the legislation" },
      { issue: "new school funding measure", support: "favor the measure" },
      { issue: "proposed park renovation", support: "approve of the renovation" },
      { issue: "community center expansion", support: "support the expansion" }
    ];
    const topic = getRandomElement(topics);
    // Ask for the number who support, or the number who do not.
    const askNot = Math.random() < 0.5;

    let populationSize = 0, sampleSize = 0, est = 0, moe = 0;
    let percentOfSample = 0, complementCount = 0, moeCount = 0;
    let tries = 0;
    do {
      // Population: 30,000 to 80,000 (a multiple of 1,000, so every whole
      // percent of it is an exact whole number).
      populationSize = getRandomInt(30, 80) * 1000;
      // Sample: 500 to 2,000.
      sampleSize = getRandomInt(5, 20) * 100;
      // Estimate: multiples of 5 from 25% to 60%, never 50% (at 50% the
      // complement, also 50%, would itself be plausible).
      est = getRandomElement([25, 30, 35, 40, 45, 55, 60]);
      moe = getRandomInt(2, 5);
      // Percent asked about and its complement.
      const asked = askNot ? 100 - est : est;
      const other = 100 - asked;
      // Wrong choices, each a real slip:
      // the asked percentage applied to the SAMPLE instead of the population;
      percentOfSample = (asked * sampleSize) / 100;
      // the other group's percentage applied to the population (forgot or
      // wrongly took the complement);
      complementCount = (other * populationSize) / 100;
      // the margin of error alone applied to the population.
      moeCount = (moe * populationSize) / 100;
      tries++;
    } while (tries < 50 && new Set([percentOfSample, complementCount, moeCount]).size !== 3);

    const asked = askNot ? 100 - est : est;
    const other = 100 - asked;
    const lowerPercent = asked - moe;
    const upperPercent = asked + moe;
    const lowerCount = (lowerPercent * populationSize) / 100;
    const upperCount = (upperPercent * populationSize) / 100;

    // Correct answer: a multiple of 100 strictly inside the plausible range
    // (the range is at least 1,200 wide, so there are always several). None of
    // the wrong choices can be inside that range, so all four are distinct.
    const lo = Math.ceil((lowerCount + 100) / 100);
    const hi = Math.floor((upperCount - 100) / 100);
    const plausibleValue = getRandomInt(lo, hi) * 100;

    const verb = askNot ? `do not ${topic.support}` : topic.support;

    const optionsData = [
      { text: fmt(plausibleValue), isCorrect: true, reason: '' },
      {
        text: fmt(percentOfSample),
        isCorrect: false,
        reason: `$${m(percentOfSample)}$ is $${asked}\\%$ of the $${m(sampleSize)}$ people in the sample, not of the $${m(populationSize)}$ people in the population`
      },
      {
        text: fmt(complementCount),
        isCorrect: false,
        reason: askNot
          ? `$${m(complementCount)}$ is $${other}\\%$ of the population, the estimated number of people who ${topic.support}, not the number who do not`
          : `$${m(complementCount)}$ is $${other}\\%$ of the population, the estimated number of people who do not ${topic.support}`
      },
      {
        text: fmt(moeCount),
        isCorrect: false,
        reason: `$${m(moeCount)}$ is $${moe}\\%$ of the population, which applies only the margin of error instead of the estimated percentage`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const percentStep = askNot
      ? `It's estimated that $${est}\\%$ of people in the population ${topic.support}, so it's estimated that $100\\% - ${est}\\% = ${asked}\\%$ do not, with the same margin of error of $${moe}\\%$. So the plausible percentages of people who do not ${topic.support} are from $${asked}\\% - ${moe}\\% = ${lowerPercent}\\%$ to $${asked}\\% + ${moe}\\% = ${upperPercent}\\%$.`
      : `It's estimated that $${est}\\%$ of people in the population ${topic.support}, with a margin of error of $${moe}\\%$, so the plausible percentages of people who ${topic.support} are from $${est}\\% - ${moe}\\% = ${lowerPercent}\\%$ to $${est}\\% + ${moe}\\% = ${upperPercent}\\%$.`;

    return {
      questionText: `From a population of ${fmt(populationSize)} people, ${fmt(sampleSize)} were chosen at random and surveyed about a ${topic.issue}. Based on the survey, it is estimated that $${est}\\%$ of people in the population ${topic.support}, with an associated margin of error of $${moe}\\%$. Based on these results, which of the following is a plausible value for the total number of people in the population who ${verb}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${percentStep} Applying these percentages to the population of $${m(populationSize)}$ gives $${lowerPercent / 100} \\cdot ${m(populationSize)} = ${m(lowerCount)}$ and $${upperPercent / 100} \\cdot ${m(populationSize)} = ${m(upperCount)}$. So a plausible number of people in the population who ${verb} is between $${m(lowerCount)}$ and $${m(upperCount)}$. Of the given choices, only $${m(plausibleValue)}$ is in this range. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
