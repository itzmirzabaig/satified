import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 926
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [data values: 6-14, frequencies: 0-11]
 * - Difficulty factors: [Identifying maximum from frequency table]
 * - Distractor patterns: [Value with highest frequency, value before gap]
 * - Constraints: [Must have gap with 0 frequency, then reappear]
 * - Question type: [Table→Fill in the blank]
 * - Figure generation: [HTML Table]
 */

export const generator_926 = {
  metadata: {
    id: "926",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  // Review fix: before, the answer was always the value in the last row (the
  // zero frequency gap sat just above it, so it never mattered), the stem only
  // ever asked for the maximum, and the explanation did not begin "The correct
  // answer is" and had "frequency > 0" as plain text. Now the zero frequency
  // rows sometimes sit at the end of the table (so the last row is not the
  // answer) and sometimes in the middle, the stem asks for the maximum or the
  // minimum, and the explanation is plain sentences.
  generate: (): QuestionData => {
    const startValue = getRandomInt(3, 12);
    const rows = 7;
    const values = Array.from({ length: rows }, (_, i) => startValue + i);
    const frequencies = values.map(() => getRandomInt(1, 9));

    const askMax = getRandomElement([true, false]);
    const word = askMax ? 'maximum' : 'minimum';
    const compare = askMax ? 'greatest' : 'least';
    // Index order walking in from the end that matters.
    const order = askMax ? values.map((_, i) => rows - 1 - i) : values.map((_, i) => i);

    // 'edge': 1 or 2 rows at that end have frequency 0, so the answer is not
    // the first or last row. 'middle': a zero row inside the table, which
    // does not change the answer.
    const mode = getRandomElement(['edge', 'edge', 'middle'] as const);
    let zeroCount = 0;
    if (mode === 'edge') {
      zeroCount = getRandomElement([1, 2]);
      for (let k = 0; k < zeroCount; k++) frequencies[order[k]] = 0;
    } else {
      frequencies[order[getRandomInt(1, 3)]] = 0;
    }
    const answerIndex = order.find(i => frequencies[i] > 0)!;
    const answer = values[answerIndex];
    const zeroValues = order.filter(i => frequencies[i] === 0).map(i => values[i]).sort((a, b) => a - b);

    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
      <thead>
        <tr>
          <th style="border: 1px solid currentColor; padding: 8px;">Data value</th>
          <th style="border: 1px solid currentColor; padding: 8px;">Frequency</th>
        </tr>
      </thead>
      <tbody>
        ${values.map((val, i) => `
        <tr>
          <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${val}</td>
          <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${frequencies[i]}</td>
        </tr>`).join('')}
      </tbody>
    </table>`;

    const times = (n: number) => (n === 1 ? '1 time' : `${n} times`);
    let detail: string;
    if (mode === 'edge') {
      const listed = zeroValues.length === 1
        ? `the value ${zeroValues[0]} has a frequency of 0, so it does not occur`
        : `the values ${zeroValues[0]} and ${zeroValues[1]} each have a frequency of 0, so they do not occur`;
      detail = `In the table, ${listed} in the data set, even though ${zeroValues.length === 1 ? 'it is' : 'they are'} listed. The ${compare} value with a frequency greater than 0 is ${answer}, which occurs ${times(frequencies[answerIndex])}.`;
    } else {
      detail = `In the table, ${values[order[0]]} is the ${compare} value listed, and it has a frequency of ${frequencies[order[0]]}, so it occurs in the data set. The value ${zeroValues[0]} has a frequency of 0, but that does not affect the ${word}, since ${values[order[0]]} is ${askMax ? 'greater' : 'less'} than ${zeroValues[0]}.`;
    }

    return {
      questionText: `The frequency table summarizes the data values in a data set. What is the ${word} data value in the data set?`,
      figureCode: tableCode,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. The ${word} data value is the ${compare} value that actually occurs in the data set, that is, the ${compare} value with a frequency greater than 0. ${detail} Therefore, the ${word} data value is ${answer}.`
    };
  }
};
