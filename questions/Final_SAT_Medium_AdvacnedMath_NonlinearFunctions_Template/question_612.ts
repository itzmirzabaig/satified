import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_612 = {
  metadata: {
    id: "612",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Answer-first construction: pick the integer value q(-1) and the base,
    // then derive q(0) and q(1) so every displayed value is an integer.
    const base = getRandomInt(2, 4);
    const valNeg1 = getRandomInt(3, 10);          // q(-1) = initial / base
    const initial = valNeg1 * base;               // q(0), always an integer (6..40)
    const val1 = initial * base;                  // q(1), always an integer

    const questionText = `The function $q$ is defined by $q(x) = ${initial}(${base}^x)$. Which of the following tables gives three values of $x$ and their corresponding values of $q(x)$?`;

    // Distinct for every draw in range:
    //  - correct starts with valNeg1 > 0; distractor 1 starts with -val1 < 0
    //  - distractor 2 starts with val1 = valNeg1*base^2 >= 4*valNeg1 > valNeg1
    //  - distractor 3 starts with initial - base = base(valNeg1 - 1) > valNeg1 for valNeg1 >= 3
    // Before: the stem asked for "tables" but each choice was a run of plain text
    // ("x: -1, 0, 1; q(x): ...") with hyphens for minus signs, and the reasons were joined
    // with semicolons and did not name their values. Now each choice is a real table
    // (same style as Q1221) with every value in math, and each reason names the values
    // and the slip that produces them.
    const cell = 'border: 1px solid currentColor; padding: 6px; text-align: center;';
    const table = (ys: number[]) =>
      `<table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent; font-size: 0.9em; width: 100%;">` +
      `<thead><tr><th style="${cell}">$x$</th><th style="${cell}">$q(x)$</th></tr></thead><tbody>` +
      [-1, 0, 1].map((x, i) => `<tr><td style="${cell}">$${x}$</td><td style="${cell}">$${ys[i]}$</td></tr>`).join('') +
      `</tbody></table>`;
    const list = (ys: number[]) => `$${ys[0]}$, $${ys[1]}$, and $${ys[2]}$`;

    const timesX = [-val1, 0, val1];
    const reversed = [val1, initial, valNeg1];
    const linear = [initial - base, initial, initial + base];
    const right = [valNeg1, initial, val1];

    const optionsData = [
      { text: table(timesX), isCorrect: false, reason: `the values ${list(timesX)} come from treating $${base}^x$ as $${base}x$, so that $q(x) = ${initial}(${base}x) = ${val1}x$, but $${base}^x$ means ${base} raised to the power $x$` },
      { text: table(reversed), isCorrect: false, reason: `the values ${list(reversed)} come from dividing by ${base} each time $x$ increases by 1, which describes $q(x) = ${initial}(${base}^{-x})$ instead of $q(x) = ${initial}(${base}^x)$` },
      { text: table(linear), isCorrect: false, reason: `the values ${list(linear)} come from adding ${base} each time $x$ increases by 1 instead of multiplying by ${base}, which treats $q$ as a linear function` },
      { text: table(right), isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const correctAnswer = correctOption.text;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. Substituting $x = -1$ into $q(x) = ${initial}(${base}^x)$ gives $q(-1) = ${initial}(${base}^{-1}) = \\frac{${initial}}{${base}} = ${valNeg1}$. Substituting $x = 0$ gives $q(0) = ${initial}(1) = ${initial}$. Substituting $x = 1$ gives $q(1) = ${initial}(${base}) = ${val1}$. The table in choice ${correctLetter} matches these values. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
