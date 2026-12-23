import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 902
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [proportion estimate: 0.49 (decimal near 0.5), margin: 0.04 (small decimal)]
 * - Difficulty factors: [Decimal proportion interpretation (not percentage), confidence interval calculation]
 * - Distractor patterns: [B=below lower bound, C=exact value only, D=above upper bound]
 * - Constraints: [Must handle decimal proportions (0-1 scale) not percentages]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual statistics question]
 */

export const generator_902 = {
  metadata: {
    id: "902",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // FIXED: before, the population was always the vague "a population", numbers in the stem,
    // choices and explanation sat outside math, the explanation used blank lines and full sentence
    // "Choice X is incorrect. ..." reasons instead of the standard "incorrect because" form, and the
    // three wrong choices never changed. Now each draw names a real population with a plausible range
    // for its proportion, every value is typeset with two decimal places, reasons follow the standard
    // form and name their values, and it asks either for the most appropriate conclusion or for a
    // plausible value (wrong values: margin added twice, subtracted twice, or the margin itself).
    const contexts = [
      { pop: "adults in a certain town", sample: "adults in the town", trait: "own a pet", min: 45, max: 70 },
      { pop: "adults in a certain county", sample: "adults in the county", trait: "have a college degree", min: 30, max: 55 },
      { pop: "students at a large high school", sample: "students at the school", trait: "play on a school sports team", min: 30, max: 60 },
      { pop: "employees at a large company", sample: "employees at the company", trait: "commute to work by public transit", min: 30, max: 55 },
      { pop: "residents of a certain city", sample: "residents of the city", trait: "exercise regularly", min: 30, max: 60 },
      { pop: "customers of a grocery store chain", sample: "customers of the chain", trait: "use the chain's mobile app", min: 30, max: 65 },
      { pop: "students at a large university", sample: "students at the university", trait: "speak more than one language", min: 30, max: 55 }
    ];
    const ctx = getRandomElement(contexts);

    // Estimate and margin in hundredths so every bound is exact.
    const estH = getRandomInt(ctx.min, ctx.max);
    const marH = getRandomInt(2, 8);
    const f = (h: number) => (h / 100).toFixed(2);
    const est = f(estH), mar = f(marH), low = f(estH - marH), high = f(estH + marH);
    const about = `the proportion of ${ctx.pop} who ${ctx.trait}`;
    const aboutLater = `the proportion of ${ctx.sample} who ${ctx.trait}`;
    const intro = `To estimate ${about}, a random sample of ${ctx.sample} was selected. Based on the sample, it is estimated that ${aboutLater} is $${est}$, with an associated margin of error of $${mar}$.`;
    const intervalSteps = `Subtracting the margin of error from the estimate and adding the margin of error to the estimate gives an interval of plausible values for the true proportion: $${est} - ${mar} = ${low}$ and $${est} + ${mar} = ${high}$.`;

    // Two question types so the asked-for thing changes between draws.
    const type = getRandomElement(["conclusion", "value"]);
    let correctText: string;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];
    let stemAsk: string;
    let finish: string;

    if (type === "conclusion") {
      correctText = `It is plausible that the proportion is between $${low}$ and $${high}$.`;
      optionsData = [
        { text: correctText, isCorrect: true, reason: '' },
        { text: `It is plausible that the proportion is less than $${low}$.`, isCorrect: false,
          reason: `values less than $${low}$ are outside the interval of plausible values, from $${low}$ to $${high}$, so it is not plausible that the proportion is less than $${low}$` },
        { text: `The proportion is exactly $${est}$.`, isCorrect: false,
          reason: `$${est}$ is only the estimate from the sample; since the estimate has a margin of error of $${mar}$, the most appropriate conclusion is that the proportion lies in an interval of plausible values, not that it is exactly one value` },
        { text: `It is plausible that the proportion is greater than $${high}$.`, isCorrect: false,
          reason: `values greater than $${high}$ are outside the interval of plausible values, from $${low}$ to $${high}$, so it is not plausible that the proportion is greater than $${high}$` }
      ];
      stemAsk = `Based on this estimate and margin of error, which of the following is the most appropriate conclusion about ${aboutLater}?`;
      finish = `Therefore, it's plausible that ${aboutLater} is between $${low}$ and $${high}$.`;
    } else {
      // A value strictly inside the interval other than the estimate itself.
      const k = getRandomInt(1, marH - 1) * getRandomElement([1, -1]);
      const inside = f(estH + k);
      const twiceUp = f(estH + 2 * marH), twiceDown = f(estH - 2 * marH);
      correctText = `$${inside}$`;
      optionsData = [
        { text: correctText, isCorrect: true, reason: '' },
        { text: `$${twiceUp}$`, isCorrect: false,
          reason: `$${twiceUp}$ is the result of adding the margin of error to the estimate twice, $${est} + 2(${mar})$; it is greater than $${high}$, so it is outside the interval of plausible values` },
        { text: `$${twiceDown}$`, isCorrect: false,
          reason: `$${twiceDown}$ is the result of subtracting the margin of error from the estimate twice, $${est} - 2(${mar})$; it is less than $${low}$, so it is outside the interval of plausible values` },
        { text: `$${mar}$`, isCorrect: false,
          reason: `$${mar}$ is the margin of error, not an estimate of the proportion; it is less than $${low}$, so it is not a plausible value for the proportion` }
      ];
      stemAsk = `Based on this estimate and margin of error, which of the following is a plausible value for ${aboutLater}?`;
      finish = `Of the choices, only $${inside}$ is between $${low}$ and $${high}$, so it is a plausible value for ${aboutLater}.`;
    }

    // Shuffle and assign letters; each option keeps its own reason.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. It's given that the estimate for ${aboutLater} is $${est}$, with an associated margin of error of $${mar}$. ${intervalSteps} ${finish} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `${intro} ${stemAsk}`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: explanation
    };
  }
};
