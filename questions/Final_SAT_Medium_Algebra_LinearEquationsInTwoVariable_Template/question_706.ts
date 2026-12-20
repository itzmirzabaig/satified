import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 706
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 9, point: (0,-5)]
 * - Difficulty factors: [Identifying slope from equation form]
 * - Distractor patterns: [Not applicable - fill in blank]
 * - Constraints: [Direct identification]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 */

export const generator_706 = {
  metadata: {
    id: "706",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate parameters
    const slope = getRandomInt(2, 15);
    let intercept = 0;
    // The y-intercept is never 0, so the given point is never the origin.
    while (intercept === 0) intercept = getRandomInt(-10, 5);

    // Fixed: it always asked for p (the slope); now it asks for p or r.
    const askP = getRandomInt(0, 1) === 0;
    const askVar = askP ? 'p' : 'r';
    const answer = askP ? slope : intercept;

    const reasoning = askP
      ? `It's given that the line has a slope of $${slope}$. Therefore, the value of $p$ is $${slope}$.`
      : `It's given that the line passes through the point $(0, ${intercept})$. Since the $x$-coordinate of this point is $0$, the point lies on the $y$-axis, so it is the $y$-intercept of the line. Therefore, the value of $r$ is $${intercept}$.`;

    // Fixed: math used \( \) (the site renders $...$), "xy-plane" was plain
    // text, and the stem had a space before the question mark.
    return {
      questionText: `A line in the $xy$-plane has a slope of $${slope}$ and passes through the point $(0, ${intercept})$. The equation $y = px + r$ defines the line, where $p$ and $r$ are constants. What is the value of $${askVar}$?`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. It's given that the equation $y = px + r$ defines the line. In this equation, $p$ represents the slope of the line and $r$ represents the $y$-coordinate of the $y$-intercept of the line. ${reasoning}`
    };
  }
};
