import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1381
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [values 1-5, frequencies in ratio 1:2:3:2:1 with parameter a]
 * - Difficulty factors: [Symmetry recognition, understanding that symmetric distributions have mean=median]
 * - Distractor patterns: [Student may try to calculate with 'a' instead of recognizing symmetry]
 * - Constraints: [Distribution is symmetric around value 3, so mean and median both equal 3]
 * - Question type: [Table→Multiple Choice Text]
 */

/*
 * Fixed: the stem said "where a is a positive integer" but the table showed plain numbers and no a
 * at all, it said "frequency distribution above", the answer was always 0 with fixed choices
 * 0, 1, 2, 3 that had no reasons, and the explanation used plain text math.
 * Now the frequencies really are multiples of a (k1 a, k2 a, ...), drawn at random so the
 * distribution is skewed and the answer changes each draw. Because every frequency is a multiple
 * of a, a cancels from the mean, and with an odd total multiplier K the median bin does not
 * depend on a either, so the answer is a fixed number. Wrong choices are real slips: taking the
 * middle row of the table as the median, forgetting to subtract the median, and subtracting in
 * the reverse order.
 */

type Frac = { n: number; d: number };
const gcd = (x: number, y: number): number => (y === 0 ? Math.abs(x) : gcd(y, x % y));
const frac = (n: number, d: number): Frac => {
  const g = gcd(n, d) || 1;
  const s = d < 0 ? -1 : 1;
  return { n: (s * n) / g, d: (s * d) / g };
};
const tex = (f: Frac): string => {
  if (f.d === 1) return `${f.n}`;
  return f.n < 0 ? `-\\frac{${-f.n}}{${f.d}}` : `\\frac{${f.n}}{${f.d}}`;
};
const key = (f: Frac): string => `${f.n}/${f.d}`;
const coef = (k: number): string => (k === 1 ? 'a' : `${k}a`);

export const generator_1381 = {
  metadata: {
    id: "1381",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    let values: number[] = [];
    let ks: number[] = [];
    let K = 0, S = 0, medIdx = 0;
    let diff: Frac = { n: 0, d: 1 }, meanF: Frac = { n: 0, d: 1 }, midSlip: Frac = { n: 0, d: 1 }, rev: Frac = { n: 0, d: 1 };
    for (;;) {
      // STEP 1: values in equal steps and frequency multipliers k_i (frequency k_i times a)
      const start = getRandomInt(1, 4);
      const step = getRandomInt(1, 3);
      values = [0, 1, 2, 3, 4].map(i => start + i * step);
      ks = values.map(() => getRandomInt(1, 6));
      K = ks.reduce((p, q) => p + q, 0);
      if (K % 2 === 0) continue; // odd K: the median bin is the same for every a
      S = values.reduce((acc, v, i) => acc + v * ks[i], 0);
      // median bin: first bin whose cumulative multiplier passes K/2
      let cum = 0;
      medIdx = -1;
      for (let i = 0; i < 5; i++) { cum += ks[i]; if (2 * cum > K) { medIdx = i; break; } }
      const med = values[medIdx];
      if (medIdx === 2) continue; // median must differ from the middle row so that slip is distinct
      if (S <= K * med) continue; // the mean must be greater than the median
      diff = frac(S - K * med, K);
      if (diff.d > 12) continue;
      meanF = frac(S, K);
      midSlip = frac(S - K * values[2], K); // mean minus the middle row value
      rev = frac(K * med - S, K); // median minus mean
      const keys = new Set([key(diff), key(meanF), key(midSlip), key(rev)]);
      if (keys.size === 4) break;
    }
    const med = values[medIdx];

    // STEP 2: Build table HTML (frequencies now written in terms of a)
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Value</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Frequency</th>
    </tr>
  </thead>
  <tbody>
    ${values.map((v, i) => `
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${v}</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">$${coef(ks[i])}$</td>
    </tr>`).join('')}
  </tbody>
</table>`;

    // STEP 3: Options with reasons
    const optionsData = [
      { text: `$${tex(diff)}$`, isCorrect: true, reason: "" },
      { text: `$${tex(midSlip)}$`, isCorrect: false, reason: `$${tex(midSlip)}$ is the mean minus ${values[2]}, the value in the middle row of the table, but the median depends on the frequencies, and the middle value of the data set is ${med}` },
      { text: `$${tex(meanF)}$`, isCorrect: false, reason: `$${tex(meanF)}$ is the mean itself; the median, ${med}, still has to be subtracted from it` },
      { text: `$${tex(rev)}$`, isCorrect: false, reason: `$${tex(rev)}$ is the median minus the mean, which subtracts in the reverse order` }
    ];

    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 5: Explanation
    const sumTerms = ks.map(k => coef(k)).join(' + ');
    const prodTerms = values.map((v, i) => `${v}(${coef(ks[i])})`).join(' + ');
    const before = ks.slice(0, medIdx).reduce((p, q) => p + q, 0);
    const through = before + ks[medIdx];
    const halfText = `\\frac{${K}a}{2}`;
    const medianSentence = medIdx === 0
      ? `The $${coef(ks[0])}$ smallest values are all ${values[0]}, and $${coef(ks[0])} > ${halfText}$, so the middle of the ordered data falls among them and the median is ${med} for every positive integer $a$.`
      : `There are $${coef(before)}$ values less than ${med} and $${coef(through)}$ values less than or equal to ${med}. Since $${coef(before)} < ${halfText} < ${coef(through)}$, the middle of the ordered data falls among the values equal to ${med}, so the median is ${med} for every positive integer $a$.`;
    const explanation = `Choice ${correctLetter} is correct. Every frequency is a multiple of $a$, so the data set has $${sumTerms} = ${K}a$ values, and their sum is $${prodTerms} = ${S}a$. The mean is $\\frac{${S}a}{${K}a} = ${tex(meanF)}$. ${medianSentence} Therefore, the mean is greater than the median by $${tex(meanF)} - ${med} = ${tex(diff)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: "The frequency distribution in the table summarizes a set of data, where $a$ is a positive integer. How much greater is the mean of the set of data than the median?",
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
