import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 570
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [cubic: x³ + 3x² - 6x - 1, evaluate at x=-1]
 * - Difficulty factors: [Function evaluation with negative input, careful with signs]
 * - Distractor patterns: [A: all negative signs, B: arithmetic error, D: all positive]
 * - Constraints: [(-1)³ = -1, (-1)² = 1, -6(-1) = 6]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [None - pure evaluation]
 *
 * Fixed: the stem printed "1x^3" when a = 1; one wrong choice was the answer
 * minus 4 with the reason "arithmetic errors"; the other reasons were vague and
 * the explanation joined them with semicolons; nothing kept the choices distinct.
 * Now the wrong choices are real slips (treating (-1)^3 as 1, treating -|c|(-1)
 * as -|c|, evaluating f(1) instead), each reason names its value, and the draw
 * repeats until all four values differ.
 */

export const generator_570 = {
  metadata: {
    id: "570",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    let a = 1, b = 3, c = -6, d = -1;
    let T = 0, cubeSlip = 0, linearSlip = 0, fOne = 0;
    do {
      a = getRandomInt(1, 3); // x³ coefficient
      b = getRandomInt(2, 5); // x² coefficient
      c = -1 * getRandomInt(3, 8); // x coefficient (negative for the sign flip)
      d = -1 * getRandomInt(1, 5); // constant (negative)
      T = -a + b - c + d;            // f(-1)
      cubeSlip = a + b - c + d;      // (-1)^3 taken as 1
      linearSlip = -a + b + c + d;   // c(-1) taken as c
      fOne = a + b + c + d;          // f(1) instead of f(-1)
    } while (new Set([T, cubeSlip, linearSlip, fOne]).size < 4);

    const C = Math.abs(c);
    const D = Math.abs(d);
    const cubeTerm = a === 1 ? 'x^{3}' : `${a}x^{3}`;
    const cubeSub = a === 1 ? '(-1)^{3}' : `${a}(-1)^{3}`;

    const questionText = `For the function $f(x)=${cubeTerm}+${b}x^{2}-${C}x-${D}$, what is the value of $f(-1)$?`;

    const optionsData = [
      { text: `$${cubeSlip}$`, isCorrect: false, reason: `$${cubeSlip}$ is the result of treating $(-1)^{3}$ as $1$, which makes the first term $${a}$ instead of $-${a}$` },
      { text: `$${linearSlip}$`, isCorrect: false, reason: `$${linearSlip}$ is the result of treating $-${C}(-1)$ as $-${C}$ instead of $${C}$` },
      { text: `$${T}$`, isCorrect: true, reason: '' },
      { text: `$${fOne}$`, isCorrect: false, reason: `$${fOne}$ is the value of $f(1)$, not $f(-1)$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const correctAnswer = `${T}`;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. Substituting $-1$ for $x$ gives $f(-1)=${cubeSub}+${b}(-1)^{2}-${C}(-1)-${D}$. Since $(-1)^{3}=-1$, $(-1)^{2}=1$ and $-${C}(-1)=${C}$, this is $-${a}+${b}+${C}-${D}=${T}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
