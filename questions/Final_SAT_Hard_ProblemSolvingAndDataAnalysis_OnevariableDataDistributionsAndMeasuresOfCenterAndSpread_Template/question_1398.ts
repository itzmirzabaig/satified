import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1398
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [employee ranges 2-31, frequencies 2-7, total 17 restaurants]
 * - Difficulty factors: [Finding median in grouped data, understanding median position in frequency distribution]
 * - Distractor patterns: [Student may pick middle of overall range or calculate mean instead]
 * - Constraints: [Median is 9th value when sorted, must determine which range contains it]
 * - Question type: [Table→Multiple Choice Text]
 */

export const generator_1398 = {
  metadata: {
    id: "1398",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Fixed: for an even number of restaurants (18) the explanation called the median the
    // 10th value instead of the mean of the 9th and 10th; ordinals were built as N + "th"
    // ("21th", "22th"); the stem read "The table shown summarizes"; the wrong choices shared one
    // generic sentence. Now an even total is used only when both middle values fall in the same
    // interval, ordinals are correct, and each wrong choice names the positions its interval
    // holds (and the slip: middle row of the table, or the interval with the most restaurants).
    const ord = (n: number) => {
      const t = n % 100;
      if (t >= 11 && t <= 13) return `${n}th`;
      return `${n}${({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] || 'th'}`;
    };

    let start = 0, size = 0, freqs: number[] = [], total = 0, medIdx = 0;
    let positions: number[] = [];
    const idxOf = (pos: number) => {
      let c = 0;
      for (let i = 0; i < freqs.length; i++) { c += freqs[i]; if (c >= pos) return i; }
      return freqs.length - 1;
    };
    for (let tries = 0; tries < 500; tries++) {
      start = getRandomInt(1, 5);
      size = getRandomInt(5, 8);
      freqs = [getRandomInt(1, 4), getRandomInt(1, 6), getRandomInt(1, 7), getRandomInt(1, 9), getRandomInt(1, 5)];
      total = freqs.reduce((a, b) => a + b, 0);
      positions = total % 2 === 1 ? [(total + 1) / 2] : [total / 2, total / 2 + 1];
      const idxs = positions.map(idxOf);
      if (idxs.length === 2 && idxs[0] !== idxs[1]) continue;
      medIdx = idxs[0];
      break;
    }

    const lo = (i: number) => start + i * size;
    const hi = (i: number) => start + (i + 1) * size - 1;
    const label = (i: number) => `${lo(i)} to ${hi(i)}`;
    const mid = (i: number) => lo(i) + Math.floor((hi(i) - lo(i)) / 2);
    const before = (i: number) => freqs.slice(0, i).reduce((a, b) => a + b, 0);

    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Number of employees</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Number of restaurants</th>
    </tr>
  </thead>
  <tbody>
    ${freqs.map((f, i) => `
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${label(i)}</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${f}</td>
    </tr>`).join('')}
  </tbody>
</table>`;

    // Wrong choices: midpoints of three other intervals, preferring the middle row of the table
    // and the interval with the most restaurants, the two intervals students pick by mistake.
    const maxF = Math.max(...freqs);
    const modal = freqs.indexOf(maxF);
    const preferred = [2, modal].filter((i, k, a) => i !== medIdx && a.indexOf(i) === k);
    const rest = shuffle([0, 1, 2, 3, 4].filter(i => i !== medIdx && !preferred.includes(i)));
    const wrongIdx = [...preferred, ...rest].slice(0, 3);

    const reasonFor = (i: number) => {
      const a = before(i) + 1, b = before(i) + freqs[i];
      const holds = a === b ? `holds only the ${ord(a)} value` : `holds the ${ord(a)} ${b === a + 1 ? 'and' : 'through'} ${ord(b)} values`;
      let slip = '';
      if (i === 2) slip = `; it is the middle row of the table, but the rows do not hold equal numbers of restaurants`;
      else if (i === modal && freqs.filter(f => f === maxF).length === 1) slip = `; that interval has the most restaurants, but the median depends on position, not on the largest count`;
      return `${mid(i)} lies in the ${label(i)} interval, which ${holds} in order${slip}`;
    };

    const optionsData = [
      { text: String(mid(medIdx)), isCorrect: true, reason: '' },
      ...wrongIdx.map(i => ({ text: String(mid(i)), isCorrect: false, reason: reasonFor(i) }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const medianWhere = positions.length === 1
      ? `There are ${total} restaurants, an odd number, so the median is the ${ord(positions[0])} value when the numbers of employees are listed from least to greatest.`
      : `There are ${total} restaurants, an even number, so the median is the mean of the ${ord(positions[0])} and ${ord(positions[1])} values when the numbers of employees are listed from least to greatest.`;
    const b = before(medIdx);
    const beforeText = medIdx === 0
      ? `The ${label(0)} interval holds the 1st ${freqs[0] === 2 ? 'and' : 'through'} ${ord(freqs[0])} values`
      : `${medIdx === 1 ? `The ${label(0)} interval holds ${b}` : `The intervals below ${lo(medIdx)} hold $${freqs.slice(0, medIdx).join(' + ')} = ${b}$`} restaurant${b === 1 ? '' : 's'}, so the ${label(medIdx)} interval holds ${freqs[medIdx] === 1 ? `only the ${ord(b + 1)} value` : `the ${ord(b + 1)} ${freqs[medIdx] === 2 ? 'and' : 'through'} ${ord(b + freqs[medIdx])} values`}`;
    const posText = positions.length === 1 ? `the ${ord(positions[0])} value` : `both the ${ord(positions[0])} and ${ord(positions[1])} values`;

    return {
      questionText: "The table summarizes the number of employees at each of the restaurants in a town. Which of the following could be the median number of employees for the restaurants in this town?",
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${medianWhere} ${beforeText}. Therefore ${posText} lie${positions.length === 1 ? 's' : ''} in the ${label(medIdx)} interval, so the median is a number from ${lo(medIdx)} to ${hi(medIdx)}. Of the choices, only ${mid(medIdx)} is in that interval. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
