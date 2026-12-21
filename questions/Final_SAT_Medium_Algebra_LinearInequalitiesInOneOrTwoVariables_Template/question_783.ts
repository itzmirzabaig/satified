import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 783
 *
 * ANALYSIS:
 * - Skill: Linear Inequalities in One or Two Variables
 * - Format: Word Problem -> Max (or Min) Value Calculation
 * - Logic: "x is at most b less than a times y" -> x <= ay - b
 * - Constraints: All inputs and outputs are integers to avoid floating point issues.
 */

export const generator_783 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1254): no wrong choice had a reason and the explanation was a numbered list with
  // display math instead of the "Choice X is correct" form; one wrong choice ("forgot the
  // constant", just ay) was no real slip, a filler loop could add answer plus a random offset,
  // and every draw asked for a maximum. Now the stem asks for a maximum ("at most") or a
  // minimum ("at least"), the wrong choices are adding b, subtracting in the reverse order, and
  // subtracting b from y before multiplying, a redraw loop keeps all four values distinct, and
  // each reason names its value and its slip.
  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 200; attempt++) {
      // STEP 1: Values. Multiplier a, subtracted constant b, and the given value of y.
      const a = getRandomInt(2, 9);
      const b = getRandomInt(5, 30);
      const yVal = getRandomInt(2, 12);
      const isMax = getRandomInt(0, 1) === 1;
      const phrase = isMax ? 'at most' : 'at least';
      const word = isMax ? 'maximum' : 'minimum';
      const sign = isMax ? '\\le' : '\\ge';
      const compare = isMax ? 'less than or equal to' : 'greater than or equal to';

      const product = a * yVal;
      const answer = product - b;          // correct: ay - b
      const added = product + b;           // slip: ay + b
      const reversed = b - product;        // slip: b - ay
      const grouped = a * (yVal - b);      // slip: a(y - b)

      const values = [answer, added, reversed, grouped];
      if (new Set(values).size < 4) continue;

      // STEP 2: Options with reasons.
      const optionsData = [
        { text: `$${answer}$`, isCorrect: true, reason: '' },
        { text: `$${added}$`, isCorrect: false,
          reason: `$${added}$ is $${a}(${yVal}) + ${b}$, which adds $${b}$ to $${a}y$ instead of subtracting it` },
        { text: `$${reversed}$`, isCorrect: false,
          reason: `$${reversed}$ is $${b} - ${a}(${yVal})$, which subtracts $${a}y$ from $${b}$ instead of subtracting $${b}$ from $${a}y$` },
        { text: `$${grouped}$`, isCorrect: false,
          reason: `$${grouped}$ is $${a}(${yVal} - ${b})$, which subtracts $${b}$ from $y$ before multiplying by $${a}$ instead of subtracting $${b}$ from $${a}y$` }
      ];

      // STEP 3: Shuffle and assign letters A-D.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // STEP 4: Explanation.
      const explanation =
        `Choice ${correctOption.letter} is correct. A number that is $${b}$ less than $${a}$ times the value of $y$ is found by subtracting $${b}$ from $${a}y$, which gives $${a}y - ${b}$. ` +
        `Since $x$ is ${phrase} this amount, $x$ is ${compare} it, so $x ${sign} ${a}y - ${b}$. ` +
        `Substituting $y = ${yVal}$ gives $x ${sign} ${a}(${yVal}) - ${b}$, which is $x ${sign} ${product} - ${b}$, or $x ${sign} ${answer}$. ` +
        `Therefore, the ${word} possible value of $x$ is $${answer}$. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      // STEP 5: Return question data.
      return {
        questionText: `The value of $x$ is ${phrase} $${b}$ less than $${a}$ times the value of $y$. If $y = ${yVal}$, what is the ${word} possible value of $x$?`,
        figureCode: null, // No figure needed for this word problem
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: explanation
      };
    }
    throw new Error('generator_783: no valid draw');
  }
};
