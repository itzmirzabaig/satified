import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 592
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Quadratic projectile motion - initial height
 * - Number ranges: Coefficient 4.9, linear 9, constant 18
 * - Difficulty: Medium - finding initial height from standard form
 */

export const generator_592 = {
  metadata: {
    id: "592",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const gravityCoeff = 4.9;
    const velocityCoeff = getRandomInt(5, 15);
    const initialHeight = getRandomInt(10, 25);
    
    const questionText = `An egg is thrown from a rooftop. The equation $h=-${gravityCoeff} t^{2}+${velocityCoeff} t+${initialHeight}$ represents this situation, where $h$ is the height of the egg above the ground, in meters, $t$ seconds after it is thrown. According to the equation, what is the height, in meters, from which the egg was thrown?`;
    
    const correctAnswer = initialHeight.toString();
    
    // Before: the explanation did not start with "The correct answer is N." and did not say why
    // the coefficient of t is not the height. Now it does both.
    const explanation = `The correct answer is ${initialHeight}. The egg is thrown at time $t = 0$, so the height from which it was thrown is the value of $h$ when $t = 0$. Substituting $0$ for $t$ gives $h = -${gravityCoeff}(0)^{2} + ${velocityCoeff}(0) + ${initialHeight} = ${initialHeight}$. Therefore, the egg was thrown from a height of ${initialHeight} meters. The coefficient ${velocityCoeff} is not the height, because the term $${velocityCoeff}t$ equals $0$ when $t = 0$.`;
    
    return {
      questionText,
      figureCode: null,
      options: [], // Fill-in-the-blank
      correctAnswer,
      explanation
    };
  }
};
