import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 939
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Group A: 375, Group C: 690, result: 184%]
 * - Difficulty factors: [Finding what percent one number is of another, large numbers]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [p = (C / A) * 100]
 * - Question type: [Text with Table→Fill-in-the-blank]
 * - Figure generation: [HTML Table]
 *
 * FIXED (site Q1410 review): WRONG ANSWER. Group C was rounded from a random
 * percent and the answer was then rounded again, so the key was often not
 * exact (250 and 583 gave "233" although 583 = 2.5p means p = 233.2). Numbers
 * of 1,000 or more were also printed without commas in the explanation, and
 * it always asked about C as a percent of A. Now the base and p are drawn so
 * that base times p over 100 is a whole number, the two groups asked about
 * vary (and p can be below or above 100), and the math uses {,} commas.
 */

export const generator_939 = {
  metadata: {
    id: "939",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate table data so that the answer is exact by construction:
    // base * p / 100 must be a whole number.
    const letters = shuffle(['A', 'B', 'C', 'D']);
    const baseLetter = letters[0];
    const otherLetter = letters[1];
    const larger = Math.random() < 0.6; // other group larger (p > 100) or smaller (p < 100)
    let baseVal = 0, p = 0;
    do {
      baseVal = getRandomInt(8, 20) * 25;               // 200 to 500
      p = larger ? getRandomInt(120, 250) : getRandomInt(30, 90);
    } while ((baseVal * p) % 100 !== 0 || p === 100);
    const otherVal = (baseVal * p) / 100;

    const values: Record<string, number> = {};
    values[baseLetter] = baseVal;
    values[otherLetter] = otherVal;
    for (const L of letters.slice(2)) values[L] = getRandomInt(30, 100);
    const total = Object.values(values).reduce((a, b) => a + b, 0);

    const fmt = (n: number) => n.toLocaleString('en-US');
    const m = (n: number) => fmt(n).replace(/,/g, '{,}');
    const coef = String(baseVal / 100); // 2.5, 3.75

    const correctAnswer = p.toString();

    // STEP 2: Build table HTML
    const cell = 'border: 1px solid currentColor; padding: 8px 16px;';
    const rows = ['A', 'B', 'C', 'D'].map(L => `    <tr>
      <td style="${cell}">${L}</td>
      <td style="${cell} text-align: center;">${fmt(values[L])}</td>
    </tr>`).join('\n');
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto; font-family: serif;">
  <thead>
    <tr style="border-bottom: 2px solid currentColor;">
      <th style="${cell} text-align: left;">Group</th>
      <th style="${cell} text-align: center;">Number of objects</th>
    </tr>
  </thead>
  <tbody>
${rows}
    <tr style="border-top: 2px solid currentColor;">
      <td style="${cell} font-weight: bold;">Total</td>
      <td style="${cell} text-align: center; font-weight: bold;">${fmt(total)}</td>
    </tr>
  </tbody>
</table>`;

    // STEP 3: Return question data
    return {
      questionText: `The table summarizes the number of objects in each group. The number of objects in group ${otherLetter} is $p\\%$ of the number of objects in group ${baseLetter}. What is the value of $p$?`,
      figureCode: tableCode,
      options: [],
      correctAnswer: correctAnswer,
      explanation: `The correct answer is ${correctAnswer}. The table shows ${fmt(baseVal)} objects in group ${baseLetter} and ${fmt(otherVal)} objects in group ${otherLetter}. Since the number in group ${otherLetter} is $p\\%$ of the number in group ${baseLetter}, it follows that $${m(otherVal)} = \\frac{p}{100}(${m(baseVal)})$, or $${m(otherVal)} = ${coef}p$. Dividing both sides of this equation by ${coef} gives $p = ${p}$.`
    };
  }
};
