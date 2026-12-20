import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 704
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: -p/q reduced, point (x1, y1)]
 * - Difficulty factors: [Point-slope form, solving for y-intercept]
 * - Distractor patterns: [coordinates switched, y-coord as intercept, wrong-sign intercept]
 * - Constraints: [Clean integer intercept, fully-reduced slope]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 *
 * MATH: slope m = sign*num/den (reduced, 0<num<den so it stays a proper
 * fraction). x1 is a multiple of den (x1 = den*k, and y1 too), so m*x1 = sign*num*k is an
 * integer and b = y1 - m*x1 is an integer, with no float artifacts. All four
 * options share the slope and use the constants b, y1, y1 + m*x1 and x1 - m*y1,
 * which a redraw loop keeps distinct.
 */

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a;
}

export const generator_704 = {
  metadata: {
    id: "704",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: the explanation never said why the wrong choices were wrong, the math used \( \)
  // while the folder now uses $...$, one wrong choice just flipped the sign of the slope the
  // stem states (not a real slip), and the point always had positive coordinates. Now every
  // wrong choice has a reason that names its value, the flipped slope is replaced by the slip
  // of switching the coordinates of the point (y1 is also a multiple of the denominator so
  // that value stays an integer), and x1 can be negative.
  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: A fully reduced proper fraction slope.
      const slopeDen = getRandomInt(2, 6);
      const slopeNum = getRandomInt(1, slopeDen - 1);
      if (gcd(slopeNum, slopeDen) !== 1) continue;
      const slopeSign = getRandomElement([-1, 1]);

      // Both coordinates are multiples of the denominator, so m*x1 and m*y1 are integers.
      const x1 = getRandomElement([1, 1, -1]) * slopeDen * getRandomInt(1, 4);
      const y1 = slopeDen * getRandomInt(1, Math.floor(24 / slopeDen));
      if (y1 < 4 || y1 === x1) continue;

      const mx1 = (slopeSign * slopeNum * x1) / slopeDen; // integer
      const my1 = (slopeSign * slopeNum * y1) / slopeDen; // integer
      const b = y1 - mx1;          // correct y-intercept
      const bAdd = y1 + mx1;       // sign slip when solving for b
      const bSwap = x1 - my1;      // substituted x = y1 and y = x1
      if (new Set([b, y1, bAdd, bSwap]).size !== 4) continue;

      const slopeStr = `${slopeSign < 0 ? '-' : ''}\\frac{${slopeNum}}{${slopeDen}}`;
      const constStr = (c: number) => (c === 0 ? '' : c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`);
      const line = (c: number) => `$y = ${slopeStr}x${constStr(c)}$`;
      const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

      const optionsData = [
        { text: line(b), isCorrect: true, reason: '' },
        { text: line(y1), isCorrect: false,
          reason: `it uses $${y1}$, the $y$-coordinate of the given point, as the $y$-intercept without solving for $b$` },
        { text: line(bAdd), isCorrect: false,
          reason: `its $y$-intercept, $${bAdd}$, comes from $b = ${y1} + ${par(mx1)}$ instead of $b = ${y1} - ${par(mx1)}$, a sign error when solving for $b$` },
        { text: line(bSwap), isCorrect: false,
          reason: `its $y$-intercept, $${bSwap}$, comes from substituting $x = ${y1}$ and $y = ${x1}$, which switches the coordinates of the point $(${x1}, ${y1})$` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // "Adding 4 to both sides" or "subtracting 4 from both sides" to isolate b.
      const isolate = mx1 < 0
        ? `Adding $${-mx1}$ to both sides gives $b = ${b}$.`
        : `Subtracting $${mx1}$ from both sides gives $b = ${b}$.`;

      return {
        questionText: `Line $t$ in the $xy$-plane has a slope of $${slopeStr}$ and passes through the point $(${x1}, ${y1})$. Which equation defines line $t$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. An equation of a line in the $xy$-plane can be written as $y = mx + b$, where $m$ is the slope and $b$ is the $y$-coordinate of the $y$-intercept. Line $t$ has a slope of $${slopeStr}$, so its equation is $y = ${slopeStr}x + b$. Since line $t$ passes through $(${x1}, ${y1})$, substituting $x = ${x1}$ and $y = ${y1}$ gives $${y1} = ${slopeStr}(${x1}) + b$, or $${y1} = ${mx1} + b$. ${isolate} Therefore, line $t$ is defined by ${line(b)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_704: no valid draw');
  }
};
