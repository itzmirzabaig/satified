import { shuffle, getRandomInt, getRandomNonZeroInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1237
 * Skill: Systems Of Two Linear Equations In Two Variables
 * Difficulty: Hard
 *
 * Description: Identify the system of equations with no solution (parallel lines).
 *
 * REBUILD NOTES:
 * - correctAnswer now equals the correct option's TEXT (previously it was set to
 *   the letter, which matched no option → CORRECT_MISMATCH on every draw).
 * - The old "one solution" distractor `Bx+Ay / Ax+By` became a SECOND no-solution
 *   system whenever A = ±B (and degenerated to the same line when A = B). Replaced
 *   with two distractors whose slopes provably differ from a parallel line, so the
 *   no-solution system is unique for every draw.
 * - `\begin{cases}` rows are now single-line with a space after each `\\`, which
 *   removes the backslash-before-newline SIGN_GLITCH.
 * - Explanation compares the SCALED first equation to the second (integer RHS),
 *   avoiding fractional intercepts.
 */
export const generator_1237 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the explanation said the second equation had "the same left side"
    // as the first but printed the unscaled one, numbers sat outside math, the
    // wrong choices had no reasons, and the multipliers were always 2 and 3.
    // Choices are inline math now instead of display math.

    // BASE LINE  A x + B y = C1   (small readable integers)
    const A = getRandomInt(2, 5);
    const B = getRandomInt(2, 5) * (Math.random() > 0.5 ? 1 : -1);
    const C1 = getRandomInt(5, 15);

    // NO SOLUTION: both sides of the first equation scaled by kNo on the left,
    // a different constant on the right, so the lines are parallel and distinct.
    const kNo = getRandomInt(2, 4);
    const C2 = kNo * C1 + getRandomInt(1, 9) * (Math.random() > 0.5 ? 1 : -1);
    // INFINITELY MANY: the second equation is an exact multiple of the first.
    let kInf = getRandomInt(2, 4);
    while (kInf === kNo) kInf = getRandomInt(2, 4);

    const sys = (e1: string, e2: string) => `$\\begin{cases} ${e1} \\\\ ${e2} \\end{cases}$`;
    const base = formatEq(A, B, C1);

    const optionsData = [
      { text: sys(base, formatEq(A * kNo, B * kNo, C2)), isCorrect: true, reason: '' },
      {
        text: sys(base, formatEq(A * kInf, B * kInf, kInf * C1)), isCorrect: false,
        reason: `multiplying the first equation in that system by $${kInf}$ gives the second equation, $${formatEq(A * kInf, B * kInf, kInf * C1)}$, so both equations describe the same line and the system has infinitely many solutions, not zero`
      },
      {
        text: sys(formatEq(A + 1, B, C1), base), isCorrect: false,
        reason: `the coefficients of $y$ in that system are equal, but the coefficients of $x$, $${A + 1}$ and $${A}$, are not, so the lines have different slopes and intersect at exactly one point`
      },
      {
        text: sys(base, formatEq(A, B + 1, C1 + 2)), isCorrect: false,
        reason: `the coefficients of $x$ in that system are equal, but the coefficients of $y$, $${B}$ and $${B + 1}$, are not, so the lines have different slopes and intersect at exactly one point`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);
    const scaledLhs = formatLhs(A * kNo, B * kNo);

    return {
      questionText: `Which of the following systems of linear equations has no solution?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. A system of two linear equations has no solution when the lines are parallel and distinct, that is, when the left side of one equation is a multiple of the left side of the other but the right sides are not the same multiple. In choice ${correctOption.letter}, multiplying both sides of the first equation, $${base}$, by $${kNo}$ gives $${formatEq(A * kNo, B * kNo, kNo * C1)}$. The second equation is $${formatEq(A * kNo, B * kNo, C2)}$. Both equations now have the left side $${scaledLhs}$, but that expression cannot equal both $${kNo * C1}$ and $${C2}$, so no pair $(x, y)$ satisfies both equations, and the system has no solution. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

// Helper: full equation "a x + b y = c" with clean signs.
function formatEq(a: number, b: number, c: number): string {
  return `${formatLhs(a, b)} = ${c}`;
}

// Helper: left-hand side "a x + b y" with clean signs and unit coefficients.
function formatLhs(a: number, b: number): string {
  const aStr = a === 1 ? "x" : a === -1 ? "-x" : `${a}x`;
  const bStr = b >= 0
    ? (b === 1 ? "+ y" : `+ ${b}y`)
    : (b === -1 ? "- y" : `- ${Math.abs(b)}y`);
  return `${aStr} ${bStr}`;
}
