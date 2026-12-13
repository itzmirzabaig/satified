import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1377
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Sample A percent: 52%, MOE: 4.2%, Sample B percent: 48%, MOE: 1.6%]
 * - Difficulty factors: [Understanding margin of error relationship to sample size, inverse relationship]
 * - Distractor patterns: [A: confuses recording errors with margin of error, B: thinks percent favorability affects MOE, C: reverses sample size relationship]
 * - Constraints: [Sample size is primary factor in MOE calculation, larger sample = smaller MOE]
 * - Question type: [Table→Multiple Choice Text]
 * - Figure generation: [HTML table with randomized percentages and margins of error showing inverse relationship]
 */

export const generator_1377 = {
  metadata: {
    id: "1377",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate sample data with realistic margins of error
    // MOE is inversely related to square root of sample size.
    // Fixed: the second percent was 100 minus the first plus a random offset, so the two
    // percents were often unrelated to each other (or equal, 52% and 52%), which made the
    // "higher percent" choice and its reason false. Now the two percents mirror each other
    // around 50% (like the original 52% and 48%), so p(1 - p) is the same for both and only the
    // sample size can explain the different margins of error. Which sample (A or B) has the
    // larger margin of error is also randomized now; it used to always be A.
    const highPercent = getRandomInt(51, 56);
    const lowPercent = 100 - highPercent;
    const bigMargin = getRandomInt(35, 55) / 10; // 3.5% to 5.5%
    const smallMargin = getRandomInt(12, 25) / 10; // 1.2% to 2.5%

    const big = getRandomElement(["A", "B"]);
    const small = big === "A" ? "B" : "A";
    const rows: Record<string, { pct: number; moe: number }> = {
      [big]: { pct: highPercent, moe: bigMargin },
      [small]: { pct: lowPercent, moe: smallMargin }
    };

    // STEP 2: Create option data with reasoning
    // Fixed: reasons were joined with semicolons and were generic; they now follow
    // "Choice X is incorrect because ..." and name the values.
    const optionsData = [
      {
        text: `Sample ${big} had a smaller number of votes that could not be recorded.`,
        isCorrect: false,
        reason: `the margin of error is computed from the votes that were recorded in the sample, and fewer unrecorded votes would not make the margin of error for sample ${big} larger`
      },
      {
        text: `Sample ${big} had a higher percent of favorable responses.`,
        isCorrect: false,
        reason: `${highPercent}% and ${lowPercent}% are the same distance from 50%, so the percent in favor contributes equally to both margins of error and cannot explain why ${bigMargin.toFixed(1)}% is greater than ${smallMargin.toFixed(1)}%`
      },
      {
        text: `Sample ${big} had a larger sample size.`,
        isCorrect: false,
        reason: `a larger sample size would make the margin of error for sample ${big} smaller, not greater, so this reverses the relationship`
      },
      {
        text: `Sample ${big} had a smaller sample size.`,
        isCorrect: true,
        reason: ""
      }
    ];

    // STEP 3: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 4: Build HTML table (header border used a fixed #333 color; now currentColor)
    const cell = 'style="border: 1px solid currentColor; padding: 10px;"';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto; text-align: center;">
      <thead>
        <tr>
          <th ${cell}>Sample</th>
          <th ${cell}>Percent in favor</th>
          <th ${cell}>Margin of error</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="border: 1px solid currentColor; padding: 10px; font-weight: bold;">A</td>
          <td ${cell}>${rows.A.pct}%</td>
          <td ${cell}>${rows.A.moe.toFixed(1)}%</td>
        </tr>
        <tr>
          <td style="border: 1px solid currentColor; padding: 10px; font-weight: bold;">B</td>
          <td ${cell}>${rows.B.pct}%</td>
          <td ${cell}>${rows.B.moe.toFixed(1)}%</td>
        </tr>
      </tbody>
    </table>`;

    // STEP 5: Build explanation
    const explanation = `Choice ${correctLetter} is correct. Both samples were taken from the same population and their margins of error were calculated with the same method, so the main factor that can make one margin of error larger is the sample size. A smaller sample gives less information about the population, so its estimate is less precise and its margin of error is larger. Since the margin of error for sample ${big}, ${bigMargin.toFixed(1)}%, is greater than the margin of error for sample ${small}, ${smallMargin.toFixed(1)}%, the most appropriate reason is that sample ${big} had a smaller sample size. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    // Fixed: stem said "shown above"; now refers to the table directly.
    return {
      questionText: `The table shows the results of two random samples of votes for a proposition. The samples were selected from the same population, and the margins of error were calculated using the same method. Which of the following is the most appropriate reason that the margin of error for sample ${big} is greater than the margin of error for sample ${small}?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
