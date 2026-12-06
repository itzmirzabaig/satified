import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1264
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: -1, -w, 2, -w, constants: -337, 47, y=19, answer: 11]
 * - Difficulty factors: [Substitution with given point, solving for parameter w]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [q must be consistent, w must be integer]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: null
 */

export const generator_1264 = {
  metadata: {
    id: "1264",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    let attempts = 0;
    const maxAttempts = 100;
    let result: QuestionData | null = null;
    
    while (attempts < maxAttempts && !result) {
      attempts++;
      
      // Before: the equations printed the value of w in place of the letter w
      // (e.g. "-x - 10y = -397"), which gave the answer away, and the explanation
      // used w before ever solving for it. Now the system keeps the constant w
      // and the explanation eliminates w to find q, then solves for w.
      const w_answer = getRandomInt(5, 15);
      const y_val = getRandomInt(10, 25);
      const q_val = getRandomInt(20, 150);

      const c1 = -q_val - w_answer * y_val;
      const c2 = 2 * q_val - w_answer * y_val;
      if (c2 === 0) continue;

      const eq1 = `-x - wy = ${c1}`;
      const eq2 = `2x - wy = ${c2}`;
      const diff = c2 - c1;
      const rhs = c1 + q_val;

      result = {
        questionText: `In the given system of equations, $w$ is a constant. In the $xy$-plane, the graphs of these equations intersect at the point $(q, ${y_val})$, where $q$ is a constant. What is the value of $w$? $$${eq1}$$ $$${eq2}$$`,
        figureCode: null,
        options: [],
        correctAnswer: w_answer.toString(),
        explanation: `The correct answer is ${w_answer}. Since the graphs intersect at $(q, ${y_val})$, substituting $x = q$ and $y = ${y_val}$ into both equations gives $-q - ${y_val}w = ${c1}$ and $2q - ${y_val}w = ${c2}$. Subtracting the first equation from the second eliminates $w$: $3q = ${c2} - (${c1}) = ${diff}$, so $q = ${q_val}$. Substituting $q = ${q_val}$ into the first equation gives $-${q_val} - ${y_val}w = ${c1}$, so $-${y_val}w = ${rhs}$ and $w = \\frac{${rhs}}{-${y_val}} = ${w_answer}$.`
      };
    }
    
    if (!result) {
      throw new Error('Failed to generate valid question after max attempts');
    }
    
    return result;
  }
};
