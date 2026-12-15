import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1452
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Account A: $500, 6%, Account B: $1000, $25/year]
 * - Difficulty factors: [Comparing exponential vs linear growth, compound interest calculation]
 * - Distractor patterns: [A always more, A always less, A more-then-less, A less-then-more]
 * - Constraints: [A's yearly interest is amountA*(1+r)^(n-1)*r, strictly increasing;
 *                 B's yearly gain is the constant flatB]
 * - Question type: [Table→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 *
 * FIXED:
 * - Escaped all currency in the explanation as \$ (previously bare $ gave an
 *   odd $ count — TEX_UNBALANCED).
 * - Re-derived the correct answer: A's yearly earnings strictly increase from
 *   firstYearA, so it is "always more" when firstYearA > flatB, otherwise
 *   "less at first but eventually more". "Always less" and "more-then-less"
 *   are therefore never correct. Removed the ad-hoc correctCount patching.
 * - Corrected \times escaping and added per-distractor reasoning.
 */

export const generator_1452 = {
  metadata: {
    id: "1452",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate values. firstYearA in [16, 64], flatB in [15, 35],
    // so both regimes (always-more / eventually-more) occur across draws.
    // Guard: firstYearA must never EQUAL flatB, otherwise year-1 earnings tie
    // and neither "always more" (not strictly more in year 1) nor "less at
    // first" (not less in year 1) is strictly true, leaving no correct option.
    let amountA = getRandomInt(400, 800);
    let rateA = getRandomInt(4, 8); // percent, compounded annually
    const amountB = getRandomInt(800, 1500);
    let flatB = getRandomInt(15, 35); // flat dollars per year

    // Compare in whole cents: amountA * (rateA / 100) is a float (500 * 0.07
    // = 35.00000000000001), so the old float equality let real ties through.
    // Also redraw when the year in which A first earns more than B would round
    // to exactly flatB.00 (the explanation would print "about $27.00, which is
    // more than $27").
    const crossRoundsToTie = (amt: number, r: number, b: number) => {
      if (amt * r > b * 100) return false;
      let v = amt * r / 100;
      let k = 0;
      while (v <= b) { k++; v = amt * Math.pow((100 + r) / 100, k) * r / 100; }
      return Math.round(v * 100) <= b * 100;
    };
    // Variety: before, about 80% of draws had "always more" as the answer;
    // now each regime is picked with equal chance.
    const wantMore = Math.random() < 0.5;
    while (amountA * rateA === flatB * 100 || crossRoundsToTie(amountA, rateA, flatB)
      || (amountA * rateA > flatB * 100) !== wantMore) {
      amountA = getRandomInt(400, 800);
      rateA = getRandomInt(4, 8);
      flatB = getRandomInt(15, 35);
    }

    const rateDecimal = rateA / 100;
    const firstYearA = amountA * rateDecimal; // A's earnings in year 1

    // STEP 2: Build the table (currency shown literally in HTML).
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto; text-align: center;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Account</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Amount invested</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Balance increase</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px;">Account A</td>
      <td style="border: 1px solid currentColor; padding: 8px;">$${amountA}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${rateA}% annual interest</td>
    </tr>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px;">Account B</td>
      <td style="border: 1px solid currentColor; padding: 8px;">$${amountB.toLocaleString('en-US')}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">$${flatB} per year</td>
    </tr>
  </tbody>
</table>`;

    // STEP 3: Determine the correct statement.
    // A's yearly interest strictly increases from firstYearA; B is constant flatB.
    // (Comparison done in whole cents to avoid float error.)
    const aAlwaysMore = amountA * rateA > flatB * 100;
    const firstYearStr = firstYearA.toFixed(2);
    const growth = (100 + rateA) / 100; // e.g. 1.04

    // First year n in which Account A's interest exceeds flatB (only needed
    // when A starts behind). Year n interest = amountA * growth^(n-1) * rate.
    let crossYear = 1;
    let crossValue = firstYearA;
    while (crossValue <= flatB) {
      crossYear++;
      crossValue = amountA * Math.pow(growth, crossYear - 1) * rateDecimal;
    }
    const prevValue = amountA * Math.pow(growth, crossYear - 2) * rateDecimal;
    const powStr = (k: number) => (k === 1 ? `(${growth})` : `(${growth})^{${k}}`);

    // Before: every wrong choice said only "is false ..." with no values, the
    // first one even claimed "which is not the case here" in draws where it was
    // correct-adjacent. Now each reason names the first year amounts.
    const optionsData = [
      {
        text: "Account A always earns more money per year than Account B.",
        isCorrect: aAlwaysMore,
        reason: `Account A earns only \\$${firstYearStr} in the first year, which is less than Account B's \\$${flatB}, so Account A does not always earn more`
      },
      {
        text: "Account A always earns less money per year than Account B.",
        isCorrect: false,
        reason: aAlwaysMore
          ? `Account A already earns \\$${firstYearStr} in the first year, which is more than Account B's \\$${flatB}`
          : `Account A's yearly interest grows by ${rateA}% each year, so it passes Account B's constant \\$${flatB} in year ${crossYear}`
      },
      {
        text: "Account A earns more money per year than Account B at first but eventually earns less money per year.",
        isCorrect: false,
        reason: aAlwaysMore
          ? `Account A's yearly interest only increases, so after starting above Account B's \\$${flatB} it stays above it`
          : `Account A earns \\$${firstYearStr} in the first year, which is less than Account B's \\$${flatB}, not more, and its yearly interest only increases`
      },
      {
        text: "Account A earns less money per year than Account B at first but eventually earns more money per year.",
        isCorrect: !aAlwaysMore,
        reason: `Account A already earns \\$${firstYearStr} in the first year, which is more than Account B's \\$${flatB}, so it never starts out behind`
      }
    ];

    // STEP 4: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 5: Build the explanation. All currency escaped as \$.
    const growthClause = aAlwaysMore
      ? `Account A already earns more than Account B in the first year, and because its yearly interest only grows, Account A always earns more`
      : `Account A earns less than Account B in the first year. ${crossYear > 2 ? `In year ${crossYear - 1}, Account A earns $${amountA}${powStr(crossYear - 2)}(${rateDecimal}) \\approx \\$${prevValue.toFixed(2)}$, still no more than \\$${flatB}, but in` : 'In'} year ${crossYear} it earns $${amountA}${powStr(crossYear - 1)}(${rateDecimal}) \\approx \\$${crossValue.toFixed(2)}$, which is more than \\$${flatB}. So Account A earns less at first but eventually earns more`;

    const explanation = `Choice ${correctLetter} is correct. In the first year Account A earns $${amountA} \\times ${rateDecimal} = \\$${firstYearStr}$ in interest, compared with Account B's constant \\$${flatB} per year. Because Account A's interest is compounded, its balance grows by ${rateA}% each year, so the interest it earns in year $n$ is $${amountA}(${growth})^{n-1}(${rateDecimal})$, which increases every year, while Account B earns the same amount every year. ${growthClause}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    // STEP 6: Return question data.
    // Before: the stem said "as shown in the table above".
    return {
      questionText: `Two investments were made as shown in the table. The interest in Account A is compounded once per year. Which of the following is true about the amounts the two accounts earn each year?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
