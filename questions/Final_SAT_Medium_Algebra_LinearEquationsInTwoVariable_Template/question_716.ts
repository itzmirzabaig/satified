import { shuffle, getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 716
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [points: (0,-5), (1,-1), slope: 4, intercept: -5]
 * - Difficulty factors: [Finding equation from two points]
 * - Distractor patterns: [A: wrong slope sign, B: wrong intercept sign, C: reciprocal slope, D: correct]
 * - Constraints: [Clean integer slope]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_716 = {
  metadata: {
    id: "716",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: wrong choices were explained as "Choice B uses the wrong sign..." instead of
  // "Choice B is incorrect because ...", the reasons named no slip values (the slope sign
  // reason only said the line rises), the slope step showed a "- 0" term (3-0), and every
  // draw had a positive slope, a negative y-intercept, the y-intercept point listed first
  // and the other point to its right. Now each wrong choice is a real slip (subtraction
  // orders mixed, sign of the y-intercept flipped, slope formula inverted) whose reason
  // names its value, the slope and intercept signs vary, and the point order varies.
  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 500; attempt++) {
      // Line k through (0, b) and (c, b + m*c); slope m and intercept b are integers.
      const b = getRandomElement([1, 1, -1]) * getRandomInt(2, 9);
      const m = getRandomElement([1, 1, -1]) * getRandomInt(2, 6);
      const c = getRandomElement([1, 1, -1]) * getRandomInt(1, 4);
      const d = b + m * c;
      if (d === 0) continue; // keeps "- 0" out of the slope step

      // The two points are listed in either order.
      const interceptFirst = getRandomElement([true, true, false]);
      const [p1x, p1y, p2x, p2y] = interceptFirst ? [0, b, c, d] : [c, d, 0, b];

      const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
      const constStr = (k: number) => (k < 0 ? ` - ${Math.abs(k)}` : ` + ${k}`);
      const recip = `${m < 0 ? '-' : ''}\\frac{1}{${Math.abs(m)}}`;
      const line = (slopeTex: string, k: number) => `$y = ${slopeTex}x${constStr(k)}$`;

      // Values are distinct by construction: |m| >= 2 so 1/m, -m and m differ, and
      // b != 0 so b and -b differ.
      const optionsData = [
        { text: line(`${m}`, b), isCorrect: true, reason: '' },
        { text: line(`${-m}`, b), isCorrect: false,
          reason: `its slope, $${-m}$, comes from $\\frac{${d} - ${par(b)}}{0 - ${par(c)}}$, which subtracts the $y$-coordinates and the $x$-coordinates in opposite orders` },
        { text: line(`${m}`, -b), isCorrect: false,
          reason: `its $y$-intercept, $${-b}$, has the wrong sign, since the line passes through $(0, ${b})$` },
        { text: line(recip, b), isCorrect: false,
          reason: `its slope, $${recip}$, is the change in $x$ divided by the change in $y$, which inverts the slope formula` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // The slope is worked as (b - d) / (0 - c), so no step shows a "- 0" term.
      return {
        questionText: `In the $xy$-plane, line $k$ passes through the points $(${p1x}, ${p1y})$ and $(${p2x}, ${p2y})$. Which equation defines line $k$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. An equation of a line can be written as $y = mx + b$, where $m$ is the slope and $b$ is the $y$-coordinate of the $y$-intercept. The slope of line $k$ is $m = \\frac{${b} - ${par(d)}}{0 - ${par(c)}} = \\frac{${b - d}}{${-c}} = ${m}$. The point $(0, ${b})$ has an $x$-coordinate of $0$, so it is the $y$-intercept and $b = ${b}$. Therefore, line $k$ is defined by ${line(`${m}`, b)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_716: no valid draw');
  }
};
