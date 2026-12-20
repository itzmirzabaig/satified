import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 720
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [h(0) = 45]
 * - Difficulty factors: [Identifying y-intercept]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [None - straightforward identification]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_720 = {
  metadata: {
    id: "720",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed: the explanation did not start with "The correct answer is", and every
    // draw was the same question (h(x) = x + b, find b, answer equal to the given
    // h(0)). Now the slope of h varies and the question asks either for b or for
    // h(k), which takes one more step: find b from h(0), then evaluate.
    // h(0) value: 30-60
    const h0 = getRandomInt(30, 60);
    const m = getRandomInt(1, 6);              // coefficient of x
    const k = getRandomInt(2, 12);             // input for the h(k) version
    const askB = Math.random() < 0.5;
    const mx = m === 1 ? 'x' : `${m}x`;
    const mk = m === 1 ? `${k}` : `${m}(${k})`;
    const hk = m * k + h0;
    const answer = askB ? h0 : hk;

    const findB = `Substituting $x = 0$ into $h(x) = ${mx} + b$ gives $h(0) = ${m === 1 ? '0' : `${m}(0)`} + b = b$. Since $h(0) = ${h0}$, it follows that $b = ${h0}$.`;
    const evalK = ` So $h(x) = ${mx} + ${h0}$, and $h(${k}) = ${mk} + ${h0} = ${hk}$.`;

    return {
      questionText: `For the linear function $h$, $b$ is a constant and $h(x) = ${mx} + b$. If $h(0) = ${h0}$, what is the value of ${askB ? '$b$' : `$h(${k})$`}?`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. ${findB}${askB ? '' : evalK}`
    };
  }
};
