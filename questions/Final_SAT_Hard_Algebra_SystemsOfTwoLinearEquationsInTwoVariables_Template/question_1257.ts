import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1257
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [total: 32, x = 3y + 4, answer: 25]
 * - Difficulty factors: [Word problem, substitution]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Answer must be integer]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: null
 */

export const generator_1257 = {
  metadata: {
    id: "1257",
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
      
      const total = getRandomInt(20, 40);
      const mult = getRandomInt(2, 4);
      const add = getRandomInt(2, 6);
      
      const y_val = (total - add) / (mult + 1);
      
      if (y_val !== Math.floor(y_val) || y_val <= 0) {
        continue;
      }
      
      const x_val = mult * y_val + add;
      
      result = {
        questionText: `A piece of wire with a length of ${total} inches is cut into two parts. One part has a length of $x$ inches, and the other part has a length of $y$ inches. The value of $x$ is ${add} more than ${mult} times the value of $y$. What is the value of $x$?`,
        figureCode: null,
        options: [],
        correctAnswer: x_val.toString(),
        // Review fix: two equations were missing their opening $, so the math markers paired up
        // wrongly ("gives 2y + 6 + y = 24, so3y = 18"), and the text did not start with the answer.
        explanation: `The correct answer is ${x_val}. The two parts make up the whole wire, so $x + y = ${total}$. The value of $x$ is ${add} more than ${mult} times the value of $y$, so $x = ${mult}y + ${add}$. Substituting $${mult}y + ${add}$ for $x$ in the first equation gives $${mult}y + ${add} + y = ${total}$, or $${mult + 1}y + ${add} = ${total}$. Subtracting $${add}$ from each side gives $${mult + 1}y = ${total - add}$, so $y = ${y_val}$. Therefore, $x = ${mult}(${y_val}) + ${add} = ${x_val}$. Check: $${x_val} + ${y_val} = ${total}$.`
      };
    }
    
    if (!result) {
      throw new Error('Failed to generate valid question after max attempts');
    }
    
    return result;
  }
};
