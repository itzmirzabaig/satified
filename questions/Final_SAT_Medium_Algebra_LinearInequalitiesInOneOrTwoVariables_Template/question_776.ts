import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 776
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [minimum value translation]
 * - Difficulty factors: ["Minimum value" ≥ translation, phrase parsing]
 * - Distractor patterns: [≤ instead of ≥, reversed subtraction with ≤, reversed subtraction with ≥]
 * - Constraints: [x ≥ multiplier*n - subtract]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_776 = {
  metadata: {
    id: "776",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1247): the wrong choices' reasons named no values and did not use the
  // "Choice X is incorrect because" form, one wrong choice combined two slips at once, the
  // explanation's numbers sat outside math, and every draw asked about a minimum. Now the stem
  // gives a minimum or a maximum, the combined slip is replaced by the real slip of using a
  // strict symbol (which leaves out the minimum or maximum itself), and each reason names its
  // inequality and its slip.
  generate: (): QuestionData => {
    // STEP 1: Values. "The minimum (maximum) value of x is c less than k times n"
    //   -> x >= kn - c (x <= kn - c).
    const multiplier = getRandomInt(4, 10);
    const subtract = getRandomInt(5, 20);
    const isMin = getRandomInt(0, 1) === 1;
    const word = isMin ? 'minimum' : 'maximum';
    const otherWord = isMin ? 'maximum' : 'minimum';
    const sign = isMin ? '\\geq' : '\\leq';
    const wrongSign = isMin ? '\\leq' : '\\geq';
    const strictSign = isMin ? '\\gt' : '\\lt';
    const direction = isMin ? 'greater' : 'less';

    const expr = `${multiplier}n - ${subtract}`;
    const reversed = `${subtract} - ${multiplier}n`;

    // STEP 2: Options. All four differ by value (the symbol or the expression differs).
    const optionsData = [
      { text: `$x ${sign} ${expr}$`, isCorrect: true, reason: '' },
      { text: `$x ${wrongSign} ${expr}$`, isCorrect: false,
        reason: `$x ${wrongSign} ${expr}$ uses $${wrongSign}$, which makes $${expr}$ the ${otherWord} value of $x$ rather than the ${word}` },
      { text: `$x ${sign} ${reversed}$`, isCorrect: false,
        reason: `$x ${sign} ${reversed}$ subtracts $${multiplier}n$ from $${subtract}$ instead of subtracting $${subtract}$ from $${multiplier}n$` },
      { text: `$x ${strictSign} ${expr}$`, isCorrect: false,
        reason: `$x ${strictSign} ${expr}$ leaves out $x = ${expr}$, but $x$ can equal its ${word} value` }
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation.
    const explanation =
      `Choice ${correctOption.letter} is correct. A number that is $${subtract}$ less than $${multiplier}n$ is found by subtracting $${subtract}$ from $${multiplier}n$, which gives $${expr}$. ` +
      `Since $${expr}$ is the ${word} value of $x$, $x$ can equal $${expr}$ or be ${direction} than it, so $x ${sign} ${expr}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data.
    return {
      questionText: `The ${word} value of $x$ is ${subtract} less than ${multiplier} times another number $n$. Which inequality shows the possible values of $x$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
