import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1392
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [7 consecutive scores starting at 1-4, frequencies for groups A and B]
 * - Difficulty factors: [Finding medians from a frequency table, finding the difference]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [Odd totals so each median is one score; median of B greater than median of A]
 * - Question type: [Table -> Fill in the blank]
 */

export const generator_1392 = {
  metadata: {
    id: "1392",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Score values
    const minScore = getRandomInt(1, 4);
    const scores = Array.from({ length: 7 }, (_, i) => minScore + i);

    // STEP 2: Frequencies for groups A and B.
    // Review fix: frequencies were drawn independently and kept only when group A totaled exactly 9
    // and group B exactly 11, which failed about 70 percent of the time, so most draws showed the
    // same fallback table with answer 2. The explanation also wrote every position with "th" and
    // used a plain text minus sign. Now each group's odd total (A: 9 to 15, B: 11 to 17) is spread
    // over the scores directly, redrawn until B's median is greater, and the explanation counts up
    // to each median with correct ordinals and math for the subtraction.
    const ordinal = (k: number): string => {
      const t = k % 100;
      if (t >= 11 && t <= 13) return `${k}th`;
      const u = k % 10;
      return `${k}${u === 1 ? 'st' : u === 2 ? 'nd' : u === 3 ? 'rd' : 'th'}`;
    };
    const spread = (total: number, shift: number): number[] => {
      // weights favor the middle scores, shifted up for group B
      const w = scores.map((_, i) => Math.max(0.3, 3 - Math.abs(i - 3 - shift)));
      const sumW = w.reduce((a, b) => a + b, 0);
      const f = scores.map(() => 0);
      for (let k = 0; k < total; k++) {
        let r = Math.random() * sumW;
        let i = 0;
        while (r > w[i] && i < w.length - 1) { r -= w[i]; i++; }
        f[i]++;
      }
      return f;
    };
    const medianOf = (f: number[], total: number): { value: number; idx: number } => {
      const pos = (total + 1) / 2;
      let cum = 0;
      for (let i = 0; i < f.length; i++) {
        cum += f[i];
        if (cum >= pos) return { value: scores[i], idx: i };
      }
      return { value: scores[scores.length - 1], idx: scores.length - 1 };
    };

    let freqA: number[] = [];
    let freqB: number[] = [];
    let totalA = 9;
    let totalB = 11;
    let mA = { value: 0, idx: 0 };
    let mB = { value: 0, idx: 0 };
    for (let attempts = 0; attempts < 500; attempts++) {
      totalA = 2 * getRandomInt(4, 7) + 1;
      totalB = 2 * getRandomInt(5, 8) + 1;
      freqA = spread(totalA, getRandomInt(-1, 0));
      freqB = spread(totalB, getRandomInt(0, 1));
      mA = medianOf(freqA, totalA);
      mB = medianOf(freqB, totalB);
      if (mB.value > mA.value) break;
    }
    if (!(mB.value > mA.value)) {
      freqA = [0, 2, 3, 2, 1, 1, 0]; // 9 values, 5th is minScore + 2
      freqB = [0, 0, 2, 3, 3, 2, 1]; // 11 values, 6th is minScore + 4
      totalA = 9;
      totalB = 11;
      mA = medianOf(freqA, totalA);
      mB = medianOf(freqB, totalB);
    }
    const medianA = mA.value;
    const medianB = mB.value;
    const difference = medianB - medianA;

    const countUp = (f: number[], total: number, m: { value: number; idx: number }, name: string): string => {
      const below = f.slice(0, m.idx).reduce((a, b) => a + b, 0);
      const upTo = below + f[m.idx];
      const pos = (total + 1) / 2;
      const belowText = below === 0 ? 'no scores are' : below === 1 ? 'there is 1 score' : `there are ${below} scores`;
      return `Group ${name} has $${f.filter(x => x > 0).join(' + ')} = ${total}$ scores, so its median is the ${ordinal(pos)} score in order. Counting up from the lowest score, ${belowText} less than ${m.value} and ${upTo} scores are ${m.value} or less, so the ${ordinal(pos)} score is ${m.value}.`;
    };

    // STEP 3: Table
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Score</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Group A</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Group B</th>
    </tr>
  </thead>
  <tbody>
    ${scores.map((s, i) => `
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${s}</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${freqA[i]}</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${freqB[i]}</td>
    </tr>`).join('')}
  </tbody>
</table>`;

    return {
      questionText: "The table shows the frequency distribution of scores for group A and group B. The median of group B is how much greater than the median of group A?",
      figureCode: tableCode,
      options: [],
      correctAnswer: difference.toString(),
      explanation: `The correct answer is ${difference}. ${countUp(freqA, totalA, mA, 'A')} ${countUp(freqB, totalB, mB, 'B')} So the median of group B is $${medianB} - ${medianA} = ${difference}$ greater than the median of group A.`
    };
  }
};
