import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 985
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [density: 2.5 to 3.3, area: 100,250 (large fixed number)]
 * - Difficulty factors: [Population density calculation, difference calculation]
 * - Distractor patterns: [A: total population 2014, B: miscalculation, C: miscalculation]
 * - Constraints: [Area remains constant]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED:
 * - Float artifacts (e.g. 4.800000000000001) eliminated: densities are stored
 *   in integer tenths and each display value is a single division by 10, so
 *   density2 = (tenths)/10 renders as a clean one-decimal number.
 * - area is a multiple of 10, so every population (tenths * area / 10) and the
 *   increase are EXACT integers — no rounding, no artifacts anywhere.
 * - Distractors are real slips (2014 total, 1990 total, and the sum of the two
 *   totals) and are distinct by construction.
 * - Explanation numbers all come from the same live integer variables and the
 *   letters come from the shuffled array.
 */

export const generator_985 = {
  metadata: {
    id: "985",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Random values, kept in INTEGER TENTHS to avoid float artifacts.
    // density1: 1.2 to 4.5 ; increase: 0.4 to 1.5 (all as tenths)
    const density1Tenths = getRandomInt(12, 45);        // 1.2 .. 4.5
    // Guard: if increase == density1 then pop1990 == increase (the "1990"
    // distractor would collide with the correct answer). Resample to avoid it.
    let increaseTenths = getRandomInt(4, 15);           // 0.4 .. 1.5
    let g = 0;
    // Also redraw an increase of exactly 1.0: the answer would then equal the land area printed
    // in the stem, so it could be picked without any work.
    while ((increaseTenths === density1Tenths || increaseTenths === 10) && g++ < 50) increaseTenths = getRandomInt(4, 15);
    if (increaseTenths === density1Tenths || increaseTenths === 10) increaseTenths = 4; // density1 >= 1.2, so 0.4 is safe
    const density2Tenths = density1Tenths + increaseTenths;

    // area is a multiple of 10 near the original 100,250 so that
    // (tenths * area) / 10 is always an exact integer.
    const area = getRandomInt(5000, 15000) * 10;        // 50,000 .. 150,000

    // Exact-integer populations (tenths * area is an integer multiple of 10).
    const pop1990 = (density1Tenths * area) / 10;
    const pop2014 = (density2Tenths * area) / 10;
    const increase = pop2014 - pop1990;                 // == increaseTenths * area / 10

    // Before: distractor C was the increase with the density change "0.1 too large", which is
    // not a real student slip, and reasons did not name their values. Now distractor C is the
    // sum of the two populations (adding instead of subtracting). Every value is
    // (multiplier * area / 10) with multipliers increase, density2, density1 and
    // density1 + density2; the last is larger than density2, so all four stay distinct.
    const sumPop = pop1990 + pop2014;

    // Shown to one decimal place so a whole density reads 3.0, matching the other density.
    const density1 = (density1Tenths / 10).toFixed(1);
    const density2 = (density2Tenths / 10).toFixed(1);
    // Numbers of 1,000+ inside math need {,} so MathJax does not add a space after the comma.
    const m = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const t = (n: number) => n.toLocaleString('en-US');

    const options: { value: number; correct: boolean; reason: string }[] = [
      { value: increase, correct: true, reason: '' },
      { value: pop2014, correct: false, reason: `${t(pop2014)} is the population in 2014, $${density2} \\times ${m(area)}$, not the amount of the increase` },
      { value: pop1990, correct: false, reason: `${t(pop1990)} is the population in 1990, $${density1} \\times ${m(area)}$, not the amount of the increase` },
      { value: sumPop, correct: false, reason: `${t(sumPop)} is the sum of the 1990 and 2014 populations, $${m(pop1990)} + ${m(pop2014)}$, which adds the populations instead of subtracting them` }
    ];

    // STEP 2: Shuffle and assign letters AFTER shuffling.
    const shuffledOptions = shuffle(options).map((opt, index) => ({
      ...opt,
      text: opt.value.toLocaleString('en-US'),
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.correct)!;
    const correctLetter = correctOption.letter;
    const correctText = correctOption.text;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.correct);

    return {
      questionText: `The population density of a country, in people per square kilometer of land area, increased from $${density1}$ in $1990$ to $${density2}$ in $2014$. During this time period, the land area of the country was $${m(area)}$ square kilometers. By how many people did the country's population increase from $1990$ to $2014$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctLetter} is correct. Population equals density multiplied by land area. In 1990 the population was $${density1} \\times ${m(area)} = ${m(pop1990)}$, and in 2014 it was $${density2} \\times ${m(area)} = ${m(pop2014)}$. The increase is $${m(pop2014)} - ${m(pop1990)} = ${m(increase)}$. Equivalently, multiply the change in density by the land area: $(${density2} - ${density1}) \\times ${m(area)} = ${m(increase)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
