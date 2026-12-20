import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 713
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [points: (0,9) and (1,17), slope: 8, intercept: 9]
 * - Difficulty factors: [Calculating slope from two points, identifying y-intercept]
 * - Distractor patterns: [A: reciprocal slope, B: mixed up values, C: wrong slope, D: correct]
 * - Constraints: [Clean integer slope and intercept]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_713 = {
  metadata: {
    id: "713",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: no wrong choice had a reason, the "swapped values" choice (slope x2, intercept
  // y1/slope) was no real slip and showed unreduced fractions like 4/4, the "close" choice was
  // just random nearby numbers, and the slope and intercept were always positive with the
  // y-intercept point always listed first. Now each wrong choice is a real slip (inverted
  // slope formula, mismatched subtraction order, other point's y-coordinate used as the
  // intercept) with a reason naming its value, signs vary, and the point order varies.
  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: One point is the y-intercept (0, b); the other point is (c, b + m*c),
      // so the slope m and intercept b are integers by construction.
      const b = getRandomElement([1, 1, 1, -1]) * getRandomInt(2, 15);
      const m = getRandomElement([1, 1, -1]) * getRandomInt(2, 10);
      const c = getRandomElement([1, 1, -1]) * getRandomInt(2, 6);
      const d = b + m * c;
      if (d === 0) continue;

      // The two points are listed in either order.
      const interceptFirst = getRandomElement([true, false]);
      const [p1x, p1y, p2x, p2y] = interceptFirst ? [0, b, c, d] : [c, d, 0, b];

      const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
      const constStr = (k: number) => (k < 0 ? ` - ${Math.abs(k)}` : ` + ${k}`);
      const recip = `${m < 0 ? '-' : ''}\\frac{1}{${Math.abs(m)}}`;
      const line = (slopeTex: string, k: number) => `$y = ${slopeTex}x${constStr(k)}$`;

      // The slope is always worked as (b - d) / (0 - c), so no step shows a "- 0" term.
      // STEP 2: Options. Every wrong choice is a real slip; values are distinct by
      // construction (|m| >= 2 so 1/m != m, -m != m, and d != b because m*c != 0).
      const optionsData = [
        { text: line(`${m}`, b), isCorrect: true, reason: '' },
        { text: line(recip, b), isCorrect: false,
          reason: `its slope, $${recip}$, is the change in $x$ divided by the change in $y$, which inverts the slope formula` },
        { text: line(`${-m}`, b), isCorrect: false,
          reason: `its slope, $${-m}$, comes from $\\frac{${d} - ${par(b)}}{0 - ${par(c)}}$, which subtracts the $y$-coordinates and the $x$-coordinates in opposite orders` },
        { text: line(`${m}`, d), isCorrect: false,
          reason: `it uses $${d}$, the $y$-coordinate of $(${c}, ${d})$, as the $y$-intercept, but that point is not on the $y$-axis` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      return {
        questionText: `In the $xy$-plane, line $t$ passes through the points $(${p1x}, ${p1y})$ and $(${p2x}, ${p2y})$. Which equation defines line $t$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. An equation of a line can be written as $y = mx + b$, where $m$ is the slope and $b$ is the $y$-coordinate of the $y$-intercept. The slope of line $t$ is $m = \\frac{${b} - ${par(d)}}{0 - ${par(c)}} = \\frac{${b - d}}{${-c}} = ${m}$. The point $(0, ${b})$ has an $x$-coordinate of $0$, so it is the $y$-intercept and $b = ${b}$. Therefore, line $t$ is defined by ${line(`${m}`, b)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_713: no valid draw');
  }
};
