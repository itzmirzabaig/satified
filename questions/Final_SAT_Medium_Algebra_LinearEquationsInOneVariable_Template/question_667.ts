import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 667
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: single-digit to double-digit]
 * - Difficulty factors: [Algebraic manipulation, recognizing the expression
 *   (x - f) can be solved for directly without first solving for x]
 * - Distractor patterns: [A gives the value of x instead of (x - f);
 *   a sign-error value; a small arithmetic slip]
 * - Constraints: [b divides c so (bx - c) = b(x - f); solve for (x - f)]
 * - Question type: [Equation solving - Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_667 = {
  metadata: {
    id: "667",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  // Fixed: one wrong choice was the answer minus 1 (not a student slip), no wrong choice
  // had its own reason, and the answer was always from 2 to 5. Now every wrong choice is
  // a real slip with a reason, and the answer can be negative.
  generate: (): QuestionData => {
    // a(bx - c) - d = e(x - f) + g with c = b*f, so bx - c = b(x - f).
    // With u = x - f this is (ab - e)u = g + d. Choose u first, then g = m*u - d.
    let a = 3, b = 2, f = 3, m = 4, d = 6, u = 3, e = 2, g = 6;
    let xValue = 0, notDivided = 0, subtracted = 0;
    let ok = false;
    while (!ok) {
      a = getRandomInt(2, 6);
      b = getRandomInt(2, 5);
      f = getRandomInt(2, 7);
      const prod = a * b;
      m = getRandomInt(2, Math.min(8, prod - 2));
      e = prod - m;
      u = getRandomInt(-6, 8);
      d = getRandomInt(3, 16);
      g = m * u - d;
      xValue = u + f;              // the value of x, not of x - f
      notDivided = m * u;          // stopped before dividing by m
      subtracted = (g - d) / m;    // subtracted d from both sides instead of adding it
      ok = Math.abs(u) >= 2
        && g !== 0 && Math.abs(g) <= 30
        && Number.isInteger(subtracted)
        && new Set([u, xValue, notDivided, subtracted]).size === 4;
    }
    const c = b * f;
    const ab = a * b;
    const signed = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);

    const optionsData = [
      { text: `$${u}$`, isCorrect: true, reason: '' },
      {
        text: `$${xValue}$`,
        isCorrect: false,
        reason: `$${xValue}$ is the value of $x$, not the value of $x - ${f}$`
      },
      {
        text: `$${notDivided}$`,
        isCorrect: false,
        reason: `$${notDivided}$ is the value of $${m}(x - ${f})$, which still has to be divided by $${m}$`
      },
      {
        text: `$${subtracted}$`,
        isCorrect: false,
        reason: `$${subtracted}$ is the result of subtracting $${d}$ from the right side of $${m}(x - ${f}) - ${d} = ${g}$ instead of adding it`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `If $${a}(${b}x - ${c}) - ${d} = ${e}(x - ${f}) ${signed(g)}$, what is the value of $x - ${f}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $${c} = ${b} \\cdot ${f}$, the expression $${b}x - ${c}$ can be written as $${b}(x - ${f})$. The left side of the equation is then $${a} \\cdot ${b}(x - ${f}) - ${d}$, so the equation becomes $${ab}(x - ${f}) - ${d} = ${e}(x - ${f}) ${signed(g)}$. Subtracting $${e}(x - ${f})$ from both sides gives $${m}(x - ${f}) - ${d} = ${g}$. Adding $${d}$ to both sides gives $${m}(x - ${f}) = ${g + d}$. Dividing both sides by $${m}$ gives $x - ${f} = ${u}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
