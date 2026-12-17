import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_558 = {
  metadata: {
    id: "558",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // r1 is always negative, r2 is always positive, so the two x-intercepts
    // are distinct and exactly one of them has a positive x-coordinate.
    const r1 = -1 * getRandomInt(2, 8);
    const r2 = getRandomInt(2, 8);

    // Before: the stem read "If the given function ... is graphed in the xy-plane, where y=f(x)"
    // (awkward grammar), the factor order never changed, and the explanation did not start with
    // "The correct answer is N." as student produced response explanations must.
    const fA = `x+${Math.abs(r1)}`;
    const fB = `x-${r2}`;
    const posFirst = Math.random() < 0.5;
    const factors = posFirst ? `(${fB})(${fA})` : `(${fA})(${fB})`;

    const questionText = `The function $f$ is defined by $f(x)=${factors}$. The graph of $y=f(x)$ in the $xy$-plane has an $x$-intercept with a positive $x$-coordinate. What is this $x$-coordinate?`;

    const correctAnswer = `${r2}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: [],
      correctAnswer: correctAnswer,
      explanation: `The correct answer is ${r2}. The $x$-intercepts of the graph occur where $f(x) = 0$. By the zero product property, either $x+${Math.abs(r1)} = 0$ or $x-${r2} = 0$. Solving these gives $x = ${r1}$ or $x = ${r2}$. The $x$-intercept with a positive $x$-coordinate is $(${r2}, 0)$, so its $x$-coordinate is ${r2}.`
    };
  }
};