import { getRandomInt, getRandomElement, shuffle, getRandomNonZeroInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1314
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (-5, 5), radius: 2, scale factor: 2]
 * - Difficulty factors: [Circle equation manipulation, radius scaling]
 * - Distractor patterns: [Scaling area instead of radius, wrong center]
 * - Constraints: [Scale factor applied to radius]
 * - Question type: [Conceptual→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_1314 = {
  metadata: {
    id: "1314",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the equations were wrapped in a stray \\( \\) that showed as extra
    // parentheses, the explanation rendered "3 \\times 6" as the italic word "times",
    // it did not start with "The correct answer is", xy-plane was outside math, and
    // the center was always left of the y-axis and above the x-axis. Now each center
    // coordinate has a random sign and the explanation shows each step.
    // STEP 1: Generate center (random signs)
    const cx = getRandomElement([-1, 1]) * getRandomInt(3, 8);
    const cy = getRandomElement([-1, 1]) * getRandomInt(3, 8);

    // STEP 2: Generate radius for circle A
    const rA = getRandomInt(2, 6);

    // STEP 3: Generate scale factor
    const scale = getRandomInt(2, 4);

    // STEP 4: Calculate circle B radius and equation constant
    const rB = rA * scale;
    const kVal = rB * rB;
    // bin('x', -8) -> "(x + 8)", bin('y', 6) -> "(y - 6)"
    const bin = (v: string, c: number) => `(${v} ${c < 0 ? '+' : '-'} ${Math.abs(c)})`;
    const lhs = `${bin('x', cx)}^2 + ${bin('y', cy)}^2`;

    return {
      questionText: `Circle A in the $xy$-plane has the equation $${lhs} = ${rA * rA}$. Circle B has the same center as circle A. The radius of circle B is $${scale}$ times the radius of circle A. The equation defining circle B in the $xy$-plane is $${lhs} = k$, where $k$ is a constant. What is the value of $k$?`,
      figureCode: null,
      options: [],
      correctAnswer: kVal.toString(),
      explanation: `The correct answer is ${kVal}. A circle in the $xy$-plane with center $(a, b)$ and radius $r$ has the equation $(x - a)^2 + (y - b)^2 = r^2$. In the equation of circle A, $r^2 = ${rA * rA}$, so circle A has center $(${cx}, ${cy})$ and radius $\\sqrt{${rA * rA}} = ${rA}$. The radius of circle B is $${scale}$ times this radius, so it is $${scale} \\cdot ${rA} = ${rB}$. Circle B has the same center, so its equation is $${lhs} = ${rB}^2$, or $${lhs} = ${kVal}$. Therefore, $k = ${kVal}$.`
    };
  }
};
