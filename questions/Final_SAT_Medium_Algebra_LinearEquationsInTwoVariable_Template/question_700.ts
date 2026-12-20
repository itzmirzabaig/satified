import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 700
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [equation: A x + B y = C with integer intercepts, shift 2..8]
 * - Difficulty factors: [Finding y-intercept, understanding vertical shift]
 * - Distractor patterns: [shift in the wrong direction, no shift, x-intercept used instead]
 * - Constraints: [Both intercepts must be integers]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 *
 * Intent: For A x + B y = C, set x = 0 to get the y-intercept y = C/B.
 * Shifting the graph up or down by `shift` moves the y-intercept by that amount.
 */

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) { [a, b] = [b, a % b]; }
  return a;
}

export const generator_700 = {
  metadata: {
    id: "700",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: the shift was always down, no reason named its value, the math used \( \) while
  // the folder now uses $...$, and one wrong choice ("subtracted the shift twice") was not a
  // real slip. Now the shift is up or down, the coefficients can be negative, and the third
  // wrong choice comes from using the x-intercept (substituting y = 0 instead of x = 0), so
  // both intercepts are built to be integers.
  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: Coefficients with different sizes so the two intercepts differ.
      const absX = getRandomInt(2, 12);
      const absY = getRandomInt(2, 12);
      if (absX === absY) continue;
      // x coefficient stays positive (as the SAT writes it); the y coefficient or the
      // constant may be negative, so the intercepts can be negative too.
      const coefX = absX;
      const coefY = getRandomElement([1, 1, -1]) * absY;
      const L = (absX * absY) / gcd(absX, absY);
      const C = getRandomElement([1, 1, -1]) * L * getRandomInt(1, 4);
      const xInt = C / coefX;
      const yInt = C / coefY;
      if (Math.abs(xInt) > 30 || Math.abs(yInt) > 20) continue;

      const shift = getRandomInt(2, 8);
      const isUp = getRandomElement([true, false]);
      const dir = isUp ? 1 : -1;
      const dirWord = isUp ? 'up' : 'down';
      const otherWord = isUp ? 'down' : 'up';
      const op = isUp ? '+' : '-';

      const correctY = yInt + dir * shift;   // correct
      const wrongDirY = yInt - dir * shift;  // shifted the other way
      const noShiftY = yInt;                 // forgot to apply the shift
      const xIntY = xInt + dir * shift;      // used the x-intercept value, then shifted

      const values = [correctY, wrongDirY, noShiftY, xIntY];
      if (new Set(values).size !== 4) continue;

      const pt = (v: number) => `$(0, ${v})$`;
      const optionsData = [
        { text: pt(correctY), isCorrect: true, reason: '' },
        { text: pt(wrongDirY), isCorrect: false,
          reason: `$(0, ${wrongDirY})$ is the result of moving the $y$-intercept ${otherWord} $${shift}$ units instead of ${dirWord}` },
        { text: pt(noShiftY), isCorrect: false,
          reason: `$(0, ${noShiftY})$ is the $y$-intercept of the original graph, before the shift` },
        { text: pt(xIntY), isCorrect: false,
          reason: `$(0, ${xIntY})$ comes from substituting $y = 0$ instead of $x = 0$, which gives $x = ${xInt}$, the $x$-coordinate of the $x$-intercept, and then shifting that value ${dirWord} $${shift}$ units` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const eq = `${coefX}x ${coefY < 0 ? '-' : '+'} ${Math.abs(coefY)}y = ${C}`;

      return {
        questionText: `If the graph of $${eq}$ is shifted ${dirWord} ${shift} units in the $xy$-plane, what is the $y$-intercept of the resulting graph?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The $y$-intercept of a graph is the point where $x = 0$. Substituting $x = 0$ into $${eq}$ gives $${coefY}y = ${C}$, so $y = ${yInt}$, and the $y$-intercept of the original graph is $(0, ${yInt})$. Shifting a graph ${dirWord} $${shift}$ units ${isUp ? 'adds' : 'subtracts'} $${shift}$ ${isUp ? 'to' : 'from'} the $y$-coordinate of every point on it, so the $y$-intercept moves to $(0, ${yInt} ${op} ${shift})$, or $(0, ${correctY})$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_700: no valid draw');
  }
};
