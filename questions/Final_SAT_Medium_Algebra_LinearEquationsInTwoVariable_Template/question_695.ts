import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 695
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Finding the slope from an equation in standard form]
 * - Distractor patterns: [Sign error, reciprocal, negative reciprocal]
 * - Constraints: [The y-intercept is a nonzero integer]
 * - Question type: [Multiple choice]
 * - Figure generation: [None]
 */

export const generator_695 = {
  metadata: {
    id: "695",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: two wrong choices were random fractions that matched no mistake, no choice had a
  // reason, and the constant could be 0, which printed "+ 0" and a fraction with 0 on top.
  // Now the wrong choices are the sign error, the reciprocal and the negative reciprocal,
  // the slope can be positive or negative, and the y-intercept is a nonzero integer.
  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

    // STEP 1: Generate parameters. The equation is Ax + By = C or Ax - By = C, and the
    // size of the slope is A/B = p/q in lowest terms. p and q differ, so the slope is
    // never 1 or -1 and the four choices always have different values.
    let p = 3, q = 1;
    do {
      p = getRandomInt(1, 7);
      q = getRandomInt(1, 5);
    } while (p === q || gcd(p, q) !== 1);
    let scale = 2;
    do {
      scale = getRandomInt(1, 5);
    } while (p * scale < 2 || q * scale < 2); // never show 1x or 1y
    const A = p * scale;
    const B = q * scale;
    const minus = getRandomElement([true, false]); // true: Ax - By = C, slope positive
    const yInt = getRandomElement([1, -1]) * getRandomInt(1, 6);
    const C = (minus ? -B : B) * yInt;

    // Value of sign * (n/d) as TeX.
    const tex = (positive: boolean, n: number, d: number) =>
      `${positive ? '' : '-'}${d === 1 ? n : `\\frac{${n}}{${d}}`}`;
    const slope = tex(minus, p, q);
    const signError = tex(!minus, p, q);
    const reciprocal = tex(minus, q, p);
    const negativeReciprocal = tex(!minus, q, p);

    // STEP 2: Create options.
    const ratio = tex(minus, A, B);
    const optionsData = [
      { text: `$${slope}$`, isCorrect: true, reason: '' },
      { text: `$${signError}$`, isCorrect: false, reason: `$${signError}$ has the wrong sign, which happens when a sign is lost while solving for $y$` },
      { text: `$${reciprocal}$`, isCorrect: false, reason: `$${reciprocal}$ is the reciprocal of the slope, which comes from dividing the coefficient of $y$ by the coefficient of $x$` },
      { text: `$${negativeReciprocal}$`, isCorrect: false, reason: `$${negativeReciprocal}$ is the negative reciprocal of the slope, which is the slope of a line perpendicular to this line` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const equation = `${A}x ${minus ? '-' : '+'} ${B}y = ${C}`;
    const isolated = `${minus ? '-' : ''}${B}y = -${A}x ${C < 0 ? '-' : '+'} ${Math.abs(C)}`;
    const divisor = `${minus ? '-' : ''}${B}`;
    const solved = `y = ${slope}x ${yInt < 0 ? '-' : '+'} ${Math.abs(yInt)}`;
    const reduced = q === 1 || scale === 1
      ? ''
      : `, because $${ratio}$ in lowest terms is $${slope}$`;

    return {
      questionText: `What is the slope of the graph of $${equation}$ in the $xy$-plane?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. When the equation of a line is written in the form $y = mx + b$, the slope is $m$, the coefficient of $x$. To write $${equation}$ in this form, subtract $${A}x$ from both sides to get $${isolated}$. Then divide both sides by $${divisor}$ to get $${solved}$${reduced}. The coefficient of $x$ is $${slope}$, so the slope is $${slope}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
