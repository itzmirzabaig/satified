import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1477
 * 
 * ANALYSIS:
 * - Context: Interpreting Linear Models (e.g., Score Calculation).
 * - Equation: Total = Ax + By.
 * - Variables: x, y are counts of items (e.g., successful attempts).
 * - Coefficients: A, B are values/points per item.
 * - Task: Interpret difference (A - B) or just coefficients.
 */
export const generator_1477 = {
  metadata: {
    id: "1477",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Easy"
  },

  // Fixed: Type A could be worth more than Type B, and then the stem still asked how many more
  // points Type B was worth and the explanation said, for example, 82 - 88 = 6. Now the stem
  // always asks about the type that is worth more. It also no longer gives away what the
  // coefficients mean, and every wrong choice has a reason.
  generate: (): QuestionData => {
    let valA = 80;
    let valB = 90;
    do {
      valA = getRandomInt(60, 100);
      valB = getRandomInt(60, 100);
    } while (Math.abs(valA - valB) < 3);

    const more = valB > valA ? { type: 'Type B', v: 'y', value: valB } : { type: 'Type A', v: 'x', value: valA };
    const less = valB > valA ? { type: 'Type A', v: 'x', value: valA } : { type: 'Type B', v: 'y', value: valB };
    const diff = more.value - less.value;
    const sum = more.value + less.value;

    const optionsData = [
      { text: `${diff}`, isCorrect: true, reason: '' },
      { text: `${more.value}`, isCorrect: false, reason: `${more.value} is the number of points for a successful ${more.type} task, not how many more points it is worth` },
      { text: `${less.value}`, isCorrect: false, reason: `${less.value} is the number of points for a successful ${less.type} task` },
      { text: `${sum}`, isCorrect: false, reason: `${sum} comes from adding the two point values instead of subtracting them` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In a certain competition, the total score, $S$, of a participant is given by the equation $S = ${valA}x + ${valB}y$, where $x$ is the number of successful Type A tasks and $y$ is the number of successful Type B tasks. According to the equation, how many more points is a successful ${more.type} task worth than a successful ${less.type} task?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Each successful Type A task adds ${valA} points to the score, because the coefficient of $x$ is ${valA}. Each successful Type B task adds ${valB} points, because the coefficient of $y$ is ${valB}. The difference is $${more.value} - ${less.value} = ${diff}$, so a successful ${more.type} task is worth ${diff} more points than a successful ${less.type} task. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
