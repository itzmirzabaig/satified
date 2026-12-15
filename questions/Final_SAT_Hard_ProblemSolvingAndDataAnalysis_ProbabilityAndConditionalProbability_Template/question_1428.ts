import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1428
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: Group totals per group, three age bands that sum by column
 * - Difficulty factors: Conditional probability, identifying correct sub-population, fraction simplification
 * - Distractor patterns: A: wrong numerator (0-9 count), B: correct, C: only 10-19 in numerator, D: wrong (grand-total) denominator
 * - Constraints: Equal totals per group; every age column sums to the group total; all four options distinct by value
 * - Question type: Table -> Multiple choice (fractions)
 * - Figure generation: HTML table with age distribution
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const frac = (n: number, d: number): string => {
  const g = gcd(Math.abs(n), Math.abs(d)) || 1;
  return `\\frac{${n / g}}{${d / g}}`;
};

export const generator_1428 = {
  metadata: {
    id: "1428",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Draw a consistent table AND four value-distinct options, with a bounded retry.
    let totalPerGroup = 30;
    let groupA_0_9 = 5, groupA_10_19 = 17, groupA_20_plus = 8;
    let groupB_0_9 = 6, groupB_10_19 = 13, groupB_20_plus = 11;
    let groupC_0_9 = 19, groupC_10_19 = 0, groupC_20_plus = 11;
    // Fixed: always asked about Group A; table and text used hyphen ranges (0-9, 10-19, 20+);
    // the explanation had + outside math, printed 5/14 = 5/14 style repeats, used line
    // breaks, and the reasons ("results from ...") named no values. Now the group is drawn,
    // ranges read "0 to 9", "10 to 19", "20 or older", and each reason starts with its value.
    let target: 'A' | 'B' | 'C' = 'A';
    let row09 = 5, row1019 = 17, row20 = 8;

    let built = false;
    let outer = 0;
    while (!built && outer < 50) {
      outer++;

      // --- inner search for a column-consistent table (bounded) ---
      let valid = false;
      let attempts = 0;
      let T = 30, a09 = 5, a1019 = 17, a20 = 8;
      let b09 = 6, b1019 = 13, b20 = 11;
      let c09 = 19, c1019 = 0, c20 = 11;
      while (!valid && attempts < 100) {
        attempts++;
        T = getRandomInt(25, 35);
        a09 = getRandomInt(3, 8);
        a1019 = getRandomInt(12, 20);
        a20 = T - a09 - a1019;
        if (a20 < 3 || a20 > 12) continue;

        b09 = getRandomInt(4, 10);
        b1019 = getRandomInt(5, 15);
        b20 = T - b09 - b1019;
        if (b1019 < 3 || b20 < 3) continue;

        // Each column must sum to the group total T.
        c09 = T - a09 - b09;
        c1019 = T - a1019 - b1019;
        c20 = T - a20 - b20;
        if (c09 < 2 || c1019 < 2 || c20 < 2) continue; // at least 2, so reasons never say "the 1 ... participants"
        if (c09 + c1019 + c20 !== T) continue;

        valid = true;
      }
      if (!valid) continue; // re-draw the whole thing

      // --- candidate options for this table (for the target group) ---
      const tg = (['A', 'B', 'C'] as const)[getRandomInt(0, 2)];
      const r09 = tg === 'A' ? a09 : tg === 'B' ? b09 : c09;
      const r1019 = tg === 'A' ? a1019 : tg === 'B' ? b1019 : c1019;
      const r20 = tg === 'A' ? a20 : tg === 'B' ? b20 : c20;
      const gA = r1019 + r20;      // target group, at least 10 years old
      const t10 = 2 * T;           // participants at least 10 years old (two columns)
      const grand = 3 * T;         // all participants

      const correctVal = gA / t10;
      const dAVal = r09 / t10;     // wrong numerator: uses the 0 to 9 count
      const dCVal = r1019 / t10;   // numerator omits the 20 or older group
      const dDVal = gA / grand;    // wrong denominator: divides by the whole population

      // Reject unless all four are distinct by value (what the grader compares).
      const vals = [correctVal, dAVal, dCVal, dDVal];
      let dup = false;
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          if (Math.abs(vals[i] - vals[j]) < 1e-9) dup = true;
        }
      }
      if (dup) continue; // re-draw

      // commit
      totalPerGroup = T;
      groupA_0_9 = a09; groupA_10_19 = a1019; groupA_20_plus = a20;
      groupB_0_9 = b09; groupB_10_19 = b1019; groupB_20_plus = b20;
      groupC_0_9 = c09; groupC_10_19 = c1019; groupC_20_plus = c20;
      target = tg; row09 = r09; row1019 = r1019; row20 = r20;
      built = true;
    }
    // If the loop exhausted (does not happen for the seeded draws), the
    // deterministic fallback above is already column-consistent and
    // yields four distinct option values (5/12, 1/12, 17/60, 5/18).

    const groupA_atLeast10 = row1019 + row20;
    const total_atLeast10 = 2 * totalPerGroup;
    const grandTotal = 3 * totalPerGroup;

    // "\frac{n}{d}" or "\frac{n}{d} = \frac{n'}{d'}" when the fraction reduces
    const fr2 = (n: number, d: number): string =>
      gcd(n, d) > 1 ? `\\frac{${n}}{${d}} = ${frac(n, d)}` : `\\frac{${n}}{${d}}`;

    const correctAnswerText = frac(groupA_atLeast10, total_atLeast10);

    const optionsData = [
      {
        text: frac(row09, total_atLeast10),
        isCorrect: false,
        reason: `$${fr2(row09, total_atLeast10)}$ uses the ${row09} Group ${target} participants who are 0 to 9 years old as the numerator instead of the ${groupA_atLeast10} who are at least 10 years old`
      },
      { text: correctAnswerText, isCorrect: true, reason: '' },
      {
        text: frac(row1019, total_atLeast10),
        isCorrect: false,
        reason: `$${fr2(row1019, total_atLeast10)}$ counts only the ${row1019} Group ${target} participants who are 10 to 19 years old and leaves out the ${row20} who are 20 years or older`
      },
      {
        text: frac(groupA_atLeast10, grandTotal),
        isCorrect: false,
        reason: `$${fr2(groupA_atLeast10, grandTotal)}$ divides by all ${grandTotal} participants instead of only the ${total_atLeast10} who are at least 10 years old`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const tableCode = `<table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent; width: 100%; max-width: 560px;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Group</th>
      <th style="border: 1px solid currentColor; padding: 8px;">0 to 9 years</th>
      <th style="border: 1px solid currentColor; padding: 8px;">10 to 19 years</th>
      <th style="border: 1px solid currentColor; padding: 8px;">20 years or older</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px;">Group A</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${groupA_0_9}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${groupA_10_19}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${groupA_20_plus}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${totalPerGroup}</td>
    </tr>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px;">Group B</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${groupB_0_9}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${groupB_10_19}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${groupB_20_plus}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${totalPerGroup}</td>
    </tr>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px;">Group C</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${groupC_0_9}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${groupC_10_19}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${groupC_20_plus}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${totalPerGroup}</td>
    </tr>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px;">Total</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${totalPerGroup}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${totalPerGroup}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${totalPerGroup}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${grandTotal}</td>
    </tr>
  </tbody>
</table>`;

    return {
      questionText: `The table shows the distribution of participants across three groups by age. One of these participants will be selected at random. What is the probability of selecting a participant from Group ${target}, given that the participant is at least 10 years of age?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswerText,
      explanation: `Choice ${correctLetter} is correct. The participants at least 10 years old are in the "10 to 19 years" and "20 years or older" columns, each of which totals ${totalPerGroup}, so there are $${totalPerGroup} + ${totalPerGroup} = ${total_atLeast10}$ such participants. Of these, $${row1019} + ${row20} = ${groupA_atLeast10}$ are in Group ${target}. So the probability is $${fr2(groupA_atLeast10, total_atLeast10)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
