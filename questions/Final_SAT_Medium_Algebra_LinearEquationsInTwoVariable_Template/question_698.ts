import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 698
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 18, passes through (0,0) and (4,d)]
 * - Difficulty factors: [Parallel lines, finding y-coordinate]
 * - Distractor patterns: [A: y-intercept of original, B: slope, C: correct, D: using wrong equation]
 * - Constraints: [Clean integer result]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_698 = {
  metadata: {
    id: "698",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: no wrong choice had a reason, the explanation never named the wrong choices, the
  // slope and the y-intercept of the given line were always positive, and the slope in the
  // explanation was outside math. Now each wrong choice is a real slip with a reason that names
  // its value, and the slope and intercept can be negative.
  generate: (): QuestionData => {
    // STEP 1: Generate parameters.
    // Line s is parallel to y = slope*x + yIntOriginal, so its slope is `slope`.
    // It passes through (0,0), so its equation is y = slope*x, giving d = slope*x.
    const slope = getRandomElement([1, 1, -1]) * getRandomInt(10, 25);
    const x = getRandomInt(2, 8);
    const d = slope * x;
    const yIntOriginal = getRandomElement([1, 1, -1]) * getRandomInt(1, 5);
    const givenLine = `y=${slope}x${yIntOriginal < 0 ? '-' : '+'}${Math.abs(yIntOriginal)}`;

    // STEP 2: Distractors, each a real slip.
    const optionsData = [
      { value: d, isCorrect: true, reason: '' },
      { value: yIntOriginal, isCorrect: false, reason: `$${yIntOriginal}$ is the $y$-intercept of the given line, not the value of $d$` },
      { value: slope, isCorrect: false, reason: `$${slope}$ is the slope of line $s$, not the $y$-coordinate of the point on line $s$ where $x=${x}$` },
      { value: d + yIntOriginal, isCorrect: false, reason: `$${d + yIntOriginal}$ is the $y$-coordinate of the point on the given line $${givenLine}$ where $x=${x}$, but line $s$ passes through $(0,0)$, so its $y$-intercept is $0$, not $${yIntOriginal}$` }
    ];
    // With |slope| >= 10, x >= 2 and |yIntOriginal| <= 5 the values are always distinct; guard anyway.
    if (new Set(optionsData.map(o => o.value)).size !== 4) return generator_698.generate();

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: `$${opt.value}$`,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `In the $xy$-plane, line $s$ passes through the point $(0,0)$ and is parallel to the line represented by the equation $${givenLine}$. If line $s$ also passes through the point $(${x},d)$, what is the value of $d$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Parallel lines have equal slopes, so line $s$ has slope $${slope}$. Because line $s$ passes through $(0,0)$, its $y$-intercept is $0$ and its equation is $y=${slope}x$. Substituting $x=${x}$ gives $d=${slope}(${x})=${d}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
