import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1251
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [fractions: 7/8, 5/8, 4/7, 5/4, 7/4, 15/4, answer: 7/2]
 * - Difficulty factors: [Complex fraction clearing, no solution condition]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [p must make lines parallel]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: null
 *
 * REVIEW FIX (site question 775):
 * - The stem printed unreduced fractions such as 4/4 y, 6/6 and 8/2 (any
 *   numerator could share a factor with its denominator). Every fraction in the
 *   stem is now in lowest terms: a is odd and coprime to d, b is coprime to d,
 *   c is coprime to e, and the halves use odd numerators.
 * - The explanation did not open with the answer, printed unreduced fractions,
 *   and only compared ratios; it now rewrites both equations step by step and
 *   checks that the lines are distinct.
 * - Removed dead variables (mult, A2, B2, C2) whose integer check only caused
 *   pointless retries.
 */

export const generator_1251 = {
  metadata: {
    id: "1251",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (x: number, y: number): number => (y === 0 ? Math.abs(x) : gcd(y, x % y));
    const frac = (p: number, q: number): string => {
      const g = gcd(p, q);
      const P = Math.abs(p) / g, Q = q / g;
      const sign = p < 0 ? '-' : '';
      return Q === 1 ? `${sign}${P}` : `${sign}\\frac{${P}}{${Q}}`;
    };

    // First equation: (b/d)y - (a/d)x = c/e - (b/d)y
    //   -> (2b/d)y - (a/d)x = c/e  -> times d: -a x + 2b y = dc/e
    // Second equation: (a/2)x + h1/2 = p y + h2/2
    //   -> (a/2)x - p y = (h2 - h1)/2 -> times 2: a x - 2p y = h2 - h1
    // Times -1, the first is a x - 2b y = -dc/e, so the lines are parallel
    // exactly when p = b, and then they are distinct because -dc/e < 0 < h2 - h1.
    let a = 3, b = 2, d = 5, c = 2, e = 3;
    do {
      a = getRandomElement([3, 5, 7]);
      b = getRandomInt(2, 7);
      d = getRandomInt(4, 9);
    } while (gcd(a, d) !== 1 || gcd(b, d) !== 1 || a === d);
    do {
      c = getRandomInt(2, 7);
      e = getRandomInt(3, 8);
    } while (gcd(c, e) !== 1 || c === e);
    const h1 = getRandomElement([5, 7, 9, 11]);
    const h2 = h1 + 2 * getRandomInt(1, 3);       // odd, so h2/2 stays a fraction
    const p_answer = b;

    const eq1 = `\\frac{${b}}{${d}}y - \\frac{${a}}{${d}}x = \\frac{${c}}{${e}} - \\frac{${b}}{${d}}y`;
    const eq2 = `\\frac{${a}}{2}x + \\frac{${h1}}{2} = py + \\frac{${h2}}{2}`;

    const twoBoverD = frac(2 * b, d);
    const twoBoverDy = twoBoverD === '1' ? 'y' : `${twoBoverD}y`;
    const k1 = frac(d * c, e);                     // constant after multiplying by d
    const diff = h2 - h1;                          // even, positive

    const explanation = `The correct answer is ${p_answer}. Adding $\\frac{${b}}{${d}}y$ to both sides of the first equation gives $${twoBoverDy} - \\frac{${a}}{${d}}x = \\frac{${c}}{${e}}$, and multiplying both sides by $${d}$ gives $-${a}x + ${2 * b}y = ${k1}$. Multiplying both sides of this equation by $-1$ gives $${a}x - ${2 * b}y = -${k1}$. Subtracting $py$ and $\\frac{${h1}}{2}$ from both sides of the second equation gives $\\frac{${a}}{2}x - py = ${diff / 2}$, and multiplying both sides by $2$ gives $${a}x - 2py = ${diff}$. Both equations now have the same coefficient of $x$, so the lines are parallel exactly when the coefficients of $y$ are also equal: $-2p = -${2 * b}$, so $p = ${p_answer}$. With $p = ${p_answer}$, the left sides are identical but the right sides are $-${k1}$ and $${diff}$, which are different, so the lines are parallel and distinct and the system has no solution.`;

    return {
      questionText: `In the given system of equations, $p$ is a constant. If the system has no solution, what is the value of $p$? $$${eq1}$$ $$${eq2}$$`,
      figureCode: null,
      options: [],
      correctAnswer: `${p_answer}`,
      explanation
    };
  }
};
