import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 738
 *
 * ORIGINAL ANALYSIS:
 * - Intent: h(x) = m x + b. Graph has x-intercept (a, 0) and y-intercept
 *   (0, b). Find a + b, where a = -b/m and b is the constant term.
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXES (this pass):
 * - Clean-integer construction: choose the x-intercept a as a negative integer
 *   and set b = -m*a, so a = -b/m is an exact integer for EVERY draw. That
 *   removes all fraction/decimal artifacts; every option is a plain integer.
 * - Distractors constructed to be pairwise distinct for all draws (proved in
 *   ranges below) — no retry needed.
 * - Rebuilt explanation: balanced $...$, every math span leads with a letter
 *   (no bare "$<digit>"), values from the same live variables.
 */
export const generator_738 = {
  metadata: {
    id: "738",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed (second pass): the choices were plain numbers instead of $...$ math (so a negative
  // choice showed a hyphen), no reason named its value, and every draw had a positive slope,
  // a negative x-intercept and a positive y-intercept and asked for a + b. Now the slope and
  // both intercepts can have either sign, it asks for a + b or a - b, each choice is typeset,
  // and each reason names its value and the slip (sign of a flipped, a part left out,
  // subtraction reversed, or adding instead of subtracting). A redraw loop keeps the four
  // choices distinct.
  generate: (): QuestionData => {
    const term = (c: number) => (c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`);
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    for (let attempt = 0; attempt < 500; attempt++) {
      // 1. Answer-first construction: pick the integer x-intercept a and slope m, then the
      //    constant term b = -m*a, so a = -b/m is always an exact integer.
      const m = getRandomElement([1, -1]) * getRandomInt(2, 6);
      const a = getRandomElement([1, -1]) * getRandomInt(2, 12);
      const b = -m * a;
      const isSum = getRandomElement([true, false]);
      const asked = isSum ? 'a + b' : 'a - b';
      const hx = `${m}x${term(b)}`;
      const flipped = -a; // solving m x + b = 0 as x = b/m instead of -b/m

      // 2. Options: the answer and three real slips.
      type Opt = { value: number; isCorrect: boolean; reason: string };
      const signReason = (v: number) =>
        `$${v}$ uses $a = ${flipped}$, which has the wrong sign; solving $${hx} = 0$ gives $x = ${a}$, not $x = ${flipped}$`;
      const optionsData: Opt[] = isSum
        ? [
            { value: a + b, isCorrect: true, reason: '' },
            { value: flipped + b, isCorrect: false, reason: signReason(flipped + b) },
            { value: b, isCorrect: false, reason: `$${b}$ is the value of $b$ alone; it leaves out $a = ${a}$` },
            { value: a, isCorrect: false, reason: `$${a}$ is the value of $a$ alone; it leaves out $b = ${b}$` }
          ]
        : [
            { value: a - b, isCorrect: true, reason: '' },
            { value: flipped - b, isCorrect: false, reason: signReason(flipped - b) },
            { value: b - a, isCorrect: false, reason: `$${b - a}$ is the value of $b - a$, which subtracts in the wrong order` },
            { value: a + b, isCorrect: false, reason: `$${a + b}$ is the value of $a + b$, which adds $b$ instead of subtracting it` }
          ];
      if (new Set(optionsData.map(o => o.value)).size !== 4) continue;

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        text: `$${opt.value}$`,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);
      const answer = correctOption.value;
      const combine = isSum ? `${a} + ${par(b)}` : `${a} - ${par(b)}`;

      return {
        questionText: `The function $h$ is defined by $h(x) = ${hx}$. The graph of $y = h(x)$ in the $xy$-plane has an $x$-intercept at $(a, 0)$ and a $y$-intercept at $(0, b)$, where $a$ and $b$ are constants. What is the value of $${asked}$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The $y$-intercept is the point where $x = 0$, so $b = h(0) = ${b}$. The $x$-intercept is the point where $h(x) = 0$. Solving $${hx} = 0$ gives $${m}x = ${-b}$, so $x = \\frac{${-b}}{${m}} = ${a}$, and $a = ${a}$. Therefore, $${asked} = ${combine} = ${answer}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_738: no valid draw');
  }
};
