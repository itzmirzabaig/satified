import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 868
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (3, 5), radius²: 9, point: (6, c) where c=5]
 * - Difficulty factors: [Substituting point into circle equation, solving for y-coordinate]
 * - Distractor patterns: [None - fill in the blank, single correct answer]
 * - Constraints: [Point (6, c) is horizontally aligned with center y-coordinate]
 * - Question type: [Text→Fill in the blank]
 * - Figure generation: [None]
 */

export const generator_868 = {
  metadata: {
    id: "868",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },
  
  // Fixed (Q1339): every draw put the point directly to the right of the center and asked for
  // its y-coordinate, so the answer was always the center's y-coordinate, and the center was
  // always in the first quadrant. The explanation also left numbers outside math ("Subtracting 9")
  // and wrote $(9)+(c-5)^{2}$ with stray parentheses. Now the point is the leftmost, rightmost,
  // highest or lowest point of the circle (so the answer is still unique), the question asks for
  // the missing x-coordinate or y-coordinate, the center can have negative or zero coordinates,
  // and every value in the explanation is typeset.
  generate: (): QuestionData => {
    // STEP 1: Center (h, k) and radius r. Coordinates may be negative or zero.
    const h = getRandomInt(-6, 8);
    const k = getRandomInt(-6, 8);
    const r = getRandomInt(2, 6);
    const rSquared = r * r;

    // "(x-3)^{2}", "(x+3)^{2}" or "x^{2}" depending on the sign of the center coordinate
    const sq = (v: string, c: number) =>
      c === 0 ? `${v}^{2}` : `(${v}${c > 0 ? '-' : '+'}${Math.abs(c)})^{2}`;
    const minus = (a: number, c: number) =>
      c === 0 ? `${a}` : `${a}${c > 0 ? '-' : '+'}${Math.abs(c)}`;
    const eqTex = `${sq('x', h)}+${sq('y', k)}=${rSquared}`;
    // Substituting a number a for x (or y) when the center coordinate is c: "(8-3)^{2}", or
    // "(-6)^{2}" when c = 0 (so a negative number is never squared without parentheses), and
    // the sentence that evaluates the difference.
    const sqNum = (a: number, c: number) => (c === 0 && a >= 0 ? `${a}^{2}` : `(${minus(a, c)})^{2}`);
    const since = (a: number, c: number) =>
      c === 0 ? `Since $${sqNum(a, c)}=${rSquared}$` : `Since $(${minus(a, c)})^{2}=${a - c < 0 ? `(${a - c})` : a - c}^{2}=${rSquared}$`;

    // STEP 2: Choose which extreme point of the circle the point (.., c) is. A point on the
    // circle with x = h + r or x = h - r must have y = k (and with y = k + r or y = k - r it
    // must have x = h), so the missing coordinate c is unique.
    const sign = getRandomElement([1, -1]);
    const askY = getRandomInt(0, 1) === 1;

    if (askY) {
      const px = h + sign * r;
      return {
        questionText: `In the $xy$-plane, the graph of the equation $${eqTex}$ is a circle. The point $(${px}, c)$, where $c$ is a constant, lies on this circle. What is the value of $c$?`,
        figureCode: null,
        options: [],
        correctAnswer: k.toString(),
        explanation: `The correct answer is ${k}. Since the point $(${px}, c)$ lies on the circle, substituting $x = ${px}$ and $y = c$ into the equation gives $${sqNum(px, h)}+${sq('c', k)}=${rSquared}$. ${since(px, h)}, this becomes $${rSquared}+${sq('c', k)}=${rSquared}$. Subtracting $${rSquared}$ from both sides gives $${sq('c', k)}=0$, ${k === 0 ? 'so $c=0$' : `so $${minus(0, k).replace(/^0/, 'c')}=0$ and $c=${k}$`}.`
      };
    }

    const py = k + sign * r;
    return {
      questionText: `In the $xy$-plane, the graph of the equation $${eqTex}$ is a circle. The point $(c, ${py})$, where $c$ is a constant, lies on this circle. What is the value of $c$?`,
      figureCode: null,
      options: [],
      correctAnswer: h.toString(),
      explanation: `The correct answer is ${h}. Since the point $(c, ${py})$ lies on the circle, substituting $x = c$ and $y = ${py}$ into the equation gives $${sq('c', h)}+${sqNum(py, k)}=${rSquared}$. ${since(py, k)}, this becomes $${sq('c', h)}+${rSquared}=${rSquared}$. Subtracting $${rSquared}$ from both sides gives $${sq('c', h)}=0$, ${h === 0 ? 'so $c=0$' : `so $${minus(0, h).replace(/^0/, 'c')}=0$ and $c=${h}$`}.`
    };
  }
};