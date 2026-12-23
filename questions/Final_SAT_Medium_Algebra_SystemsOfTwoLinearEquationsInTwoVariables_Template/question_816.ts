import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 816
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 3, 4, -3, 9, results: 17, -23]
 * - Difficulty factors: [Addition method, asks for a multiple of x]
 * - Distractor patterns: [-18, -6, 6, 18]
 * - Constraints: [Clean addition eliminates y]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * REBUILD NOTES:
 * - The original construction was mathematically inconsistent: it set
 *   right2 = right1 - S*xVal, but adding the two equations gives S*x = -(r1+r2),
 *   so the printed system's true solution did NOT equal the claimed xVal, and
 *   the "/3" distractors produced float artifacts. Rebuilt answer-first.
 * - Equal-and-opposite y coefficients let addition eliminate y; the asked
 *   quantity is exactly the sum-of-x-coefficients times x, which the single
 *   addition step yields directly as a clean integer.
 */

export const generator_816 = {
  metadata: {
    id: "816",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1287): the explanation did not use the "Choice X is correct." format, used
    // markdown bullets ("- Choice ...") and a parenthesized check, the wrong choices had no
    // "is incorrect because" reasons, the check wrote "16 \times -1" without parentheses,
    // choices were not typeset, the second constant could be 0 (shown as "+ 0"), and every
    // draw eliminated y and asked for a multiple of x. Now the eliminated variable is x or y
    // at random (the question asks for a multiple of the other one), a zero constant is
    // redrawn, choices are typeset, and each wrong choice is one real slip whose reason names
    // its values.

    // Render "+ n" / "- |n|" inside math so we never emit "+ -".
    const withSign = (n: number): string => (n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`);

    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: Which variable is eliminated (e) and which is asked about (a).
      const elimY = getRandomInt(0, 1) === 0;
      const e = elimY ? 'y' : 'x';
      const a = elimY ? 'x' : 'y';

      // Equal and opposite coefficients on e, so adding the equations eliminates e.
      const eCoeff = getRandomInt(2, 6);
      const aCoeff1 = getRandomInt(2, 5);
      const aCoeff2 = getRandomInt(5, 12);
      const S = aCoeff1 + aCoeff2;             // sum of the a coefficients (at least 7)

      // STEP 2: Answer-first. Adding gives 0 = S*a + (right1 + right2), so set
      // right1 + right2 = -S*aVal.
      const aVal = getRandomInt(1, 6) * (getRandomInt(0, 1) === 0 ? 1 : -1); // nonzero
      const right1 = getRandomInt(5, 15);
      const right2 = -S * aVal - right1;
      if (right2 === 0) continue;               // would print "+ 0"

      const answer = S * aVal;                  // the asked quantity, S times a
      const sumR = right1 + right2;             // equals -answer

      // STEP 3: Question text.
      const questionText = `$$\\begin{cases} ${eCoeff}${e} = ${aCoeff1}${a} ${withSign(right1)} \\\\ -${eCoeff}${e} = ${aCoeff2}${a} ${withSign(right2)} \\end{cases}$$

The solution to the given system of equations is $(x, y)$. What is the value of $${S}${a}$?`;

      // STEP 4: Options, each a real slip. Distinct because S >= 7 and aVal != 0.
      const optionsData = [
        { value: answer, isCorrect: true, reason: '' },
        { value: -answer, isCorrect: false,
          reason: `$${-answer}$ comes from a sign error when moving the constant: from $0 = ${S}${a} ${withSign(sumR)}$, writing $${S}${a} = ${sumR}$ instead of $${S}${a} = ${answer}$` },
        { value: aVal, isCorrect: false,
          reason: `$${aVal}$ is the value of $${a}$, not the value of $${S}${a}$` },
        { value: -aVal, isCorrect: false,
          reason: `$${-aVal}$ comes from making the sign error $${S}${a} = ${sumR}$ and then giving $${a} = ${-aVal}$ instead of the value of $${S}${a}$` }
      ];

      // STEP 5: Shuffle and assign letters.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // STEP 6: Explanation.
      const explanation =
        `Choice ${correctOption.letter} is correct. The terms $${eCoeff}${e}$ and $-${eCoeff}${e}$ are opposites, so adding the two equations eliminates $${e}$. ` +
        `Adding the left sides gives $${eCoeff}${e} + (-${eCoeff}${e}) = 0$, and adding the right sides gives $(${aCoeff1}${a} ${withSign(right1)}) + (${aCoeff2}${a} ${withSign(right2)}) = ${S}${a} ${withSign(sumR)}$. ` +
        `So $0 = ${S}${a} ${withSign(sumR)}$, and ${sumR < 0 ? 'adding' : 'subtracting'} $${Math.abs(sumR)}$ ${sumR < 0 ? 'to' : 'from'} both sides gives $${S}${a} = ${answer}$, which is the value the question asks for. ` +
        `As a check, dividing both sides by $${S}$ gives $${a} = ${aVal}$, and $${S}(${aVal}) = ${answer}$. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      return {
        questionText,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: `$${o.value}$` })),
        correctAnswer: `$${correctOption.value}$`,
        explanation
      };
    }
    throw new Error('generator_816: no valid draw');
  }
};
