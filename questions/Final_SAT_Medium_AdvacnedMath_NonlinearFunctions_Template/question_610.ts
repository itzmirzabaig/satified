import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 610
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Exponential function find parameter then evaluate
 * - Number ranges: Coefficient 19, g(3)=2375, find g(4)
 * - Difficulty: Medium - solving for base then evaluating
 */

export const generator_610 = {
  metadata: {
    id: "610",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: a was always 5 and the inputs were always 3 and 4; the explanation put
    // "\cdot a^{3} = ..." outside $...$, did not start with "The correct answer is", and wrote
    // commas inside math as plain "," instead of {,}. Now a is 3, 4 or 5 and the known input is 2 or 3
    // (largest answer 25 * 5^4 = 15,625, five digits).
    const coefficient = getRandomInt(10, 25);
    const base = getRandomElement([3, 4, 5]);
    const input1 = getRandomElement([2, 3]);
    const value1 = coefficient * Math.pow(base, input1);
    const input2 = input1 + 1;
    const value2 = coefficient * Math.pow(base, input2);
    const m = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    const questionText = `The exponential function $g$ is defined by $g(x)=${coefficient} \\cdot a^{x}$, where $a$ is a positive constant. If $g(${input1})=${m(value1)}$, what is the value of $g(${input2})$?`;

    const correctAnswer = value2.toString();

    const explanation = `The correct answer is ${value2.toLocaleString('en-US')}. Substituting $x = ${input1}$ into $g(x)=${coefficient} \\cdot a^{x}$ gives $${coefficient} \\cdot a^{${input1}} = ${m(value1)}$. Dividing both sides by $${coefficient}$ gives $a^{${input1}} = ${m(value1 / coefficient)}$. Since $${base}^{${input1}} = ${m(value1 / coefficient)}$ and $a$ is positive, $a = ${base}$. Then $g(${input2}) = ${coefficient} \\cdot ${base}^{${input2}} = ${coefficient} \\cdot ${m(Math.pow(base, input2))} = ${m(value2)}$.`;
    
    return {
      questionText,
      figureCode: null,
      options: [], // Fill-in-the-blank
      correctAnswer,
      explanation
    };
  }
};
