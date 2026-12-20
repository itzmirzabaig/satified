import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 683
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: num/den, y-intercept: yInt]
 * - Difficulty factors: [Parallel lines have equal slopes]
 * - Distractor patterns: [A: reciprocal den/num, B: correct num/den, C: y-intercept, D: numerator only]
 * - Constraints: [Simple non-integer fraction slope, all four options distinct]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_683 = {
  metadata: {
    id: "683",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const gcd = (m: number, n: number): number => (n === 0 ? m : gcd(n, m % n));

    // Line k: y = (num/den)x + yInt. Line j is parallel, so slope of j = num/den.
    // Options: num/den (correct), den/num (reciprocal), yInt (y-intercept),
    // num (numerator only).
    //
    // num/den is kept in lowest terms. Before, slopes such as 10/4 and 25/10
    // could appear unreduced in the stem and the choices. With den >= 2 and
    // num >= 5, neither fraction is a whole number, and yInt !== num keeps the
    // two whole number choices different.
    let num: number, den: number, yInt: number;
    do {
      num = getRandomInt(5, 25);
      den = getRandomInt(2, 10);
      yInt = getRandomInt(1, 9);
    } while (gcd(num, den) !== 1 || yInt === num);

    // The reason for den/num used to say it is the slope of a perpendicular
    // line, which is false: that slope would be -den/num.
    const optionsData = [
      { text: `$\\frac{${num}}{${den}}$`, isCorrect: true, reason: '' },
      { text: `$\\frac{${den}}{${num}}$`, isCorrect: false, reason: `$\\frac{${den}}{${num}}$ is the reciprocal of the slope of line $k$, and parallel lines have equal slopes, not reciprocal slopes` },
      { text: `$${yInt}$`, isCorrect: false, reason: `$${yInt}$ is the $y$-coordinate of the $y$-intercept of line $k$, not its slope` },
      { text: `$${num}$`, isCorrect: false, reason: `$${num}$ is only the numerator of the slope and leaves out the denominator $${den}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `Line $k$ is defined by $y = \\frac{${num}}{${den}}x + ${yInt}$. Line $j$ is parallel to line $k$ in the $xy$-plane. What is the slope of line $j$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The equation of line $k$ is in slope-intercept form $y = mx + b$, where $m$ is the slope. Comparing $y = \\frac{${num}}{${den}}x + ${yInt}$ to that form shows the slope of line $k$ is $\\frac{${num}}{${den}}$. Parallel lines in the $xy$-plane have equal slopes, so the slope of line $j$ is also $\\frac{${num}}{${den}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
