import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 899
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: 200, percentage: 87% (high satisfaction rate)]
 * - Difficulty factors: [Understanding sampling vs population parameters, recognizing sampling variability]
 * - Distractor patterns: [I only (confusing sample stat with population parameter), 
 *   II only (ignoring sampling variability), 
 *   I and II (both errors combined)]
 * - Constraints: [Percentage must be realistic for satisfaction survey (70-95% range),
 *   Sample size must be large enough to be credible (100-500 range)]
 * - Question type: [Conceptual - No figure, Multiple choice text]
 * - Figure generation: [None - conceptual statistics question]
 */

export const generator_899 = {
  metadata: {
    id: "899",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Evaluating Statistical Claims Observational Studies And Experiments",
    difficulty: "Medium"
  },
  
  // Fixed (Q1370): the answer was always "Neither", so every draw had the same answer; the
  // percentage of the sample was often not a whole number of people (87% of 386); the
  // wrong-choice reasons named no values and one read "it both statements confuse"; some
  // settings made no sense (a concession stand at the town hall); numbers were untypeset and
  // the statements ran on in one line. Now the sample size is chosen so the percentage is a whole
  // number of residents, each statement is either a fact about the sample (must be true) or a
  // claim about all residents or another sample (need not be true), so any of the four choices
  // can be correct, and each wrong choice names the statement it gets wrong and why.
  generate: (): QuestionData => {
    // Settings where the topic fits the place.
    const settings = [
      { topic: "parking lot", location: "public library" },
      { topic: "opening hours", location: "public library" },
      { topic: "playground equipment", location: "local park" },
      { topic: "walking trails", location: "local park" },
      { topic: "fitness classes", location: "recreation center" },
      { topic: "swimming pool", location: "recreation center" },
      { topic: "meeting rooms", location: "community center" },
      { topic: "art classes", location: "community center" }
    ];
    const { topic, location } = getRandomElement(settings);

    // Percentage satisfied, and a sample size that makes it a whole number of residents.
    const pct = getRandomInt(70, 95);
    const sizes: number[] = [];
    for (let k = 100; k <= 500; k++) if ((k * pct) % 100 === 0) sizes.push(k);
    const n = getRandomElement(sizes);
    const count = (n * pct) / 100;

    type Stmt = { must: boolean; text: string; full: (r: string) => string; short: string };
    const sampleCount: Stmt = {
      must: true,
      text: `Of the $${n}$ residents in the sample, $${count}$ said they are satisfied with the ${topic} at the ${location}.`,
      full: r => `Statement ${r} must be true: $${pct}\\%$ of $${n}$ is $\\dfrac{${pct}}{100} \\times ${n} = ${count}$, so $${count}$ residents in the sample said they are satisfied.`,
      short: `$${pct}\\%$ of $${n}$ is $${count}$`
    };
    const sampleHalf: Stmt = {
      must: true,
      text: `More than half of the residents in the sample said they are satisfied with the ${topic} at the ${location}.`,
      full: r => `Statement ${r} must be true: $${pct}\\%$ is greater than $50\\%$, so more than half of the residents in the sample said they are satisfied.`,
      short: `$${pct}\\%$ is greater than $50\\%$`
    };
    const population: Stmt = {
      must: false,
      text: `Of all the town residents, $${pct}\\%$ would say they are satisfied with the ${topic} at the ${location}.`,
      full: r => `Statement ${r} need not be true: the $${pct}\\%$ describes only the $${n}$ residents in the sample. It is an estimate of the percentage of all town residents who are satisfied, and that percentage may be somewhat higher or lower.`,
      short: `the sample's $${pct}\\%$ is only an estimate of the percentage for all town residents`
    };
    const repeat: Stmt = {
      must: false,
      text: `If another random sample of $${n}$ residents were surveyed, $${pct}\\%$ of them would say they are satisfied.`,
      full: r => `Statement ${r} need not be true: different random samples of the same size usually give somewhat different percentages, so another sample of $${n}$ residents might not give exactly $${pct}\\%$.`,
      short: `another random sample of $${n}$ residents could give a somewhat different percentage`
    };

    // Which statements must be true varies, so the correct choice varies.
    const pattern = getRandomInt(0, 3); // 0: neither, 1: I only, 2: II only, 3: both
    const trues = shuffle([sampleCount, sampleHalf]);
    const falses = shuffle([population, repeat]);
    const stmts: Stmt[] =
      pattern === 0 ? falses :
      pattern === 3 ? trues :
      pattern === 1 ? [trues[0], falses[0]] : [falses[0], trues[0]];
    const romans = ["I", "II"];

    const choiceSets = [
      { text: "I only", set: [true, false] },
      { text: "II only", set: [false, true] },
      { text: "I and II", set: [true, true] },
      { text: "Neither I nor II", set: [false, false] }
    ];
    const truth = stmts.map(s => s.must);

    const optionsData = choiceSets.map(c => {
      const isCorrect = c.set.every((v, i) => v === truth[i]);
      const parts: string[] = [];
      c.set.forEach((chosen, i) => {
        if (chosen && !truth[i]) parts.push(`includes statement ${romans[i]}, which need not be true because ${stmts[i].short}`);
        if (!chosen && truth[i]) parts.push(`leaves out statement ${romans[i]}, which must be true because ${stmts[i].short}`);
      });
      return { text: c.text, isCorrect, reason: isCorrect ? '' : `it ${parts.join(', and it ')}` };
    });

    // Choices stay in the usual SAT order (I only, II only, I and II, Neither); the correct one varies.
    const letteredOptions = optionsData.map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = letteredOptions.find(o => o.isCorrect)!;
    const incorrectOptions = letteredOptions.filter(o => !o.isCorrect);

    const conclusion =
      pattern === 0 ? `neither statement must be true` :
      pattern === 3 ? `both statements must be true` :
      `only statement ${pattern === 1 ? "I" : "II"} must be true`;

    const explanation = `Choice ${correctOption.letter} is correct. ` +
      `${stmts[0].full("I")} ${stmts[1].full("II")} Therefore, ${conclusion}. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `Residents of a town were surveyed to find out whether they are satisfied with the ${topic} at the ${location}. ` +
        `A random sample of $${n}$ residents was selected. All $${n}$ responded, and $${pct}\\%$ said they are satisfied. ` +
        `Based on this information, which of the following statements must be true?\n` +
        `I. ${stmts[0].text}\n` +
        `II. ${stmts[1].text}`,
      figureCode: null,
      options: letteredOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
