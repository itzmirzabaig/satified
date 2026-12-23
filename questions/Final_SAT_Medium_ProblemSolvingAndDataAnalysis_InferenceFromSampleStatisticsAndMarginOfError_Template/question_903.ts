import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 903
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [estimated mean: 20.5 (decimal), margin: 1 (whole number)]
 * - Difficulty factors: [Basic confidence interval interpretation, understanding "plausible" vs "possible" vs "exact"]
 * - Distractor patterns: [B=confuse plausible with impossible outside range, C=apply to individual values not mean, D=claim exact value known]
 * - Constraints: [Simple arithmetic: mean ± 1]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual statistics question]
 */

export const generator_903 = {
  metadata: {
    id: "903",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: contexts had no units and no population (e.g. "the actual value
    // of the mean value of a certain variable for the population"), one choice
    // spoke of "the variable" that was never introduced, the explanation used
    // "Choice X is incorrect." paragraphs split by \n\n with untypeset numbers
    // and "20.5 - 3" outside math, and the same three wrong choices showed
    // every time. Now each context names its population and unit, every value
    // is typeset, reasons follow the standard "because" form, and three wrong
    // choices are drawn from a pool of four real misreadings.
    const contexts = [
      { sample: 'tomato plants in a large greenhouse', all: 'tomato plants in the greenhouse', measure: 'height', measures: 'heights', unit: 'inches', unit1: 'inch', min: 20, max: 40, moe: [1, 2, 3] },
      { sample: 'employees at a large company', all: 'employees at the company', measure: 'commute time', measures: 'commute times', unit: 'minutes', unit1: 'minute', min: 18, max: 35, moe: [1, 2, 3] },
      { sample: 'students at a large university', all: 'students at the university', measure: 'weekly study time', measures: 'weekly study times', unit: 'hours', unit1: 'hour', min: 10, max: 20, moe: [1, 2] },
      { sample: 'rainbow trout in a large lake', all: 'rainbow trout in the lake', measure: 'length', measures: 'lengths', unit: 'inches', unit1: 'inch', min: 12, max: 20, moe: [1, 2] },
      { sample: 'sunflowers in a large field', all: 'sunflowers in the field', measure: 'height', measures: 'heights', unit: 'inches', unit1: 'inch', min: 60, max: 96, moe: [1, 2, 3] }
    ];
    const c = getRandomElement(contexts);
    const sampleSize = getRandomInt(4, 20) * 10;
    const estimatedMean = getRandomInt(c.min, c.max) + getRandomElement([0, 0.5]);
    const marginOfError = getRandomElement(c.moe);
    const lowerBound = estimatedMean - marginOfError;
    const upperBound = estimatedMean + marginOfError;
    const m = `$${estimatedMean}$`;
    const L = `$${lowerBound}$`;
    const U = `$${upperBound}$`;
    const u = c.unit;

    const correctText = `It is plausible that the mean ${c.measure} of all ${c.all} is between ${L} and ${U} ${u}.`;

    const wrongPool = [
      {
        text: `It is not possible that the mean ${c.measure} of all ${c.all} is less than ${L} ${u} or greater than ${U} ${u}.`,
        isCorrect: false,
        reason: `the margin of error gives a range of plausible values for the mean ${c.measure} of all ${c.all}, not every possible value, so a mean less than ${L} ${u} or greater than ${U} ${u} is unlikely but not impossible`
      },
      {
        text: `Every one of the ${c.all} has a ${c.measure} between ${L} and ${U} ${u}.`,
        isCorrect: false,
        reason: `the interval from ${L} to ${U} ${u} is an estimate for the mean ${c.measure}, not for individual ${c.measures}, which vary much more widely than the mean does`
      },
      {
        text: `The mean ${c.measure} of all ${c.all} is exactly ${m} ${u}.`,
        isCorrect: false,
        reason: `${m} ${u} is only an estimate based on a random sample, so the mean ${c.measure} of all ${c.all} may not be exactly ${m} ${u}`
      },
      {
        text: `If another random sample of ${sampleSize} ${c.all} were selected, its mean ${c.measure} would be between ${L} and ${U} ${u}.`,
        isCorrect: false,
        reason: `the interval from ${L} to ${U} ${u} describes plausible values for the mean ${c.measure} of all ${c.all}, not a guarantee about another sample, whose mean could fall outside this interval because of sampling variability`
      }
    ];
    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      ...shuffle(wrongPool).slice(0, 3)
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A researcher selected a random sample of ${sampleSize} ${c.sample} and used it to estimate that the mean ${c.measure} of all ${c.all} is ${m} ${u}, with an associated margin of error of $${marginOfError}$ ${marginOfError === 1 ? c.unit1 : u}. Which of the following is the most appropriate conclusion?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctLetter} is correct. The margin of error gives a range of plausible values for the mean ${c.measure} of all ${c.all}, centered on the estimate from the sample: from $${estimatedMean} - ${marginOfError} = ${lowerBound}$ ${u} to $${estimatedMean} + ${marginOfError} = ${upperBound}$ ${u}. So the most appropriate conclusion is that it is plausible that the mean ${c.measure} of all ${c.all} is between ${L} and ${U} ${u}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
