import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 638
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [a: 2-4, b: 3-5, c: 8-20]
 * - Difficulty factors: [Expanding binomials, simplifying, linear solution]
 * - Distractor patterns: [0, -a, random wrong]
 * - Constraints: [Must simplify to linear equation with integer solution]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_638 = {
  metadata: {
    id: "638",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Generate equation (x+a)(x+b) = (x-a)(x-b) + c
    // Expand: x^2 + (a+b)x + ab = x^2 - (a+b)x + ab + c
    // Simplify: 2(a+b)x = c => x = c/(2(a+b))
    // Before, the wrong choices were 0, -a and -(c - a) with no reasons (the
    // last two are not student slips) and the answer was always 1, 2 or 3.
    let a = 0, b = 0;
    do {
      a = getRandomInt(2, 7);
      b = getRandomInt(2, 9);
    } while (a === b);
    const s = a + b;
    // Choose c to ensure a nonzero integer solution of either sign
    const xSol = getRandomInt(2, 6) * getRandomElement([1, -1]);
    const c = 2 * s * xSol;
    const cTerm = `${c > 0 ? '+' : '-'}${Math.abs(c)}`;

    // x, 2x, -x and 0 are always four different values because x is not 0.
    const optionsData = [
      { text: `$${xSol}$`, isCorrect: true, reason: '' },
      { text: `$${2 * xSol}$`, isCorrect: false, reason: `$${2 * xSol}$ comes from leaving out the term $-${s}x$ on the right side, which gives $${s}x=${c}$ instead of $${2 * s}x=${c}$` },
      { text: `$${-xSol}$`, isCorrect: false, reason: `$${-xSol}$ comes from a sign error when collecting the $x$ terms, which gives $-${2 * s}x=${c}$ instead of $${2 * s}x=${c}$` },
      { text: `$0$`, isCorrect: false, reason: `$0$ comes from leaving out the $${c}$ on the right side, which gives $${2 * s}x=0$ instead of $${2 * s}x=${c}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `$$(x+${a})(x+${b})=(x-${a})(x-${b})${cTerm}$$
Which of the following is a solution to the given equation?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Multiplying out the left side gives $(x+${a})(x+${b})=x^2+${s}x+${a * b}$. Multiplying out the product on the right side gives $(x-${a})(x-${b})=x^2-${s}x+${a * b}$. So the equation can be written as $x^2+${s}x+${a * b}=x^2-${s}x+${a * b}${cTerm}$. Subtracting $x^2$ and $${a * b}$ from both sides gives $${s}x=-${s}x${cTerm}$. Adding $${s}x$ to both sides gives $${2 * s}x=${c}$. Dividing both sides by $${2 * s}$ gives $x=${xSol}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
