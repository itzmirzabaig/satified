import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 917
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [values: 19-25, frequencies: 1-7]
 * - Difficulty factors: [Identifying minimum from frequency table]
 * - Distractor patterns: [Value with lowest frequency, second lowest value]
 * - Constraints: [Minimum is lowest value with frequency > 0]
 * - Question type: [Table→Fill in the blank]
 * - Figure generation: [HTML Table]
 */

export const generator_917 = {
  metadata: {
    id: "917",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // FIXED: before, the answer was always just the first row of the table
    // (every value had a positive frequency), so the explanation's point about
    // "frequency greater than zero" never applied; it always asked for the
    // minimum; and the explanation did not open with "The correct answer is".
    // Now the table lists seven consecutive values, the value or two at the
    // asked end often have a frequency of 0 (they are not in the data set),
    // the question asks for the minimum or the maximum, and the explanation
    // starts with the answer.
    const askMax = Math.random() < 0.5;
    const base = getRandomInt(10, 25);
    const values = [0, 1, 2, 3, 4, 5, 6].map((k) => base + k);
    const frequencies = values.map(() => getRandomInt(1, 7));
    const zeroCount = getRandomElement([0, 1, 1, 2]);
    for (let k = 0; k < zeroCount; k++) {
      frequencies[askMax ? 6 - k : k] = 0;
    }

    const present = values.filter((_, i) => frequencies[i] > 0);
    const answer = askMax ? Math.max(...present) : Math.min(...present);
    const answerFreq = frequencies[values.indexOf(answer)];
    const zeroValues = values.filter((_, i) => frequencies[i] === 0);
    const word = askMax ? 'maximum' : 'minimum';
    const extreme = askMax ? 'greatest' : 'least';

    const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
      <thead>
        <tr>
          <th style="${cell}">Value</th>
          <th style="${cell}">Frequency</th>
        </tr>
      </thead>
      <tbody>
        ${values.map((val, i) => `
        <tr>
          <td style="${cell}">${val}</td>
          <td style="${cell}">${frequencies[i]}</td>
        </tr>`).join('')}
      </tbody>
    </table>`;

    let zeroSentence = '';
    if (zeroValues.length === 1) {
      zeroSentence = ` The value $${zeroValues[0]}$ has a frequency of $0$, so it does not appear in the data set at all.`;
    } else if (zeroValues.length === 2) {
      zeroSentence = ` The values $${zeroValues[0]}$ and $${zeroValues[1]}$ each have a frequency of $0$, so they do not appear in the data set at all.`;
    }

    return {
      questionText: `The table shows the frequency of each value in a data set. What is the ${word} value of the data set?`,
      figureCode: tableCode,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. The frequency of a value is the number of times that value appears in the data set, and the ${word} is the ${extreme} value that appears.${zeroSentence} The ${extreme} value with a frequency greater than $0$ is $${answer}$, which appears $${answerFreq}$ ${answerFreq === 1 ? 'time' : 'times'}. Therefore, the ${word} value of the data set is $${answer}$. The ${word} depends only on the values themselves, not on which value appears most or least often.`
    };
  }
};
