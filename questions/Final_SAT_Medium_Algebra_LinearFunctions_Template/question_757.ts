import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 757
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [two points on a line, slope a reduced fraction, integer intercept]
 * - Difficulty factors: [Finding equation from two points with a fractional slope]
 * - Distractor patterns: [A = wrong-sign slope, B = reciprocal-magnitude slope, D = wrong intercept]
 * - Constraints: [Points must give a clean reduced fractional slope and integer intercept]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * REBUILT (generate internals):
 * - Answer-first, all-integer construction. Slope s*p/q with gcd(p,q)=1 and q>1
 *   (genuine, already-reduced fraction, never +/-1). x-coordinates are chosen as
 *   multiples of q so both points AND the y-intercept are integers -> the slope
 *   recomputed in the explanation, (y2-y1)/(x2-x1), reduces to exactly s*p/q.
 * - Distractors are constructed to differ from the answer and from each other
 *   (wrong sign, reciprocal magnitude, wrong intercept) and a bounded (<=50)
 *   retry re-rolls the draw if any two rendered option strings ever collide.
 * - Removed the old rounding of a non-integer intercept (source of DUP_OPTIONS,
 *   LETTER_MISMATCH and the "+--1" SIGN_GLITCH). Intercept terms are formatted
 *   with a helper so no "+-" ever appears.
 */

export const generator_757 = {
  metadata: {
    id: "757",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed (Q1228): choices were plain text, not typeset; every reason was generic and named no
  // values; the wrong intercept choice was the answer's intercept plus a random 1 to 3 (no real
  // slip); the explanation put positive numbers in parentheses and skipped the intercept step
  // ("using point-slope form gives the y-intercept"); the function was always f, the first point
  // always had a negative x and the second a positive x. Now the function name, the points and
  // their order vary, choices are typeset, each wrong choice is a real slip whose reason names its
  // value, and the explanation solves for the intercept step by step.
  generate: (): QuestionData => {
    const p = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const term = (c: number) => (c < 0 ? ` - ${-c}` : ` + ${c}`);
    // Slope s*n/d as TeX (d === 1 gives a whole number; n/d is always reduced here).
    const slopeTex = (s: number, n: number, d: number) =>
      `${s < 0 ? '-' : ''}${d === 1 ? `${n}` : `\\frac{${n}}{${d}}`}`;

    // Reduced slope magnitudes p/q with q > 1, so the slope is a genuine fraction.
    const fractionShapes = [
      { n: 1, d: 2 }, { n: 3, d: 2 }, { n: 5, d: 2 },
      { n: 1, d: 3 }, { n: 2, d: 3 }, { n: 4, d: 3 },
      { n: 1, d: 4 }, { n: 3, d: 4 }
    ];

    for (let attempt = 0; attempt < 500; attempt++) {
      const fn = getRandomElement(['f', 'g', 'h']);
      const { n, d } = getRandomElement(fractionShapes);
      const s = getRandomElement([1, -1]);
      const b = getRandomElement([1, -1]) * getRandomInt(1, 9);

      // x-coordinates are nonzero multiples of d, so every coordinate and the intercept are integers.
      const t1 = getRandomElement([-3, -2, -1, 1, 2, 3]);
      const t2 = getRandomElement([-3, -2, -1, 1, 2, 3]);
      if (t1 === t2) continue;
      const x1 = d * t1, x2 = d * t2;
      const y1 = s * n * t1 + b, y2 = s * n * t2 + b;
      // No zero coordinates, so the slope fraction never shows "- 0".
      if (y1 === 0 || y2 === 0 || Math.abs(y1) > 20 || Math.abs(y2) > 20) continue;

      const P = s * n * t2;           // slope times x2, an integer
      const bSlip = y2 + P;           // moved P across without changing its sign
      if (bSlip === 0 || bSlip === b) continue;

      const mTex = slopeTex(s, n, d);
      const eq = (slope: string, c: number) => `$${fn}(x) = ${slope}x${term(c)}$`;

      const optionsData = [
        { text: eq(mTex, b), isCorrect: true, reason: '' },
        { text: eq(slopeTex(-s, n, d), b), isCorrect: false,
          reason: `its slope, $${slopeTex(-s, n, d)}$, has the wrong sign, which results from subtracting the $y$-coordinates in one order and the $x$-coordinates in the other order` },
        { text: eq(slopeTex(s, d, n), b), isCorrect: false,
          reason: `its slope, $${slopeTex(s, d, n)}$, is the change in $x$ divided by the change in $y$, which is the reciprocal of the slope $${mTex}$` },
        { text: eq(mTex, bSlip), isCorrect: false,
          reason: `its constant term, $${bSlip}$, results from moving $${P}$ to the other side of $${y2} = ${P} + b$ without changing its sign, which gives $b = ${y2} + ${p(P)}$ instead of $b = ${y2} - ${p(P)}$` }
      ];
      if (new Set(optionsData.map(o => o.text)).size < 4) continue;

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const dy = y2 - y1, dx = x2 - x1;
      const raw = `\\frac{${dy}}{${dx}}`;
      // Show the reduced slope after the raw quotient unless the two are written the same way.
      const slopeLine = raw === mTex ? raw : `${raw} = ${mTex}`;

      const solution = `The slope of the graph is the change in $y$ divided by the change in $x$: $\\frac{${y2} - ${p(y1)}}{${x2} - ${p(x1)}} = ${slopeLine}$. ` +
        `Write $${fn}(x) = ${mTex}x + b$, where $b$ is a constant. Substituting the point $(${x2}, ${y2})$ gives $${y2} = ${mTex}(${x2}) + b$, or $${y2} = ${P} + b$, so $b = ${y2} ${P < 0 ? '+' : '-'} ${Math.abs(P)} = ${b}$. ` +
        `Therefore, $${fn}(x) = ${mTex}x${term(b)}$.`;

      return {
        questionText: `In the $xy$-plane, the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$ lie on the graph of the linear function $${fn}$. Which equation defines $${fn}$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_757: no valid draw');
  }
};
