import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1397
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [medians: 22-27 kg (double-digit, clustered around mid-20s), whiskers extend ~2-4 units from quartiles]
 * - Difficulty factors: [Reading box plots, comparing medians vs means, understanding what box plots can/cannot show]
 * - Distractor patterns: [A/B confuse mean with median; A/B assume we can calculate/estimate mean from box plot]
 * - Constraints: [Median is the vertical line in the box; range is box extent; cannot determine mean from box plot alone]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Two box plots side by side, different centers and spreads]
 */

export const generator_1397 = {
  metadata: {
    id: "1397",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Fixed: the figure had no number line, so the medians quoted in the explanation (in kg)
    // could not be read; a stray axis line ran through the group 2 box; the answer was always
    // "the median of group 1 is greater"; the reasons were fragments ("confuses mean with
    // median; ..."). Now a hand made SVG in currentColor draws both box plots over a labeled
    // number line in kilograms, the group with the greater median is random, and each wrong
    // choice has a full reason.
    const hiMedian = getRandomInt(28, 34);
    const loMedian = hiMedian - getRandomInt(2, 6);
    const makeBox = (median: number) => {
      const q1 = median - getRandomInt(2, 5);
      const q3 = median + getRandomInt(2, 5);
      return { min: q1 - getRandomInt(2, 4), q1, median, q3, max: q3 + getRandomInt(2, 4) };
    };
    const group1High = Math.random() < 0.5;
    const g1 = makeBox(group1High ? hiMedian : loMedian);
    const g2 = makeBox(group1High ? loMedian : hiMedian);

    // Number line from a multiple of 5 below the least minimum to one above the greatest maximum.
    const xmin = Math.floor((Math.min(g1.min, g2.min) - 1) / 5) * 5;
    const xmax = Math.ceil((Math.max(g1.max, g2.max) + 1) / 5) * 5;
    const L = 80, R = 440;
    const mx = (x: number) => (L + ((x - xmin) / (xmax - xmin)) * (R - L)).toFixed(1);
    const boxSvg = (b: typeof g1, yc: number, label: string) => {
      const h = 15;
      return `<text x="${L - 12}" y="${yc + 5}" text-anchor="end" font-size="14" fill="currentColor">${label}</text>` +
        `<line x1="${mx(b.min)}" y1="${yc}" x2="${mx(b.q1)}" y2="${yc}" stroke="currentColor" stroke-width="2"/>` +
        `<line x1="${mx(b.q3)}" y1="${yc}" x2="${mx(b.max)}" y2="${yc}" stroke="currentColor" stroke-width="2"/>` +
        `<line x1="${mx(b.min)}" y1="${yc - 8}" x2="${mx(b.min)}" y2="${yc + 8}" stroke="currentColor" stroke-width="2"/>` +
        `<line x1="${mx(b.max)}" y1="${yc - 8}" x2="${mx(b.max)}" y2="${yc + 8}" stroke="currentColor" stroke-width="2"/>` +
        `<rect x="${mx(b.q1)}" y="${yc - h}" width="${(Number(mx(b.q3)) - Number(mx(b.q1))).toFixed(1)}" height="${2 * h}" fill="none" stroke="currentColor" stroke-width="2"/>` +
        `<line x1="${mx(b.median)}" y1="${yc - h}" x2="${mx(b.median)}" y2="${yc + h}" stroke="currentColor" stroke-width="2.5"/>`;
    };
    const axisY = 160;
    let axis = `<line x1="${L}" y1="${axisY}" x2="${R}" y2="${axisY}" stroke="currentColor" stroke-width="1.5"/>`;
    for (let x = xmin; x <= xmax; x++) {
      const major = x % 5 === 0;
      axis += `<line x1="${mx(x)}" y1="${axisY}" x2="${mx(x)}" y2="${axisY + (major ? 8 : 4)}" stroke="currentColor" stroke-width="1"/>`;
      if (major) axis += `<text x="${mx(x)}" y="${axisY + 24}" text-anchor="middle" font-size="13" fill="currentColor">${x}</text>`;
    }
    axis += `<text x="${(L + R) / 2}" y="${axisY + 48}" text-anchor="middle" font-size="14" fill="currentColor">Mass (kilograms)</text>`;
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 460 220" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${boxSvg(g1, 50, 'Group 1')}${boxSvg(g2, 110, 'Group 2')}${axis}</svg></div>`;

    const meanReason = (w: string) => `a box plot shows the minimum, quartiles, median, and maximum but not the mean, and data sets with these same five values can have different means, so the mean mass of group 1 does not have to be ${w} than the mean mass of group 2`;
    const optionsData = [
      { text: `The mean mass of group 1 is greater than the mean mass of group 2.`, isCorrect: false, reason: meanReason('greater') },
      { text: `The mean mass of group 1 is less than the mean mass of group 2.`, isCorrect: false, reason: meanReason('less') },
      { text: `The median mass of group 1 is greater than the median mass of group 2.`, isCorrect: group1High, reason: group1High ? '' : `the median mass of group 1, ${g1.median} kilograms, is less than the median mass of group 2, ${g2.median} kilograms` },
      { text: `The median mass of group 1 is less than the median mass of group 2.`, isCorrect: !group1High, reason: group1High ? `the median mass of group 1, ${g1.median} kilograms, is greater than the median mass of group 2, ${g2.median} kilograms` : '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: "The box plots summarize the masses, in kilograms, of two groups of gazelles. Based on the box plots, which of the following statements must be true?",
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. In a box plot, the median is the vertical line inside the box. The median mass of group 1 is ${g1.median} kilograms and the median mass of group 2 is ${g2.median} kilograms. Since ${g1.median} is ${group1High ? 'greater' : 'less'} than ${g2.median}, the median mass of group 1 is ${group1High ? 'greater' : 'less'} than the median mass of group 2. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
