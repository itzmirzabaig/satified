import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 829
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 4, 5, 5, 4, results: 80, 82 (double-digit)]
 * - Difficulty factors: [Addition method, asks for x+y not individual variables]
 * - Distractor patterns: [0, 9, 18, 38 - various sums]
 * - Constraints: [Clean addition gives 9(x+y)]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_829 = {
  metadata: {
    id: "829",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1300): the wrong choices were 0, half the answer and the answer plus 20, none a real
    // slip and none with a reason; the stem said "the system of equations above"; numbers in the
    // explanation sat outside math; and it always asked for x + y. Now it asks for x + y (add the
    // equations) or x - y (subtract them), and each wrong choice is a real slip whose reason
    // names its value. A redraw loop keeps all four choices distinct by value.
    const askSum = getRandomInt(0, 1) === 1;
    let a = 0, b = 0, xValue = 0, yValue = 0, total1 = 0, total2 = 0;
    let answer = 0;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[] = [];
    let solution = '';
    for (let tries = 0; tries < 200; tries++) {
      a = getRandomInt(2, 7);
      b = getRandomInt(2, 7);
      // |a - b| >= 2 so x - y never needs a 1x or -1x step.
      if (Math.abs(a - b) < 2) continue;
      xValue = getRandomInt(2, 15);
      yValue = getRandomInt(2, 15);
      if (xValue === yValue) continue;
      total1 = a * xValue + b * yValue;
      total2 = b * xValue + a * yValue;
      const sumValue = xValue + yValue;
      const diffValue = xValue - yValue;
      // A student who solves the whole system may report one variable alone.
      const useX = getRandomInt(0, 1) === 1;
      const single = useX ? xValue : yValue;
      const singleWhy = `$${single}$ is the value of $${useX ? 'x' : 'y'}$ alone, not the value of $${askSum ? 'x + y' : 'x - y'}$`;
      if (askSum) {
        const s = a + b;
        const rhs = total1 + total2;
        answer = sumValue;
        optionsData = [
          { text: `$${answer}$`, isCorrect: true, reason: '' },
          { text: `$${single}$`, isCorrect: false, reason: singleWhy },
          { text: `$${rhs}$`, isCorrect: false,
            reason: `$${rhs}$ is the sum of the constant terms, $${total1} + ${total2}$, before dividing each side of $${s}x + ${s}y = ${rhs}$ by $${s}$` },
          { text: `$${diffValue}$`, isCorrect: false,
            reason: `$${diffValue}$ is the value of $x - y$, which comes from subtracting the equations instead of adding them` },
        ];
        solution = `Adding the two equations gives $(${a} + ${b})x + (${b} + ${a})y = ${total1} + ${total2}$, or $${s}x + ${s}y = ${rhs}$. Dividing each side by $${s}$ gives $x + y = ${answer}$.`;
      } else {
        const k = a - b;
        const rhs = total1 - total2;
        answer = diffValue;
        const yTerm = k > 0 ? `- ${k}y` : `+ ${-k}y`;
        optionsData = [
          { text: `$${answer}$`, isCorrect: true, reason: '' },
          { text: `$${single}$`, isCorrect: false, reason: singleWhy },
          { text: `$${rhs}$`, isCorrect: false,
            reason: `$${rhs}$ is the difference of the constant terms, $${total1} - ${total2}$, before dividing each side of $${k}x ${yTerm} = ${rhs}$ by $${k}$` },
          { text: `$${sumValue}$`, isCorrect: false,
            reason: `$${sumValue}$ is the value of $x + y$, which comes from adding the equations instead of subtracting them` },
        ];
        solution = `Subtracting the second equation from the first gives $(${a} - ${b})x + (${b} - ${a})y = ${total1} - ${total2}$, or $${k}x ${yTerm} = ${rhs}$. Dividing each side by $${k}$ gives $x - y = ${answer}$.`;
      }
      const values = optionsData.map(o => o.text);
      if (new Set(values).size === 4) break;
    }

    const questionText = `$$\\begin{cases} ${a}x + ${b}y = ${total1} \\\\ ${b}x + ${a}y = ${total2} \\end{cases}$$\n\nIf $(x, y)$ is the solution to the given system of equations, what is the value of $${askSum ? 'x + y' : 'x - y'}$?`;

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
