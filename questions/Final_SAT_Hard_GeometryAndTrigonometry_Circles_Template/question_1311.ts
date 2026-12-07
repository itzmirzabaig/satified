import { getRandomInt, getRandomElement, shuffle, getRandomNonZeroInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1311
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (-6, -3), r²: 121]
 * - Difficulty factors: [Reading standard form]
 * - Distractor patterns: [Using r² instead of r, sign errors]
 * - Constraints: [Perfect square radius]
 * - Question type: [Conceptual→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_1311 = {
  metadata: {
    id: "1311",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Review fix: the explanation did not start with the answer and used h and k without saying
    // what they are, and both center coordinates were always negative. Now each coordinate takes
    // a random sign and the explanation names the center and why r is the positive root.
    const h = (Math.random() < 0.5 ? -1 : 1) * getRandomInt(3, 10);
    const k = (Math.random() < 0.5 ? -1 : 1) * getRandomInt(3, 10);

    // Radius is an integer, so r^2 is a perfect square.
    const r = getRandomInt(6, 15);
    const rSquared = r * r;

    return {
      questionText: `The equation $(x${h >= 0 ? '-' : '+'}${Math.abs(h)})^{2}+(y${k >= 0 ? '-' : '+'}${Math.abs(k)})^{2}=${rSquared}$ defines a circle in the $xy$-plane. What is the radius of the circle?`,
      figureCode: null,
      options: [],
      correctAnswer: r.toString(),
      explanation: `The correct answer is ${r}. The graph of $(x-h)^{2}+(y-k)^{2}=r^{2}$ is a circle with center $(h, k)$ and radius $r$. The given equation has this form with center $(${h}, ${k})$ and $r^{2}=${rSquared}$. A radius is a length, so it is positive: $r=\\sqrt{${rSquared}}=${r}$. Note that ${rSquared} is the square of the radius, not the radius itself.`
    };
  }
};
