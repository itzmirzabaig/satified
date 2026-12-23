import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 818
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slopes: 16, various intercepts]
 * - Difficulty factors: [Identify parallel lines]
 * - Distractor patterns: [A, B, C, D systems]
 * - Constraints: [Same slope = parallel = no solution]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED (both equations in each option rendered on one line — same as
 * Q814/Q308/Q310/Q316): each option was TWO adjacent $...$ segments, which
 * HTML runs together inline. Each option is now ONE $...$ aligned block:
 * second equation below the first, equals signs aligned.
 */

export const generator_818 = {
  metadata: {
    id: "818",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1289): the explanation walked through options "A. B. C. D." in a fixed order that did
  // not match the shuffled letters (it could say C was parallel and then "the correct option is B"),
  // used "Let's", "non-zero", "0 vs" and markdown style line breaks, wrote y-intercept outside math,
  // and had no "Choice X is incorrect because" reasons. Two wrong choices (x = a with y = b, and a
  // horizontal line with a sloped line) were no real slips, and it always asked for no solution.
  // Now it asks for no solution or for infinitely many solutions, the parallel system and the
  // same line system are both written with a scaled second equation so the student must divide,
  // and each wrong choice is a real slip (equal slopes without checking intercepts, a shared
  // y-intercept taken as decisive, perpendicular slopes confused with parallel ones). Reasons
  // name their values and the explanation follows the standard format.
  generate: (): QuestionData => {
    const mode: 'none' | 'infinite' = getRandomElement(['none', 'infinite'] as const);
    const sgn = () => getRandomElement([-1, 1]);

    // Parallel system: y = m x + b1 and k y = k m x + k b2 with b2 != b1.
    const m = sgn() * getRandomInt(2, 9);
    const b1 = sgn() * getRandomInt(1, 12);
    let b2 = sgn() * getRandomInt(1, 12);
    while (b2 === b1) b2 = sgn() * getRandomInt(1, 12);
    const k = getRandomInt(2, 5);

    // Same line system: y = n x + c and j y = j n x + j c.
    let n = sgn() * getRandomInt(2, 9);
    while (n === m) n = sgn() * getRandomInt(2, 9);
    const c = sgn() * getRandomInt(1, 12);
    const j = getRandomInt(2, 5);

    // Shared y-intercept system: y = a1 x + d and y = a2 x + d with a1 != a2.
    const a1 = sgn() * getRandomInt(2, 9);
    let a2 = sgn() * getRandomInt(2, 9);
    while (a2 === a1) a2 = sgn() * getRandomInt(2, 9);
    const d = sgn() * getRandomInt(1, 12);

    // Perpendicular system: y = s x + e1 and y = -(1/s) x + e2 with e1 != e2.
    const s = sgn() * getRandomInt(2, 6);
    const e1 = sgn() * getRandomInt(1, 12);
    let e2 = sgn() * getRandomInt(1, 12);
    while (e2 === e1) e2 = sgn() * getRandomInt(1, 12);

    const term = (a: number) => (a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`);
    const lin = (a: number, b: number) => `${term(a)}${b > 0 ? ` + ${b}` : b < 0 ? ` - ${-b}` : ''}`;
    const perpSlope = s > 0 ? `-\\frac{1}{${s}}` : `\\frac{1}{${-s}}`;
    const perpRhs = `${perpSlope}x${e2 > 0 ? ` + ${e2}` : ` - ${-e2}`}`;
    const sys = (l1: string, r1: string, l2: string, r2: string) =>
      `$\\begin{aligned} ${l1} &= ${r1} \\\\ ${l2} &= ${r2} \\end{aligned}$`;

    const parallelText = sys('y', lin(m, b1), `${k}y`, lin(k * m, k * b2));
    const sameText = sys('y', lin(n, c), `${j}y`, lin(j * n, j * c));
    const sharedText = sys('y', lin(a1, d), 'y', lin(a2, d));
    const perpText = sys('y', lin(s, e1), 'y', perpRhs);

    const divPar = `dividing both sides of $${k}y = ${lin(k * m, k * b2)}$ by $${k}$ gives $y = ${lin(m, b2)}$`;
    const divSame = `dividing both sides of $${j}y = ${lin(j * n, j * c)}$ by $${j}$ gives $y = ${lin(n, c)}$`;
    const perpReason = `the slopes $${s}$ and $${perpSlope}$ are negative reciprocals, so the lines are perpendicular and cross at exactly one point; perpendicular lines are not parallel, so this system has exactly one solution`;

    const optionsData = mode === 'none'
      ? [
          { text: parallelText, isCorrect: true, reason: '' },
          { text: sameText, isCorrect: false,
            reason: `${divSame}, which is the same as the first equation; the slopes are both $${n}$, but the $y$-intercepts are also both $${c}$, so the equations describe the same line and the system has infinitely many solutions` },
          { text: sharedText, isCorrect: false,
            reason: `the slopes $${a1}$ and $${a2}$ are different, so the lines cross at exactly one point, $(0, ${d})$; sharing the $y$-intercept $${d}$ does not make the lines parallel` },
          { text: perpText, isCorrect: false, reason: perpReason }
        ]
      : [
          { text: sameText, isCorrect: true, reason: '' },
          { text: parallelText, isCorrect: false,
            reason: `${divPar}; both lines have slope $${m}$, but the $y$-intercepts $${b1}$ and $${b2}$ are different, so the lines are parallel and the system has no solution` },
          { text: sharedText, isCorrect: false,
            reason: `the lines share the $y$-intercept $${d}$ but have different slopes, $${a1}$ and $${a2}$, so they cross only at $(0, ${d})$ and the system has exactly one solution` },
          { text: perpText, isCorrect: false, reason: perpReason }
        ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const solution = mode === 'none'
      ? `A system of two linear equations has no solution when its lines are parallel, which means they have the same slope and different $y$-intercepts. ` +
        `In choice ${correctOption.letter}, ${divPar}. Both lines have slope $${m}$, and their $y$-intercepts are $${b1}$ and $${b2}$, which are different. ` +
        `So the lines are parallel and never meet, and the system has no solution.`
      : `A system of two linear equations has infinitely many solutions when both equations describe the same line. ` +
        `In choice ${correctOption.letter}, ${divSame}, which is identical to the first equation, $y = ${lin(n, c)}$. ` +
        `Both lines have slope $${n}$ and $y$-intercept $${c}$, so every point on the line satisfies both equations, and the system has infinitely many solutions.`;

    const explanation =
      `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `Which of the following systems of linear equations has ${mode === 'none' ? 'no solution' : 'infinitely many solutions'}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
