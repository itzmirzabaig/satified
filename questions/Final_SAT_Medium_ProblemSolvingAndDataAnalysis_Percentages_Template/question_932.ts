import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 932
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [percentage: 80% (high percentage), faulty items: 88 (double-digit), total: 110]
 * - Difficulty factors: [Solving percent equation for the whole given the part]
 * - Distractor patterns: [N/A - fill in blank, but common errors: wrong equation setup, divide by wrong value]
 * - Constraints: [Part/whole relationship: part = percent * whole]
 * - Question type: [Text→Fill-in-the-blank]
 * - Figure generation: [No figure - conceptual question]
 *
 * FIXED (random backslashes in the stem and explanation):
 * - The explanation used MathJax-style \\( ... \\) inline delimiters, but
 *   this renderer speaks KaTeX-style $ ... $ (the convention of every
 *   working file) — so the delimiter fragments and the \frac commands
 *   inside them displayed literally. All math is converted to $ ... $  *   segments with two-backslash commands inside.
 * - The stem's ${percent}\\% was a literal backslash+percent in plain prose
 *   ("80\%") — now a plain % per the house rule (Q454/Q1225/Q1229/Q1239/
 *   Q1400/Q1410/Q1416/Q1421). The explanation's percents get the same
 *   treatment. No question logic changed.
 */

export const generator_932 = {
  metadata: {
    id: "932",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  // Review fix: before, numbers of 1,000 or more inside math had no comma
  // ("70x = 6300"), the percent was always 60, 70, 80 or 90 (a sample where
  // most items are faulty), and only multiples of 10 were used. Now the
  // percent is a believable share (4% to 25%), the total is any whole number
  // that makes the faulty count exact, and large numbers in math use {,}.
  // Percents stay plain % in prose, as elsewhere in this file's history.
  generate: (): QuestionData => {
    const fmt = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => fmt(n).replace(/,/g, '{,}');

    // Pick the percent first, then a total that is a multiple of
    // 100 / gcd(percent, 100), so every percent is equally likely and the
    // faulty count is always a whole number.
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    let percent = 0, totalItems = 0, faultyItems = 0;
    for (let attempt = 0; attempt < 1000; attempt++) {
      percent = getRandomElement([4, 5, 6, 8, 10, 12, 15, 16, 18, 20, 24, 25]);
      const step = 100 / gcd(percent, 100);
      totalItems = step * getRandomInt(Math.ceil(40 / step), Math.floor(600 / step));
      faultyItems = (percent * totalItems) / 100;
      if (faultyItems < 6) continue;
      break;
    }
    const correctAnswer = totalItems.toString();

    return {
      questionText: `In a sample of items from a factory, ${percent}% of the items are faulty. There are ${faultyItems} faulty items in the sample. How many items in total are in the sample?`,
      figureCode: null,
      options: [],
      correctAnswer,
      explanation: `The correct answer is ${totalItems}. Let $x$ represent the total number of items in the sample. It's given that ${percent}% of the items are faulty and that there are ${faultyItems} faulty items, so ${percent}% of $x$ is ${faultyItems}. Since ${percent}% can be rewritten as $\\frac{${percent}}{100}$, it follows that $\\frac{${percent}}{100}x = ${faultyItems}$. Multiplying both sides of this equation by 100 yields $${percent}x = ${tex(faultyItems * 100)}$. Dividing both sides of this equation by ${percent} yields $x = ${totalItems}$. Therefore, there are ${totalItems} items in total in the sample.`
    };
  }
};
