import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1318
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coordinates: single digit, vertical diameter]
 * - Difficulty factors: [Finding center from diameter endpoints, radius calculation]
 * - Constraints: [Vertical diameter means same x-coordinate]
 * - Question type: [Conceptual→Fill in blank]
 * - Figure generation: [None]
 *
 * FIXED (review of site question 842):
 * - Before: the explanation used \\\\frac and \\\\right (four backslashes), so it
 *   rendered "Extra \left or missing \right" errors and the letters f r a c;
 *   negative endpoints showed as "10 - -4"; the equation could show (y-0) or
 *   (y--3) because the sign was hard coded; xy-plane was outside math; the
 *   explanation did not start with the answer; the diameter was always vertical.
 * - Now: one straight path with integer center and radius by construction,
 *   signed terms built by a helper, a vertical or horizontal diameter at random,
 *   and a plain step by step explanation that starts with the answer.
 */

export const generator_1318 = {
  metadata: {
    id: "1318",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // (v - c)^2 with the correct sign; c = 0 collapses to v^2.
    const term = (v: string, c: number): string => {
      if (c === 0) return `${v}^{2}`;
      return `(${v}${c > 0 ? '-' : '+'}${Math.abs(c)})^{2}`;
    };
    // Wrap negatives in parentheses inside sums and differences.
    const p = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    const vertical = shuffle([true, false])[0];
    // Nonzero, so no midpoint sum shows a + 0 term.
    let fixed = 0;
    while (fixed === 0) fixed = getRandomInt(-8, 8);   // shared coordinate of both endpoints
    let radius = 0, lo = 0, hi = 0;
    while (lo === 0 || hi === 0) {
      radius = getRandomInt(3, 10);
      lo = getRandomInt(-10, 4);               // smaller varying coordinate
      hi = lo + 2 * radius;                    // even diameter, so the center is an integer
    }
    const mid = lo + radius;
    const diameter = 2 * radius;

    const P1 = vertical ? `(${fixed}, ${lo})` : `(${lo}, ${fixed})`;
    const P2 = vertical ? `(${fixed}, ${hi})` : `(${hi}, ${fixed})`;
    const h = vertical ? fixed : mid;
    const k = vertical ? mid : fixed;
    const eq = `${term('x', h)}+${term('y', k)}=r^{2}`;

    const midCalc = vertical
      ? `\\left(\\frac{${fixed} + ${p(fixed)}}{2}, \\frac{${lo} + ${p(hi)}}{2}\\right) = (${h}, ${k})`
      : `\\left(\\frac{${lo} + ${p(hi)}}{2}, \\frac{${fixed} + ${p(fixed)}}{2}\\right) = (${h}, ${k})`;
    const sameCoord = vertical ? '$x$-coordinate' : '$y$-coordinate';
    const diffCoord = vertical ? '$y$-coordinates' : '$x$-coordinates';

    return {
      questionText: `A circle in the $xy$-plane has a diameter with endpoints $${P1}$ and $${P2}$. An equation of this circle is $${eq}$, where $r$ is a positive constant. What is the value of $r$?`,
      figureCode: null,
      options: [],
      correctAnswer: radius.toString(),
      explanation: `The correct answer is ${radius}. The center of a circle is the midpoint of any diameter, so the center is $${midCalc}$, which matches the equation $${eq}$. Both endpoints have the same ${sameCoord}, $${fixed}$, so the length of the diameter is the difference of their ${diffCoord}: $${hi} - ${p(lo)} = ${diameter}$. The radius is half the diameter, so $r = \\frac{${diameter}}{2} = ${radius}$.`
    };
  }
};
