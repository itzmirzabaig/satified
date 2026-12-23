import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 970
 *
 * ANALYSIS:
 * - Skill: Ratios, Rates, and Proportional Relationships (Interpreting Expressions)
 * - Logic: If Earnings(h) = r * h, then Earnings(k * h) = r * (k * h) = k * (r * h).
 * - Fixes:
 *   1. All math expressions wrapped in '$' for proper rendering.
 *   2. Clean money values (increments of $0.25).
 *   3. Currency symbols escaped as \\$ in prose.
 *   4. Distractor reasons are template literals (live multiplier interpolated).
 *   5. Generic role ("a worker" / "she") instead of a personal name.
 */

export const generator_970 = {
  metadata: {
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate clean random values.
    // Hourly rate: $8.00 - $25.00, in increments of $0.25.
    const rateDollars = getRandomInt(8, 25);
    const rateQuarter = getRandomInt(0, 3) * 25; // 0, 25, 50, 75
    const rate = parseFloat(`${rateDollars}.${rateQuarter.toString().padStart(2, '0')}`);
    const rateStr = rate.toFixed(2); // e.g. "12.50" — used as a string throughout

    // Multiplier for the variable (e.g. works 3z hours).
    const multiplier = getRandomInt(2, 5);

    // STEP 2: Define expressions.
    // Base earnings for z hours: rate * z.
    // Fixed: a whole dollar rate showed as "13.00z" in the expressions; the
    // coefficient now drops the zero cents (money in prose keeps them).
    const coef = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(2));
    const rateCoef = coef(rate);
    const baseExpression = `${rateCoef}z`;

    // Target earnings for (multiplier * z) hours: multiplier * (rate * z).
    // Formatted as k(rz) to emphasize the scaling property.
    const correctExpression = `${multiplier}(${baseExpression})`;

    // STEP 3: Create distractors (each a distinct expression; none equals
    // the correct scaling expression for any rate/multiplier draw).
    // Distractor 1: additive on the input -> rate * (z + k).
    const distractorInputAdd = `${rateCoef}(z + ${multiplier})`;
    // Distractor 2: additive on the output -> (rate * z) + k.
    const distractorOutputAdd = `${baseExpression} + ${multiplier}`;
    // Distractor 3: improperly summed terms -> k*z + rate*z.
    const distractorCombine = `${multiplier}z + ${baseExpression}`;

    // Fixed: reasons did not start with or name their values, the stem used the
    // hyphenated "part-time", and the explanation had odd nested parentheses
    // such as "(2(15.75z))". Reasons now name each expression and its slip.
    const combinedRate = (rate + multiplier).toFixed(2);
    const optionsData = [
      { text: `$${correctExpression}$`, isCorrect: true, reason: '' },
      { text: `$${distractorOutputAdd}$`, isCorrect: false, reason: `$${distractorOutputAdd}$ adds ${multiplier} dollars to the amount earned in $z$ hours instead of multiplying that amount by ${multiplier}` },
      { text: `$${distractorCombine}$`, isCorrect: false, reason: `$${distractorCombine}$ adds $${multiplier}z$, a number of hours, to an amount of dollars; it simplifies to $${coef(rate + multiplier)}z$, the pay for $z$ hours at \\$${combinedRate} per hour` },
      { text: `$${distractorInputAdd}$`, isCorrect: false, reason: `$${distractorInputAdd}$ is the pay for $z + ${multiplier}$ hours, which is ${multiplier} more hours rather than ${multiplier} times as many hours` }
    ];

    // STEP 4: Shuffle.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 5: Return data.
    return {
      questionText: `A worker earns \\$${rateStr} per hour at a job. When she works $z$ hours, she earns $(${baseExpression})$ dollars. Which of the following expressions gives the amount, in dollars, she will earn if she works $(${multiplier}z)$ hours?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The amount earned is the hourly rate multiplied by the number of hours worked. For $${multiplier}z$ hours at \\$${rateStr} per hour, she earns $${rateCoef}(${multiplier}z)$ dollars. Since $${rateCoef}(${multiplier}z) = ${multiplier}(${rateCoef}z)$, this is ${multiplier} times the amount she earns in $z$ hours. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
