import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1253
 * Skill: Systems Of Two Linear Equations In Two Variables
 * Difficulty: Hard
 *
 * Description: Given a system of equations, find the value of 30x.
 * Fixes:
 * - Ensures x is a fraction compatible with "30x" (e.g., x = k/30, k/3, etc.).
 *
 * REVIEW FIX (site question 777):
 * - The explanation was a bold numbered outline with HTML line breaks, never
 *   actually solved the system ("Multiply equations or substitute"), and showed
 *   x as a rounded decimal with "=" (x = 0.6667 for 20/30). It now eliminates
 *   y step by step with exact numbers and reduced fractions.
 * - Coefficients of 1 or -1 printed as "1x" or "- 1y"; equations are now
 *   formatted with a helper that writes x, -x, y and -y.
 */
export const generator_1253 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const frac = (p: number, q: number): string => {
      if (q < 0) { p = -p; q = -q; }
      const g = gcd(p, q);
      const P = Math.abs(p) / g, Q = q / g;
      const sign = p < 0 ? '-' : '';
      return Q === 1 ? `${sign}${P}` : `${sign}\\frac{${P}}{${Q}}`;
    };
    const term = (c: number, v: string, first: boolean): string => {
      const abs = Math.abs(c);
      const body = abs === 1 ? v : `${abs}${v}`;
      if (first) return c < 0 ? `-${body}` : body;
      return c < 0 ? `- ${body}` : `+ ${body}`;
    };
    const fmtEq = (A: number, B: number, C: number): string =>
      `${term(A, 'x', true)} ${term(B, 'y', false)} = ${C}`;

    // Answer-first: 30x is a whole number, so x = answer/30.
    const answer = getRandomInt(20, 80);
    const xNum = answer;                  // x = xNum / 30
    const y = getRandomInt(2, 6);

    const m1 = getRandomElement([1, 2, 3]);
    const m2 = getRandomElement([-1, -2]);

    // y = m x + b  ->  -m x + y = b, scaled by 30: -30m x + 30 y = 30y - m*answer,
    // then reduced and made to start with a positive x coefficient.
    const makeStandard = (m: number): [number, number, number] => {
      let A = -30 * m;
      let B = 30;
      let C = 30 * y - m * xNum;
      const common = gcd(A, gcd(B, C));
      A /= common; B /= common; C /= common;
      if (A < 0) { A = -A; B = -B; C = -C; }
      return [A, B, C];
    };

    const [A1, B1, C1] = makeStandard(m1);
    const [A2, B2, C2] = makeStandard(m2);
    const eq1 = fmtEq(A1, B1, C1);
    const eq2 = fmtEq(A2, B2, C2);

    // Eliminate y: scale both equations by positive numbers so the y
    // coefficients become L or -L, then add (opposite signs) or subtract.
    const L = Math.abs(B1 * B2) / gcd(B1, B2);
    const k1 = L / Math.abs(B1);
    const k2 = L / Math.abs(B2);
    const sA1 = A1 * k1, sB1 = B1 * k1, sC1 = C1 * k1;
    const sA2 = A2 * k2, sB2 = B2 * k2, sC2 = C2 * k2;
    const adding = sB1 !== sB2;
    const Q = adding ? sA1 + sA2 : sA1 - sA2;   // nonzero: the slopes differ
    const R = adding ? sC1 + sC2 : sC1 - sC2;
    const xTex = frac(R, Q);

    const steps: string[] = [];
    if (k1 !== 1) steps.push(`Multiplying both sides of the first equation by $${k1}$ gives $${fmtEq(sA1, sB1, sC1)}$.`);
    if (k2 !== 1) steps.push(`Multiplying both sides of the second equation by $${k2}$ gives $${fmtEq(sA2, sB2, sC2)}$.`);
    const p = (v: number): string => (v < 0 ? `(${v})` : `${v}`);
    const now = steps.length ? 'now ' : '';
    const combine = adding
      ? `The coefficients of $y$ are ${now}opposites, so adding the equations eliminates $y$ and gives $${term(Q, 'x', true)} = ${sC1} + ${p(sC2)}$, or $${term(Q, 'x', true)} = ${R}$.`
      : `The coefficients of $y$ are ${now}equal, so subtracting the second equation from the first eliminates $y$ and gives $${term(Q, 'x', true)} = ${sC1} - ${p(sC2)}$, or $${term(Q, 'x', true)} = ${R}$.`;
    const explanation = `The correct answer is ${answer}. One way to find $x$ is to eliminate $y$. ${steps.join(' ')}${steps.length ? ' ' : ''}${combine}${Q === 1 ? '' : ` Dividing both sides by $${Q}$ gives $x = ${xTex}$.`} Therefore, $30x = 30 \\cdot ${xTex} = ${answer}$.`;

    return {
      questionText: `$$\\begin{cases} ${eq1} \\\\ ${eq2} \\end{cases}$$ The solution to the given system of equations is $(x, y)$. What is the value of $30x$?`,
      figureCode: null,
      options: [], // Fill-in-the-blank
      correctAnswer: answer.toString(),
      explanation
    };
  }
};
