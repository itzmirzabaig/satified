import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 925
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [masses: 3000-4100 grams]
 * - Difficulty factors: [Calculating mean of 5 values]
 * - Distractor patterns: [Median instead of mean, forgetting to divide]
 * - Constraints: [5 values, result should be clean integer]
 * - Question type: [Text→Fill in the blank]
 * - Figure generation: [None]
 */

export const generator_925 = {
  metadata: {
    id: "925",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  // Review fix: before, the explanation wrote \\\\frac (four backslashes), so
  // the page showed the letters "frac" instead of a fraction; the list had no
  // commas in 4 digit masses and no period before "What is"; the masses always
  // followed one fixed pattern (base plus 10v, 10v, minus 20v, 30v, minus 30v).
  // Now the masses are random multiples of 10 whose mean is a whole number, the
  // list is punctuated, and the explanation shows the sum and a real fraction.
  generate: (): QuestionData => {
    const fmt = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => fmt(n).replace(/,/g, '{,}');

    let masses: number[] = [];
    for (let attempt = 0; attempt < 500; attempt++) {
      const mean = getRandomInt(340, 460) * 10;
      const devs = [0, 0, 0, 0].map(() => getRandomInt(-60, 60) * 10);
      const last = -devs.reduce((a, b) => a + b, 0);
      if (Math.abs(last) > 600) continue;
      const all = [...devs, last].map(d => mean + d);
      // Keep the masses distinct so the list does not look contrived.
      if (new Set(all).size < 5) continue;
      masses = all;
      break;
    }
    const sum = masses.reduce((a, b) => a + b, 0);
    const mean = sum / 5;

    return {
      questionText: `The list gives the mass, in grams, of each of 5 alpine marmots: ${masses.map(fmt).join('; ')}. What is the mean mass, in grams, of these 5 alpine marmots?`,
      figureCode: null,
      options: [],
      correctAnswer: mean.toString(),
      explanation: `The correct answer is ${fmt(mean)}. The mean of a data set is the sum of the values divided by the number of values. The sum of the 5 masses is $${masses.map(tex).join(' + ')} = ${tex(sum)}$ grams. Therefore, the mean mass is $\\frac{${tex(sum)}}{5} = ${tex(mean)}$ grams.`
    };
  }
};
