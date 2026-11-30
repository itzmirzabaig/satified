import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1198
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [y-intercept: -6, point: (2,2), find w at x=20]
 * - Difficulty factors: [Find slope from two points, then evaluate at new x]
 * - Distractor patterns: [Fill in blank]
 * - Constraints: [Slope calculation, point-slope form]
 * - Question type: [Text to fill in blank]
 * - Figure generation: [None]
 *
 * REVIEW FIX: the explanation did not open with "The correct answer is",
 * printed "4x -6" and "4(20) -6", could print "1x" when the slope was 1, and
 * divided by 1 when the point had x = 1. The slope is now at least 2 and the
 * point has an x-coordinate of 2 or more.
 */

export const generator_1198 = {
  metadata: {
    id: "1198",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Redraw until the slope is a whole number of at least 2.
    let drop = 6; // the y-intercept is -drop
    let xPoint = 2;
    let yPoint = 2;
    for (let t = 0; t < 500; t++) {
      const dr = getRandomInt(2, 10);
      const xp = getRandomInt(2, 5);
      const yp = getRandomInt(1, 10);
      const m = (yp + dr) / xp;
      if (!Number.isInteger(m) || m < 2) continue;
      drop = dr; xPoint = xp; yPoint = yp;
      break;
    }
    const slope = (yPoint + drop) / xPoint;
    const targetX = getRandomInt(15, 25);
    const w = slope * targetX - drop;

    return {
      questionText: `In the $xy$-plane, line $k$ intersects the $y$-axis at the point $(0, -${drop})$ and passes through the point $(${xPoint}, ${yPoint})$. If the point $(${targetX}, w)$ lies on line $k$, what is the value of $w$?`,
      figureCode: null,
      options: [],
      correctAnswer: w.toString(),
      explanation: `The correct answer is ${w}. From the point $(0, -${drop})$ to the point $(${xPoint}, ${yPoint})$, the value of $y$ increases by $${yPoint} - (-${drop}) = ${yPoint + drop}$ and the value of $x$ increases by $${xPoint}$, so the slope of line $k$ is $\\frac{${yPoint + drop}}{${xPoint}} = ${slope}$. Since line $k$ intersects the $y$-axis at $(0, -${drop})$, its equation is $y = ${slope}x - ${drop}$. Substituting $${targetX}$ for $x$ and $w$ for $y$ gives $w = ${slope}(${targetX}) - ${drop} = ${slope * targetX} - ${drop} = ${w}$.`
    };
  }
};
