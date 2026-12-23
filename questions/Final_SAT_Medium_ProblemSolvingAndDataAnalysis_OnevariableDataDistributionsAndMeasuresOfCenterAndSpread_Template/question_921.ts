import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 921
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [9 consecutive integers]
 * - Difficulty factors: [Algebraic proof that mean=median for consecutive integers]
 * - Distractor patterns: [Non-zero differences based on miscalculation]
 * - Constraints: [For consecutive integers, mean always equals median]
 * - Question type: [Text→Fill in the blank]
 * - Figure generation: [None]
 */

export const generator_921 = {
  metadata: {
    id: "921",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // FIXED: before, the explanation wrote \\frac with a doubled backslash, so
    // the page showed the letters "frac" instead of fractions, and every draw
    // had nine integers and the answer 0. Now the count is 7, 9, or 11, and in
    // half the draws the greatest integer is then increased by a multiple of
    // the count, which raises the mean but not the median (answer = that
    // multiple), so the answer is not always 0. Fractions are typeset.
    const ordinal = (k: number) => {
      const s = k % 100 >= 11 && k % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[k % 10] || 'th';
      return `${k}${s}`;
    };
    const words: Record<number, string> = { 7: 'seven', 9: 'nine', 11: 'eleven' };

    const n = getRandomElement([7, 9, 11]);
    const k = getRandomInt(1, 50);
    const twist = Math.random() < 0.5;
    const t = getRandomInt(1, 4);
    const m = twist ? n * t : 0; // amount added to the greatest integer

    const original = Array.from({ length: n }, (_, i) => k + i);
    const values = [...original];
    if (twist) values[n - 1] += m;

    const sumOriginal = original.reduce((a, b) => a + b, 0);
    const sum = values.reduce((a, b) => a + b, 0);
    const mean = sum / n;                 // integer: sumOriginal / n = k + (n-1)/2, and m/n = t
    const mid = (n + 1) / 2;
    const median = values[mid - 1];       // still the middle value
    const difference = Math.abs(mean - median);

    const last = k + n - 1;
    const stem = twist
      ? `A list consists of the ${words[n]} consecutive integers from ${k} to ${last}. Then the greatest integer in the list is increased by ${m}. If $a$ is the mean and $b$ is the median of the new list, what is the value of $|a - b|$?`
      : `If $a$ is the mean and $b$ is the median of the ${words[n]} consecutive integers from ${k} to ${last}, what is the value of $|a - b|$?`;

    const explanation = twist
      ? `The correct answer is ${difference}. The original integers are ${original.join(', ')}, and their sum is $${sumOriginal}$. Increasing the greatest integer by $${m}$ makes it $${last} + ${m} = ${last + m}$ and makes the sum $${sumOriginal} + ${m} = ${sum}$. So the mean of the new list is $a = \\frac{${sum}}{${n}} = ${mean}$. The changed number is still the greatest, so the order of the list does not change, and the median is still the ${ordinal(mid)} value, $b = ${median}$. Therefore, $|a - b| = |${mean} - ${median}| = ${difference}$. Raising the greatest value pulls the mean up by $\\frac{${m}}{${n}} = ${t}$ but leaves the median where it was.`
      : `The correct answer is 0. The integers are ${original.join(', ')}, and their sum is $${sum}$. So the mean is $a = \\frac{${sum}}{${n}} = ${mean}$. With $${n}$ values in order, the median is the ${ordinal(mid)} value, $b = ${median}$. Therefore, $|a - b| = |${mean} - ${median}| = 0$. Consecutive integers are spread evenly around their middle value, so their mean always equals their median.`;

    return {
      questionText: stem,
      figureCode: null,
      options: [],
      correctAnswer: difference.toString(),
      explanation
    };
  }
};
