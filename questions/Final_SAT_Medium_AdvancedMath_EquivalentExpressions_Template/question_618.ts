import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 618
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [radical expressions with perfect square radicands, coefficients 2-5]
 * - Difficulty factors: [Simplifying radicals, combining like radical terms, recognizing perfect squares]
 * - Distractor patterns: [Adding radicands instead of coefficients, not simplifying radicals, incorrect perfect square recognition]
 * - Constraints: [Must simplify to a√b + c√b = (a+c)√b form, radicands must be perfect squares times square-free]
 * - Question type: [Radical simplification→Multiple Choice Text]
 * - Figure generation: [None - radical manipulation]
 *
 * REVIEW FIX:
 * - When b = e the two radicands were equal and the "did not simplify"
 *   choice (a + d)√(b²c) had the SAME value as the correct answer, so two
 *   choices were correct (2√18 + 4√18: 6√18 = 18√2). b and e now differ.
 * - One wrong choice was the answer plus a random 1 to 3 ("an arithmetic
 *   error"). The wrong choices are now real slips: adding coefficients and
 *   radicands, dropping the square roots b and e when simplifying, and
 *   multiplying by b² and e² instead of b and e. A redraw loop keeps all four
 *   values distinct.
 * - Options are now wrapped in $...$, and the explanation is plain sentences
 *   whose reasons name their values.
 */

export const generator_618 = {
  metadata: {
    id: "618",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Equivalent Expressions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Format: a√(b²c) + d√(e²c) = ab√c + de√c = (ab + de)√c
    const nonSquares = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15];
    let a = 3, b = 4, d = 4, e = 2, c = 2;
    for (let tries = 0; tries < 200; tries++) {
      const aa = getRandomInt(2, 5);
      const bb = getRandomInt(2, 4);
      const dd = getRandomInt(2, 5);
      const ee = getRandomInt(2, 4);
      const cc = getRandomElement(nonSquares);
      if (bb === ee) continue;
      // Skip sums of radicands that are perfect squares (52 + 117 = 169 would
      // show the odd choice 7√169, which is just a whole number).
      const sumRad = (bb * bb + ee * ee) * cc;
      if (Number.isInteger(Math.sqrt(sumRad))) continue;
      const vals = [
        (aa * bb + dd * ee) * Math.sqrt(cc),
        (aa + dd) * Math.sqrt((bb * bb + ee * ee) * cc),
        (aa + dd) * Math.sqrt(cc),
        (aa * bb * bb + dd * ee * ee) * Math.sqrt(cc)
      ];
      let distinct = true;
      for (let i = 0; i < vals.length; i++)
        for (let j = i + 1; j < vals.length; j++)
          if (Math.abs(vals[i] - vals[j]) < 1e-9) distinct = false;
      if (!distinct) continue;
      a = aa; b = bb; d = dd; e = ee; c = cc;
      break;
    }

    const radicand1 = b * b * c;  // b²c
    const radicand2 = e * e * c;  // e²c
    const simplifiedCoeff1 = a * b;
    const simplifiedCoeff2 = d * e;
    const finalCoeff = simplifiedCoeff1 + simplifiedCoeff2;

    const originalExpr = `${a}\\sqrt{${radicand1}} + ${d}\\sqrt{${radicand2}}`;
    const correctAnswer = `$${finalCoeff}\\sqrt{${c}}$`;

    const addRadicands = `${a + d}\\sqrt{${radicand1 + radicand2}}`;
    const droppedRoots = `${a + d}\\sqrt{${c}}`;
    const usedSquares = `${a * b * b + d * e * e}\\sqrt{${c}}`;

    const optionsData = [
      { text: correctAnswer, isCorrect: true, reason: '' },
      { text: `$${addRadicands}$`, isCorrect: false, reason: `$${addRadicands}$ is the result of adding the coefficients, $${a} + ${d}$, and adding the radicands, $${radicand1} + ${radicand2}$, but radicals can be combined only when their radicands are the same` },
      { text: `$${droppedRoots}$`, isCorrect: false, reason: `$${droppedRoots}$ is the result of removing the perfect squares from the radicals without multiplying the coefficients by their square roots, $${b}$ and $${e}$` },
      { text: `$${usedSquares}$`, isCorrect: false, reason: `$${usedSquares}$ is the result of multiplying the coefficients by the perfect squares $${b * b}$ and $${e * e}$ instead of by their square roots $${b}$ and $${e}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Since $${radicand1} = ${b}^2 \\cdot ${c}$, the first term simplifies to $${a}\\sqrt{${radicand1}} = ${a} \\cdot ${b}\\sqrt{${c}} = ${simplifiedCoeff1}\\sqrt{${c}}$. Since $${radicand2} = ${e}^2 \\cdot ${c}$, the second term simplifies to $${d}\\sqrt{${radicand2}} = ${d} \\cdot ${e}\\sqrt{${c}} = ${simplifiedCoeff2}\\sqrt{${c}}$. These are like terms, so $${simplifiedCoeff1}\\sqrt{${c}} + ${simplifiedCoeff2}\\sqrt{${c}} = ${finalCoeff}\\sqrt{${c}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `Which of the following is equivalent to $${originalExpr}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
