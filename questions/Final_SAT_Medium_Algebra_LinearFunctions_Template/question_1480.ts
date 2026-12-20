import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1480
 * 
 * ANALYSIS:
 * - Context: Linear Function Evaluation.
 * - Given: c(x) = mx + b.
 * - Data: c(x1) = y1, and usually intercept is given or calculable.
 * - Task: Find c(x2).
 */
export const generator_1480 = {
  metadata: {
    id: "1480",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: the explanation was a stack of bare equations joined by literal line
    // breaks and did not start with "The correct answer is", numbers of 1,000 or
    // more had no commas, and every draw used c, c(100) and c(1000) with a positive
    // slope and intercept. Now the explanation is written in sentences, large
    // numbers carry commas, and the function name, the two inputs and the signs of
    // the slope and intercept vary.
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // 1. Math setup: name(x) = slope*x + intercept, with slope found from one point.
    const name = ['c', 'f', 'g', 'h', 'p'][getRandomInt(0, 4)];
    const slope = getRandomInt(2, 9) * (Math.random() < 0.3 ? -1 : 1);
    const intercept = getRandomInt(20, 600) * (Math.random() < 0.3 ? -1 : 1);
    const x1 = [5, 10, 20, 25, 40, 50, 100, 200][getRandomInt(0, 7)];
    let x2: number;
    do {
      x2 = [30, 60, 75, 120, 150, 250, 300, 500, 1000][getRandomInt(0, 8)];
    } while (x2 === x1);
    const y1 = slope * x1 + intercept;
    const y2 = slope * x2 + intercept;
    const rise = y1 - intercept; // equals slope * x1

    const interTerm = intercept < 0 ? `- ${fmt(-intercept)}` : `+ ${fmt(intercept)}`;
    const interStep = intercept < 0
      ? `Adding $${fmt(-intercept)}$ to both sides`
      : `Subtracting $${fmt(intercept)}$ from both sides`;
    const product = slope * x2;
    const sumTail = intercept < 0 ? `-${fmt(-intercept)}` : `+${fmt(intercept)}`;

    return {
      questionText: `For the linear function $${name}$, $${name}(x) = mx ${interTerm}$, where $m$ is a constant. If $${name}(${x1}) = ${fmt(y1)}$, what is the value of $${name}(${fmt(x2)})$?`,
      figureCode: null,
      options: [], // Fill in the blank
      correctAnswer: y2.toString(),
      explanation: `The correct answer is $${fmt(y2)}$. Substituting $x=${x1}$ and $${name}(${x1})=${fmt(y1)}$ into $${name}(x)=mx${sumTail}$ gives $${fmt(y1)}=${x1}m${sumTail}$. ${interStep} gives $${fmt(rise)}=${x1}m$, and dividing both sides by $${x1}$ gives $m=${slope}$. So $${name}(x)=${slope}x${sumTail}$, and $${name}(${fmt(x2)})=${slope}(${fmt(x2)})${sumTail}=${fmt(product)}${sumTail}=${fmt(y2)}$.`
    };
  }
};
