import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1390
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [two students, six rocks each, one mass unknown (x), mean difference 0.1–0.3 kg]
 * - Difficulty factors: [Setting up equation from means, solving for the unknown mass]
 * - Distractor patterns: [N/A - fill in the blank]
 * - Constraints: [second student's mean = first student's mean + difference; solve for x]
 * - Question type: [Table→Fill in the blank]
 */

export const generator_1390 = {
  metadata: {
    id: "1390",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Work entirely in integer tenths of a kilogram so x is exact and no
    // floating-point artifacts can reach the student. Divide by 10 only for
    // display. Because the second student's total is forced to the first
    // student's total plus 6 * difference, the stated mean relationship holds
    // EXACTLY for the value of x reported below.
    const mass = (tenths: number): string => `${Math.trunc(tenths / 10)}.${Math.abs(tenths % 10)}`;
    const dec = (tenths: number): string => (tenths % 10 === 0 ? String(tenths / 10) : mass(tenths));

    let firstValues10: number[] = [25, 27, 28, 30, 32, 34];
    let secondOther10: number[] = [28, 30, 31, 33, 35];
    let meanDiff10 = 2;   // 0.2 kg
    let x10 = 36;         // 3.6 kg

    let tries = 0;
    let ready = false;
    while (!ready && tries++ < 50) {
      firstValues10 = Array.from({ length: 6 }, () => getRandomInt(20, 50));   // 2.0–5.0 kg
      secondOther10 = Array.from({ length: 5 }, () => getRandomInt(25, 45));   // 2.5–4.5 kg
      meanDiff10 = getRandomInt(1, 3);                                         // 0.1–0.3 kg

      const firstSum10 = firstValues10.reduce((a, b) => a + b, 0);
      // second student's six masses must total firstSum + 6 * difference.
      const secondSum10 = firstSum10 + 6 * meanDiff10;
      const otherSum10 = secondOther10.reduce((a, b) => a + b, 0);
      x10 = secondSum10 - otherSum10;

      // x must be a realistic single rock mass.
      if (x10 >= 15 && x10 <= 60) ready = true;
    }

    if (!ready) {
      firstValues10 = [25, 27, 28, 30, 32, 34];   // sum 176 -> 17.6
      secondOther10 = [28, 30, 31, 33, 35];        // sum 157 -> 15.7
      meanDiff10 = 2;                              // 0.2 kg
      const firstSum10 = 176;
      x10 = firstSum10 + 6 * meanDiff10 - 157;     // 176 + 12 - 157 = 31 -> 3.1
    }

    const firstSum10 = firstValues10.reduce((a, b) => a + b, 0);
    const otherSum10 = secondOther10.reduce((a, b) => a + b, 0);
    const secondSum10 = firstSum10 + 6 * meanDiff10;

    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Student</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Masses (kilograms)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px;">First student</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${firstValues10.map(mass).join(", ")}</td>
    </tr>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px;">Second student</td>
      <td style="border: 1px solid currentColor; padding: 8px;">x, ${secondOther10.map(mass).join(", ")}</td>
    </tr>
  </tbody>
</table>`;

    return {
      questionText: `Two students each collected six rocks, and the mass of each rock is shown in the table. The mean mass of the second student's rocks is ${dec(meanDiff10)} kilograms greater than the mean mass of the first student's rocks. What is the value of x?`,
      figureCode: tableCode,
      options: [],
      // Review fix: the explanation printed the first mean rounded to the hundredth with "=" (for
      // example 17.3 / 6 shown as 2.88), and its division, multiplication, subtraction and x were
      // plain text. Now the work compares sums in math and never needs the rounded mean.
      correctAnswer: dec(x10),
      explanation: `The correct answer is ${dec(x10)}. The mean of six masses is their sum divided by 6, so if the second student's mean is ${dec(meanDiff10)} kilograms greater, the second student's sum is $6 \\times ${dec(meanDiff10)} = ${dec(6 * meanDiff10)}$ kilograms greater than the first student's sum. The first student's masses sum to $${firstValues10.map(mass).join(' + ')} = ${dec(firstSum10)}$ kilograms, so the second student's masses sum to $${dec(firstSum10)} + ${dec(6 * meanDiff10)} = ${dec(secondSum10)}$ kilograms. The five known masses of the second student sum to $${secondOther10.map(mass).join(' + ')} = ${dec(otherSum10)}$ kilograms, so $x + ${dec(otherSum10)} = ${dec(secondSum10)}$, which gives $x = ${dec(secondSum10)} - ${dec(otherSum10)} = ${dec(x10)}$.`
    };
  }
};
