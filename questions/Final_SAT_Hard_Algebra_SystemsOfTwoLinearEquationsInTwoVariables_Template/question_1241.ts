import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1241
 * Skill: Systems Of Two Linear Equations In Two Variables
 * Difficulty: Hard
 *
 * Intent (from original analysis):
 * - System in variables w and r with a constant p.
 * - The system has NO SOLUTION -> the two lines are parallel but distinct.
 * - Fill-in-the-blank: find the value of p.
 *
 * Math:
 *   eq1:  p*w - den*r = b1
 *   eq2:  num*w - den*r = c2
 *   Both equations share the r-coefficient (-den), so parallel-lines
 *   requires the w-coefficients to match: p/num = (-den)/(-den) = 1  =>  p = num.
 *   Distinct (no solution, not infinitely many) requires b1 != c2, which is
 *   guaranteed by constructing c2 = b1 + positive offset.
 *
 * Fixes vs. corrupted original:
 * - Repaired import path (../../study/types).
 * - eq1 now shows the literal symbol p (was hard-coded to the numeric answer).
 * - Removed the SVG figure per review — the system is stated in the stem as
 *   display math, so the question remains fully answerable; the graph-building
 *   code went with it.
 * - Removed dangling duplicate comment block at end of file.
 */

export const generator_1241 = {
  metadata: {
    id: "1241",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the explanation did not start with the answer, used hyphenated
    // "$w$- and $r$-coefficients", and both equations always had the same
    // r-coefficient, so p was just copied from the second equation. Now the
    // r-coefficients differ by a factor k, so the student must find the multiple.
    const den = getRandomInt(2, 9);
    const k = getRandomInt(2, 4);
    const firstIsBigger = Math.random() < 0.5;

    // eq1: p w - r1 r = b1      eq2: num w - r2 r = c2
    // Parallel lines need p / num = r1 / r2.
    let r1: number, r2: number, num: number, p: number;
    if (firstIsBigger) {
      r1 = k * den; r2 = den;
      num = getRandomInt(3, 15);
      p = k * num;
    } else {
      r1 = den; r2 = k * den;
      num = k * getRandomInt(2, 7);
      p = num / k;
    }

    // Distinct lines (no solution rather than infinitely many): the constants
    // must not be in the same ratio, b1 / c2 != r1 / r2.
    let b1 = getRandomInt(2, 12);
    let c2 = getRandomInt(2, 12);
    let guard = 0;
    while (b1 * r2 === c2 * r1 && guard++ < 50) {
      b1 = getRandomInt(2, 12);
      c2 = getRandomInt(2, 12);
    }
    if (b1 * r2 === c2 * r1) c2 = c2 + 1; // unreachable in practice; keeps lines distinct

    const eq1 = `pw - ${r1}r = ${b1}`;
    const eq2 = `${num}w - ${r2}r = ${c2}`;

    // Explanation: scale the equation with the smaller r-coefficient by k.
    const scaleStep = firstIsBigger
      ? `Multiplying both sides of the second equation by $${k}$ gives $${k * num}w - ${k * r2}r = ${k * c2}$, which has the same coefficient of $r$ as the first equation, $-${r1}$. For the lines to be parallel, the coefficients of $w$ must also be equal, so $p = ${p}$. Then the first equation is $${p}w - ${r1}r = ${b1}$ and the scaled second equation is $${p}w - ${r1}r = ${k * c2}$`
      : `Multiplying both sides of the first equation by $${k}$ gives $${k}pw - ${k * r1}r = ${k * b1}$, which has the same coefficient of $r$ as the second equation, $-${r2}$. For the lines to be parallel, the coefficients of $w$ must also be equal, so $${k}p = ${num}$ and $p = ${p}$. Then the scaled first equation is $${num}w - ${r2}r = ${k * b1}$ and the second equation is $${num}w - ${r2}r = ${c2}$`;
    const [lhsA, lhsB] = firstIsBigger ? [b1, k * c2] : [k * b1, c2];

    return {
      questionText: `In the given system of equations, $p$ is a constant. If the system has no solution, what is the value of $p$? $$${eq1}$$ $$${eq2}$$`,
      figureCode: null,
      options: [],
      correctAnswer: p.toString(),
      explanation: `The correct answer is ${p}. A system of two linear equations has no solution when the lines are parallel and distinct, that is, when the coefficients of $w$ and $r$ in one equation are the same multiple of those in the other equation but the constants are not. ${scaleStep}. The left sides are the same, but $${lhsA} \\ne ${lhsB}$, so no pair $(w, r)$ satisfies both equations, and the system has no solution.`
    };
  }
};
