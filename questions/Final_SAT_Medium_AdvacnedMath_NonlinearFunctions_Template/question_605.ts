import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_605 = {
  metadata: {
    id: "605",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: the x^5 coefficient could be 1, so a third of the draws printed "1x^5"; the explanation
    // wrote "= 0 + 0 + 14" and did not open with the answer.
    const coeff5 = getRandomInt(2, 4);
    const coeff1 = getRandomInt(5, 15);
    const constant = getRandomInt(10, 30);
    
    const b = constant;
    
    const questionText = `For the given function $f$, the graph of $y = f(x)$ in the $xy$-plane passes through the point $(0, b)$, where $b$ is a constant. What is the value of $b$? $$f(x) = ${coeff5}x^5 + ${coeff1}x + ${constant}$$`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: [],
      correctAnswer: `${b}`,
      explanation: `The correct answer is ${b}. Since the graph of $y = f(x)$ passes through the point $(0, b)$, the value of $b$ is $f(0)$. Substituting $0$ for $x$ gives $f(0) = ${coeff5}(0)^5 + ${coeff1}(0) + ${constant}$. The first two terms are both equal to 0, so $f(0) = ${constant}$. Therefore, $b = ${b}$.`
    };
  }
};