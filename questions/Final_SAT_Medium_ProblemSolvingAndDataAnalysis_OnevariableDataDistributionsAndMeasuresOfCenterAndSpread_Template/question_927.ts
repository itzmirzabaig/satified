import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 927
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [values: single and double digit, 4-18 range]
 * - Difficulty factors: [Finding median of even-count data set]
 * - Distractor patterns: [4=mode, 7=average of range, 14=mean]
 * - Constraints: [Must have even number of values for median averaging]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_927 = {
  metadata: {
    id: "927",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  // Review fix: before, one wrong choice was a rounded mean called
  // "approximately the mean", the reasons named no values ("that is the
  // mode"), the stem read "Data Set:" after the question, and the list was
  // already in order and always shaped the same way (three low values, two
  // pairs, one high value). Now the 8 values are random with one value that
  // repeats 3 times, the list is shown out of order, and each wrong choice is a
  // real slip (mode, mean of least and greatest, middle of the unsorted list,
  // one middle value only, exact mean) with a reason naming its values.
  generate: (): QuestionData => {
    // Every value shown is a whole number or a half (x.5).
    const fmt = (x: number) => (Number.isInteger(x) ? x.toString() : x.toFixed(1));

    for (let attempt = 0; attempt < 500; attempt++) {
      const mode = getRandomInt(2, 15);
      const others: number[] = [];
      while (others.length < 5) {
        const v = getRandomInt(1, 20);
        if (v !== mode && !others.includes(v)) others.push(v);
      }
      const sorted = [mode, mode, mode, ...others].sort((a, b) => a - b);
      const shown = shuffle(sorted);
      const v4 = sorted[3];
      const v5 = sorted[4];
      const median = (v4 + v5) / 2;
      // Keep the mode away from the median so picking the mode is a real trap.
      if (median === mode) continue;
      const min = sorted[0];
      const max = sorted[7];
      const midrange = (min + max) / 2;
      const u4 = shown[3];
      const u5 = shown[4];
      const unsortedMid = (u4 + u5) / 2;
      const sum = sorted.reduce((a, b) => a + b, 0);
      const mean = sum / 8;

      const candidates: { value: number; reason: string }[] = [
        { value: mode, reason: `${mode} is the mode, the value that appears most often (3 times), not the middle of the ordered list` },
        { value: midrange, reason: `${fmt(midrange)} is the mean of the least value, ${min}, and the greatest value, ${max}, not the mean of the two middle values` },
        { value: unsortedMid, reason: `${fmt(unsortedMid)} is the mean of the 4th and 5th values in the list as given, ${u4} and ${u5}, but the values must be put in order before the middle is found` },
        { value: v4, reason: `${v4} is only the 4th value in the ordered list, but with 8 values the median is the mean of the 4th and 5th values` },
        { value: v5, reason: `${v5} is only the 5th value in the ordered list, but with 8 values the median is the mean of the 4th and 5th values` }
      ];
      // The exact mean is a choice only when it is a whole number or ends in .5.
      if (sum % 4 === 0) {
        candidates.push({ value: mean, reason: `${fmt(mean)} is the mean of the data set, the sum ${sum} divided by 8, not the median` });
      }

      const picked: { value: number; reason: string }[] = [];
      for (const c of shuffle(candidates)) {
        if (picked.length === 3) break;
        if (c.value === median || picked.some(p => p.value === c.value)) continue;
        picked.push(c);
      }
      if (picked.length < 3) continue;

      const optionsData = [
        { text: fmt(median), isCorrect: true, reason: '' },
        ...picked.map(p => ({ text: fmt(p.value), isCorrect: false, reason: p.reason }))
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));

      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);
      const distractorSentences = incorrectOptions
        .map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`)
        .join(' ');

      const middleStep = `The two middle values are the 4th and 5th values, ${v4} and ${v5}, so the median is their mean, $\\frac{${v4} + ${v5}}{2} = ${fmt(median)}$.`;

      return {
        questionText: `A data set consists of the 8 values shown: ${shown.join(', ')}. What is the median of the data set?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The median of a data set with an even number of values is the mean of the two middle values when the values are listed in order. Listing the 8 values from least to greatest gives ${sorted.join(', ')}. ${middleStep} ${distractorSentences}`
      };
    }
    throw new Error('question_927: no valid draw');
  }
};
