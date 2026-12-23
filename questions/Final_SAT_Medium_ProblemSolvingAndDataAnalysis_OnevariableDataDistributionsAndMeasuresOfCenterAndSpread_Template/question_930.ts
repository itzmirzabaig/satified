import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 930
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [scores: 23-52]
 * - Difficulty factors: [Calculating range as max - min]
 * - Distractor patterns: [Using median instead, using mean instead]
 * - Constraints: [Range is simple difference]
 * - Question type: [Text→Fill in the blank]
 * - Figure generation: [None]
 *
 * FIXED (literal "**" in the stem — same class as Q1445): the stem used
 * Markdown emphasis ("**Scores:**"), but the question-text pipeline
 * renders text and LaTeX only (no Markdown, no HTML), so the asterisks
 * displayed literally. The emphasis markers are removed. The \n\n line
 * break before the score list also collapses to a space in that pipeline,
 * so the list is now set off with a period instead. No question logic
 * changed.
 */

export const generator_930 = {
  metadata: {
    id: "930",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  // Review fix: before, the explanation did not begin "The correct answer
  // is", the scores had no context ("the 7 scores shown"), and the list was
  // always sorted with the least value first and the greatest last, so the
  // range was just last minus first. Now the context, the number of values (7
  // to 9) and the values vary, the list is shown out of order, and the
  // explanation names the greatest and least values.
  generate: (): QuestionData => {
    const contexts = [
      { lead: (n: number) => `The list shows the number of points a basketball team scored in each of its ${n} games:`, lo: 40, hi: 95, unit: 'points' },
      { lead: (n: number) => `The list shows the scores, out of 100, that ${n} students earned on a quiz:`, lo: 45, hi: 100, unit: 'points' },
      { lead: (n: number) => `The list shows the number of minutes each of ${n} students spent on homework one night:`, lo: 15, hi: 90, unit: 'minutes' }
    ];
    const ctx = getRandomElement(contexts);
    const n = getRandomInt(7, 9);

    let values: number[] = [];
    for (let attempt = 0; attempt < 200; attempt++) {
      values = Array.from({ length: n }, () => getRandomInt(ctx.lo, ctx.hi));
      const sorted = [...values].sort((a, b) => a - b);
      // Unique least and greatest values, a range of at least 20, and the
      // list not already in order.
      if (sorted[0] === sorted[1] || sorted[n - 1] === sorted[n - 2]) continue;
      if (sorted[n - 1] - sorted[0] < 20) continue;
      values = shuffle(values);
      if (values[0] === sorted[0] && values[n - 1] === sorted[n - 1]) continue;
      break;
    }
    const maxV = Math.max(...values);
    const minV = Math.min(...values);
    const range = maxV - minV;

    return {
      questionText: `${ctx.lead(n)} ${values.join(', ')}. What is the range of these ${n} values?`,
      figureCode: null,
      options: [],
      correctAnswer: range.toString(),
      explanation: `The correct answer is ${range}. The range of a data set is the greatest value minus the least value. In the list, the greatest value is ${maxV} and the least value is ${minV}. Therefore, the range is $${maxV} - ${minV} = ${range}$ ${ctx.unit}.`
    };
  }
};
