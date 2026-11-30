import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1195
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: a in [3,12], b in [-15,-5], c in [10,30], translate down [2,6]]
 * - Difficulty factors: [Translation down k units affects y, find new x-intercept]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Translation down k: replace y with y+k in ax+by=c, giving ax+by = c - b*k]
 * - Question type: [Text -> Fill in blank]
 * - Figure generation: [None]
 *
 * FIXES:
 *  1. FILLIN_FORMAT: the fill-in correctAnswer is now a plain integer or an
 *     "a/b" string (no LaTeX), so the grader accepts what a student types. The
 *     \frac{} rendering is kept for the explanation's $...$ math only.
 *  2. Question text tells the student to enter a fraction or decimal.
 *  3. Integer-only arithmetic; answer reduced to lowest terms. Because b < 0,
 *     newC = c - b*k = c + |b|*k > 0 for every draw, so the intercept is a
 *     positive value and the sign never lands on the denominator.
 *  4. REVIEW FIX: answers like 120/11 (6 characters, repeating decimal) could
 *     not be typed in the 5 character answer box; now redrawn until the
 *     fraction or its exact decimal fits. The equation printed "8x -15y"
 *     (now "8x - 15y") and the explanation did not open with
 *     "The correct answer is".
 */

export const generator_1195 = {
  metadata: {
    id: "1195",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);

    // Exact decimal string of num/den if it terminates within 4 places, else null.
    const exactDecimal = (num: number, den: number): string | null => {
      for (let p = 0; p <= 4; p++) {
        const scaled = (num * 10 ** p) / den;
        if (Number.isInteger(scaled)) return (scaled / 10 ** p).toString();
      }
      return null;
    };

    let a = 8, bAbs = 15, c = 12, translation = 5, newC = 87, num = 87, den = 8;
    let answerStr = '87/8';
    let decimalStr: string | null = null;
    for (let t = 0; t < 500; t++) {
      // STEP 1: Generate random values
      const A = getRandomInt(3, 12);
      const B = getRandomInt(5, 15); // the equation uses -B, as in the original
      const C = getRandomInt(10, 30);
      const k = getRandomInt(2, 6);

      // STEP 2: Original Ax - By = C, translated DOWN k units.
      // Down k replaces y with y + k: Ax - B(y+k) = C  =>  Ax - By = C + B*k.
      const nc = C + B * k;

      // STEP 3: New x-intercept (set y = 0): x = nc / A, reduced.
      const g = gcd(nc, A) || 1;
      const n = nc / g;
      const d = A / g;
      const ans = d === 1 ? `${n}` : `${n}/${d}`;
      const dec = d === 1 ? null : exactDecimal(n, d);
      // The answer box takes 5 characters: the fraction or its exact decimal must fit.
      if (ans.length > 5 && !(dec !== null && dec.length <= 5)) continue;

      a = A; bAbs = B; c = C; translation = k; newC = nc; num = n; den = d;
      answerStr = ans; decimalStr = dec;
      break;
    }

    const isInteger = den === 1;
    const answerTex = isInteger ? `${num}` : `\\frac{${num}}{${den}}`;
    const shift = bAbs * translation;
    const divisor = a / den;

    // Show the raw intercept fraction, then the reduced form only when it differs.
    const rawFrac = `\\frac{${newC}}{${a}}`;
    const finalChain = divisor === 1 ? rawFrac : `${rawFrac} = ${answerTex}`;
    const decimalNote = decimalStr !== null && decimalStr.length <= 5 ? ` (or ${decimalStr})` : '';

    return {
      questionText: `The graph of $${a}x - ${bAbs}y = ${c}$ is translated down ${translation} units in the $xy$-plane. What is the $x$-coordinate of the $x$-intercept of the resulting graph? (Enter your answer as a fraction or decimal.)`,
      figureCode: null,
      options: [],
      correctAnswer: answerStr,
      explanation: `The correct answer is $${answerTex}$${decimalNote}. Translating the graph down ${translation} units replaces $y$ with $y + ${translation}$, giving $${a}x - ${bAbs}(y + ${translation}) = ${c}$. Distributing gives $${a}x - ${bAbs}y - ${shift} = ${c}$, and adding $${shift}$ to both sides gives $${a}x - ${bAbs}y = ${newC}$. The $x$-intercept is where $y = 0$, so $${a}x = ${newC}$, which gives $x = ${finalChain}$.`
    };
  }
};
