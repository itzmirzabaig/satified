import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1242
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients in grouped form, answer: 1677]
 * - Difficulty factors: [Clever addition without solving, recognizing pattern]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Pattern must give integer answer]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: null
 */

export const generator_1242 = {
  metadata: {
    id: "1242",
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
      
      const a = getRandomInt(2, 5);
      const b = getRandomInt(2, 5);
      const target = getRandomInt(1000, 2000);
      
      const halfTarget = target / 3;
      const inner = halfTarget / 2;
      
      if (inner !== Math.floor(inner)) {
        continue;
      }
      
      const c1 = getRandomInt(1, 5);
      const c2 = getRandomInt(5, 10);
      
      const val1 = getRandomInt(100, 200);
      const val2 = 2 * (target / 3) - val1;
      
      // Before: the first equation printed "+ (-2)(y + 9)" instead of
      // "- 2(y + 9)", numbers of 1,000 or more had no comma in math, and the
      // explanation did not start with the answer.
      const m = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
      const eq1 = `(x - ${c1}) - ${b}(y + ${c2}) = ${m(val1)}`;
      const eq2 = `(x - ${c1}) + ${b}(y + ${c2}) = ${m(val2)}`;

      const multiplier = 3 * a;
      const sum = val1 + val2;
      const answer = multiplier * sum / 2;

      result = {
        questionText: `The solution to the given system of equations is $(x, y)$. What is the value of $${multiplier}(x - ${c1})$? $$${eq1}$$ $$${eq2}$$`,
        figureCode: null,
        options: [],
        correctAnswer: answer.toString(),
        explanation: `The correct answer is ${answer.toLocaleString('en-US')}. Adding the two equations eliminates $y$, since $-${b}(y + ${c2}) + ${b}(y + ${c2}) = 0$. This gives $2(x - ${c1}) = ${m(val1)} + ${m(val2)}$, or $2(x - ${c1}) = ${m(sum)}$. Dividing both sides by $2$ gives $x - ${c1} = ${m(sum / 2)}$. Therefore, $${multiplier}(x - ${c1}) = ${multiplier}(${m(sum / 2)}) = ${m(answer)}$.`
      };
    }
    
    if (!result) {
      throw new Error('Failed to generate valid question after max attempts');
    }
    
    return result;
  }
};
