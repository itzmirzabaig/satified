import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 681
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 2, 18, 9 (small integers)]
 * - Difficulty factors: [Converting standard form to slope-intercept, finding perpendicular slope]
 * - Distractor patterns: [A: slope of p, B: reciprocal without sign fix, C: correct answer, D: negation of slope]
 * - Constraints: [Ensure clean integer division for slope]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_681 = {
  metadata: {
    id: "681",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const gcd = (m: number, n: number): number => (n === 0 ? m : gcd(n, m % n));

    // Line p: a*y + b*x = c  with  b = a*slope, so y = -slope*x + c/a.
    // Slope of p is -slope (a negative integer for slope in [2,12]).
    // Line r is perpendicular, so its slope is the negative reciprocal of
    // -slope, which is +1/slope.
    const a = getRandomInt(1, 5);
    const slope = getRandomInt(2, 12);
    const b = a * slope; // guarantees clean division when dividing by a

    // Keep c/a in lowest terms. Before, c only had to avoid whole numbers, so
    // the explanation could show an unreduced intercept such as 6/4.
    let c = getRandomInt(1, 20);
    while (gcd(a, c) !== 1) c = getRandomInt(1, 20);

    // Write "y", not "1y", when the coefficient is 1.
    const yTerm = a === 1 ? 'y' : `${a}y`;

    // Options: 1/slope (correct), -slope, -1/slope and slope. For slope in
    // [2,12] these four values are always different.
    const optionsData = [
      { text: `$\\frac{1}{${slope}}$`, isCorrect: true, reason: '' },
      { text: `$-${slope}$`, isCorrect: false, reason: `$-${slope}$ is the slope of line $p$ itself, which is also the slope of a line parallel to line $p$, not perpendicular to it` },
      { text: `$-\\frac{1}{${slope}}$`, isCorrect: false, reason: `$-\\frac{1}{${slope}}$ is the reciprocal of the slope of line $p$ without the change of sign` },
      { text: `$${slope}$`, isCorrect: false, reason: `$${slope}$ is the slope of line $p$ with its sign changed but without taking the reciprocal` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // When a = 1 the equation is solved for y after one step, so there is no
    // division step to show (before, it said "Divide every term by 1").
    const divideStep = a === 1
      ? ''
      : ` Dividing every term by $${a}$ gives $y=-${slope}x+\\frac{${c}}{${a}}$.`;

    return {
      questionText: `Line $p$ is defined by $${yTerm}+${b}x=${c}$. Line $r$ is perpendicular to line $p$ in the $xy$-plane. What is the slope of line $r$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. To find the slope of line $p$, rewrite its equation in the form $y=mx+b$, where $m$ is the slope. Subtracting $${b}x$ from both sides of $${yTerm}+${b}x=${c}$ gives $${yTerm}=-${b}x+${c}$.${divideStep} So the slope of line $p$ is $-${slope}$. The slopes of perpendicular lines have a product of $-1$, and $(-${slope})\\left(\\frac{1}{${slope}}\\right)=-1$, so the slope of line $r$ is $\\frac{1}{${slope}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
