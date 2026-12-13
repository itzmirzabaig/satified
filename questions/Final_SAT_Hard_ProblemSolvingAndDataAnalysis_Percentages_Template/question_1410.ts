import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1410
 *
 * ANALYSIS:
 *   a = (P1/100)(b + c), b = (P2/100)c, so c = (100/P2)b and
 *   a/b = (P1/100)(100 + P2)/P2, so a is P1(100 + P2)/P2 percent of b.
 *
 * FIXED (review of site question 944):
 * - The answer was Math.round of a value that was usually not a whole number, and the
 *   stem had to add "(Round to the nearest whole number if necessary.)". Now P1 is a
 *   multiple of 100 and P2 is redrawn until P1(100 + P2)/P2 is a whole number, so the
 *   answer is exact.
 * - The explanation was a markdown numbered list (**bold**, "1." lines) that rendered as
 *   one italic math block, and the three wrong choices had no reasons. Two of them (the
 *   answer divided by 100, and P1 + P2) were not real slips. Now the explanation is plain
 *   sentences, and the wrong choices are real slips with reasons: the percent of c, the
 *   percent of b + c (P1 itself), and leaving b out of the sum.
 * - Percents of 1,000 or more were printed without commas (2000%).
 * - Percent signs stay outside math delimiters (house rule for this file).
 */
export const generator_1410 = {
  metadata: {
    id: "1410",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const fmt = (n: number): string => n.toLocaleString('en-US');
    const fmtMath = (n: number): string => fmt(n).replace(/,/g, '{,}');
    // numerator / 100 written exactly (at most 2 decimal places), trailing zeros dropped
    const hundredths = (numerator: number): string => {
      const s = String(numerator).padStart(3, '0');
      const intPart = Number(s.slice(0, -2)).toLocaleString('en-US').replace(/,/g, '{,}');
      const frac = s.slice(-2).replace(/0+$/, '');
      return frac ? `${intPart}.${frac}` : intPart;
    };

    // STEP 1: Percentages, redrawn until every value is a whole percent.
    let k = 0, P2 = 0;
    do {
      k = getRandomInt(15, 25);          // a is (100k)% of b + c, so a = k(b + c)
      P2 = getRandomInt(50, 90);         // b is P2% of c
    } while ((10000 * k) % P2 !== 0);
    const P1 = 100 * k;

    // STEP 2: Answer and slips (all whole percents; provably distinct for P2 in 50..90).
    const correctPct = P1 + (10000 * k) / P2;   // a as a percent of b
    const pctOfC = k * (100 + P2);              // a as a percent of c
    const pctOfSum = P1;                        // a as a percent of b + c
    const leftOutB = (10000 * k) / P2;          // a = k c (b left out of the sum), as a percent of b

    const optionsData = [
      { text: `${fmt(correctPct)}%`, isCorrect: true, reason: '' },
      { text: `${fmt(pctOfC)}%`, isCorrect: false, reason: `${fmt(pctOfC)}% is the percent of $c$ that $a$ is, since $a = ${k}\\left(\\frac{${P2}}{100}c + c\\right) = ${hundredths(pctOfC)}c$, but the question asks for the percent of $b$` },
      { text: `${fmt(pctOfSum)}%`, isCorrect: false, reason: `${fmt(pctOfSum)}% is the percent of the sum $b + c$ that $a$ is, not the percent of $b$ alone` },
      { text: `${fmt(leftOutB)}%`, isCorrect: false, reason: `${fmt(leftOutB)}% results from leaving $b$ out of the sum and treating $a$ as ${fmt(P1)}% of $c$ alone, which gives $a = ${k}c$ and $\\frac{a}{b} = \\frac{${k}}{${hundredths(P2)}} = ${hundredths(leftOutB)}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The positive number $a$ is ${fmt(P1)}% of the sum of the positive numbers $b$ and $c$, and $b$ is ${P2}% of $c$. What percent of $b$ is $a$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $b$ is ${P2}% of $c$, $b = \\frac{${P2}}{100}c$, so $c = \\frac{100}{${P2}}b$. Then $b + c = b + \\frac{100}{${P2}}b = \\frac{${100 + P2}}{${P2}}b$. Since $a$ is ${fmt(P1)}% of $b + c$, $a = ${k}(b + c) = ${k} \\cdot \\frac{${100 + P2}}{${P2}}b = ${hundredths(correctPct)}b$. Therefore, $a$ is ${hundredths(correctPct).replace('{,}', ',')} times $b$, which is ${fmt(correctPct)}% of $b$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
