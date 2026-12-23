import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 801
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 1/3, intercepts: -14, 18]
 * - Difficulty factors: [Fractional slope, setting equal to solve]
 * - Distractor patterns: [Fill in blank]
 * - Constraints: [Integer solution for x]
 * - Question type: [Fill in the blank with Mafs figure]
 * - Figure generation: [Mafs - two lines with intersection]
 */

export const generator_801 = {
  metadata: {
    id: "801",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1272): before, x was 3(b2 - b1)/4, so many draws had a decimal answer such
    // as 32.25 although the system was meant to have an integer solution; the explanation did
    // not start with "The correct answer is" and wrote "x -57" with odd spacing; the slopes were
    // always 1/3 and -1 and it always asked for x; and an unused figure was built. Now the
    // solution (x, y) is chosen first so both values are integers, the slopes 1/k and -m vary,
    // it asks for x or y, and the explanation shows every step.
    let k = 3, m = 1, xValue = 0, yValue = 0, b1 = 0, b2 = 0;
    for (let tries = 0; tries < 100; tries++) {
      k = getRandomInt(2, 5);          // first slope is 1/k
      m = getRandomInt(1, 3);          // second slope is -m
      xValue = k * getRandomInt(2, 8); // multiple of k, so x/k is an integer
      yValue = getRandomInt(-12, 12);
      b1 = yValue - xValue / k;        // line 1 passes through (x, y)
      b2 = yValue + m * xValue;        // line 2 passes through (x, y)
      if (yValue !== 0 && yValue !== xValue && b1 !== 0 && b2 !== 0 && Math.abs(b1) <= 20 && Math.abs(b2) <= 40) break;
    }

    const signed = (n: number) => (n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`);
    const slope2 = m === 1 ? '-' : `-${m}`;
    const line1 = `y = \\frac{1}{${k}}x ${signed(b1)}`;
    const line2 = `y = ${slope2}x ${signed(b2)}`;

    const askX = Math.random() < 0.5;
    const asked = askX ? 'x' : 'y';
    const answer = askX ? xValue : yValue;

    const questionText = `$$\\begin{cases} ${line1} \\\\ ${line2} \\end{cases}$$\n\nThe solution to the given system of equations is $(x, y)$. What is the value of $${asked}$?`;

    // After multiplying by k: x + k*b1 = -k*m*x + k*b2, so (1 + k*m)x = k*b2 - k*b1.
    const km = k * m;
    const xCoeff = 1 + km;
    const rhs = k * b2 - k * b1;
    const kSlope2 = `-${km}`;
    let explanation = `The correct answer is ${answer}. Both equations are solved for $y$, so set the two expressions for $y$ equal to each other: $\\frac{1}{${k}}x ${signed(b1)} = ${slope2}x ${signed(b2)}$. Multiplying both sides by $${k}$ gives $x ${signed(k * b1)} = ${kSlope2}x ${signed(k * b2)}$. Adding $${km}x$ to both sides and ${k * b1 < 0 ? `adding $${-k * b1}$ to` : `subtracting $${k * b1}$ from`} both sides gives $${xCoeff}x = ${rhs}$, so $x = \\frac{${rhs}}{${xCoeff}} = ${xValue}$.`;
    if (askX) {
      explanation += ` Check: $${m === 1 ? '-' : `-${m}`}(${xValue}) ${signed(b2)} = ${yValue}$ and $\\frac{1}{${k}}(${xValue}) ${signed(b1)} = ${yValue}$, so both equations give the same $y$.`;
    } else {
      explanation += ` Substituting $x = ${xValue}$ into the second equation gives $y = ${m === 1 ? '-' : `-${m}`}(${xValue}) ${signed(b2)} = ${yValue}$.`;
    }

    return {
      questionText: questionText,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: explanation
    };
  }
};
