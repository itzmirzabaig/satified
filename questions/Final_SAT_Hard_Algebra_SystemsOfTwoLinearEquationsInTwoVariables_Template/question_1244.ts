import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1244
 * Skill: Systems Of Two Linear Equations In Two Variables
 * Difficulty: Hard
 *
 * Intent: A system of two linear equations in x and y where the second
 * equation contains a constant parameter r. The system has NO solution, so
 * the two lines are parallel (equal slopes) but distinct (different
 * intercepts). Solve for r. Fill-in-the-blank.
 *
 * Rebuild notes (was IMPORT_FAIL):
 * - Original figure used nested IIFEs with a corrupted expression
 *   (`const y = ((num);`) that failed to parse — rebuilt as a plain SVG
 *   template literal drawing the two ACTUAL parallel lines.
 * - Original answer (r = -2*den) was mathematically wrong; the slope-match
 *   condition gives r = 4*den. Re-derived below.
 * - Removed the SVG figure per review — the system is stated in the stem as
 *   display math, so the question remains fully answerable; the graph-building
 *   code went with it.
 */

export const generator_1244 = {
  metadata: {
    id: "1244",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Slope of both lines is num/den.
    const num = getRandomInt(2, 6);   // 2..6
    const den = getRandomInt(2, 5);   // 2..5
    const b1 = getRandomInt(1, 5);    // eq1 constant driver (positive)
    const c2 = getRandomInt(1, 5);    // eq2 constant (positive)

    // Displayed system:
    //   eq1:  (2*num)x - (2*den)y = 2*b1   ->  y = (num/den)x - (b1/den),  slope num/den
    //   eq2:  -(4*num)x + r*y = c2         ->  y = (4*num/r)x + (c2/r),    slope 4*num/r
    // No solution => slopes equal and lines distinct.
    //   num/den = 4*num/r  =>  r = 4*den   (num != 0 always).
    // Distinctness: intercepts differ because -b1/den < 0 < c2/(4*den) for all
    // draws (b1, c2 > 0), so the lines are never identical -> exactly one
    // "no solution" case for every draw. GCD/collision guards unnecessary.
    const r_answer = 4 * den;

    const a1 = 2 * num;   // >= 4
    const b1coef = 2 * den; // >= 4
    const c1 = 2 * b1;    // >= 2
    const a2 = 4 * num;   // >= 8

    const eq1 = `${a1}x - ${b1coef}y = ${c1}`;
    const eq2 = `-${a2}x + ry = ${c2}`;

    // Review fix: the explanation used to print unreduced fractions such as
    // y = 4/2 x - 4/2, said "cross-multiplying" (hyphenated), and did not open
    // with "The correct answer is N." Fractions are now reduced (whole numbers
    // shown as integers, a slope of 1 shown as plain x) and the steps rewritten.
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const frac = (p: number, q: number): string => {
      const g = gcd(p, q);
      const P = p / g, Q = q / g;
      return Q === 1 ? `${P}` : `\\frac{${P}}{${Q}}`;
    };
    const gS = gcd(num, den);
    const sP = num / gS, sQ = den / gS;            // reduced slope sP/sQ
    const slopeTex = frac(num, den);
    const slopeX = sQ === 1 ? (sP === 1 ? 'x' : `${sP}x`) : `${slopeTex}x`;
    const int1 = frac(b1, den);                    // first line: y-intercept is -int1
    const int2 = frac(c2, r_answer);               // second line: y-intercept is +int2
    const solveR = sQ === 1
      ? (sP === 1
          ? `Setting the slopes equal gives $\\frac{${a2}}{r} = 1$, so $r = ${r_answer}$.`
          : `Setting the slopes equal gives $\\frac{${a2}}{r} = ${sP}$. Multiplying both sides by $r$ gives $${a2} = ${sP}r$, so $r = \\frac{${a2}}{${sP}} = ${r_answer}$.`)
      : (sP === 1
          ? `Setting the slopes equal gives $\\frac{${a2}}{r} = ${slopeTex}$. Multiplying both sides by $${sQ}r$ gives $${a2 * sQ} = r$, so $r = ${r_answer}$.`
          : `Setting the slopes equal gives $\\frac{${a2}}{r} = ${slopeTex}$. Multiplying both sides by $${sQ}r$ gives $${a2 * sQ} = ${sP}r$, so $r = \\frac{${a2 * sQ}}{${sP}} = ${r_answer}$.`);

    return {
      questionText: `In the given system of equations, $r$ is a constant. If the system has no solution, what is the value of $r$? $$\\begin{aligned} ${eq1} \\\\ ${eq2} \\end{aligned}$$`,
      figureCode: null,
      options: [],
      correctAnswer: r_answer.toString(),
      explanation: `The correct answer is ${r_answer}. A system of two linear equations has no solution when the two lines are parallel and distinct, which means they have equal slopes and different $y$-intercepts. Solving the first equation for $y$ gives $y = ${slopeX} - ${int1}$, so its slope is $${slopeTex}$. Solving the second equation for $y$ gives $y = \\frac{${a2}}{r}x + \\frac{${c2}}{r}$, so its slope is $\\frac{${a2}}{r}$. ${solveR} With $r = ${r_answer}$, the $y$-intercepts are $-${int1}$ and $${int2}$, which are unequal, so the lines are parallel and distinct and the system has no solution.`
    };
  }
};