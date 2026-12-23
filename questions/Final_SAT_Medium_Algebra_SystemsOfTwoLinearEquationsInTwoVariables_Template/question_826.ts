import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 826
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [single/low double-digit coefficients]
 * - Difficulty factors: [Substitution producing a proper-fraction result]
 * - Distractor patterns: [sign error, forgot to subtract, added instead]
 * - Constraints: [Fraction answer in lowest terms]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * System:
 *   a1*x + y = c1
 *   y = a2*x + b2
 * Substituting the second into the first:
 *   a1*x + (a2*x + b2) = c1  ->  (a1 + a2)x = c1 - b2  ->  x = (c1 - b2)/(a1 + a2).
 * Then y = a2*x + b2 = (a2*c1 + a1*b2)/(a1 + a2).
 */

// Greatest common divisor (iterative, no global mutation).
function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) { const t = y; y = x % y; x = t; }
  return x || 1;
}

// Render num/den as a reduced \frac{}{} (sign out front). A whole number is
// rendered plainly (e.g. 1, not \frac{1}{1}) so distractors stay clean.
function fracTex(num: number, den: number): string {
  const sign = (num < 0) !== (den < 0) ? '-' : '';
  const n = Math.abs(num);
  const d = Math.abs(den);
  const g = gcd(n, d);
  const rn = n / g;
  const rd = d / g;
  return rd === 1 ? `${sign}${rn}` : `${sign}\\frac{${rn}}{${rd}}`;
}

export const generator_826 = {
  metadata: {
    id: "826",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1297): the explanation gave no reason for each wrong choice (only one sentence
    // about "a sign error"), wrote y outside math, the wrong choice that was the negative of
    // the answer was not a real slip, it always asked for x, b2 was always positive and x was
    // always a fraction between 0 and 1. Now it asks for x or y, the constant in the second
    // equation can be negative, x can be negative or greater than 1, every step is shown, and
    // each wrong choice is a real slip (dropping the constant, moving it without changing its
    // sign, giving the other coordinate, or a sign slip) whose reason names its value. All
    // choices are reduced the same way and checked distinct by value.
    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: Values. S = a1 + a2; x = (c1 - b2)/S is never a whole number.
      const a1 = getRandomInt(2, 9);
      const a2 = getRandomInt(2, 9);
      const b2Abs = getRandomInt(1, 9);
      const b2 = Math.random() < 0.5 ? -b2Abs : b2Abs;
      const c1 = getRandomInt(1, 20);
      const S = a1 + a2;
      const n0 = c1 - b2;
      if (n0 === 0 || n0 % S === 0) continue;
      const askX = Math.random() < 0.5;

      const xTex = fracTex(n0, S);
      const yNum = a2 * c1 + a1 * b2;        // y = yNum / S
      const yTex = fracTex(yNum, S);
      const b2Term = b2 < 0 ? `-${-b2}` : `+${b2}`;
      const line2 = `${a2}x${b2Term}`;

      type Opt = { num: number; den: number; isCorrect: boolean; reason: string };
      let optionsData: Opt[];
      if (askX) {
        optionsData = [
          { num: n0, den: S, isCorrect: true, reason: '' },
          { num: c1, den: S, isCorrect: false,
            reason: `$${fracTex(c1, S)}$ comes from dropping the constant $${b2}$ when substituting, which gives $${S}x=${c1}$ instead of $${S}x=${n0}$` },
          { num: c1 + b2, den: S, isCorrect: false,
            reason: `$${fracTex(c1 + b2, S)}$ comes from moving the constant $${b2}$ to the other side of the equation without changing its sign, which gives $${S}x=${c1 + b2}$ instead of $${S}x=${n0}$` },
          { num: yNum, den: S, isCorrect: false,
            reason: `$${yTex}$ is the value of $y$, not $x$` }
        ];
      } else {
        // a2 * x, i.e. forgot to add b2 after finding x.
        const a2xNum = a2 * n0;
        // c1 + a1*x, i.e. solved the first equation as y = c1 + a1x.
        const signSlipNum = c1 * S + a1 * n0;
        optionsData = [
          { num: yNum, den: S, isCorrect: true, reason: '' },
          { num: n0, den: S, isCorrect: false,
            reason: `$${xTex}$ is the value of $x$, not $y$` },
          { num: a2xNum, den: S, isCorrect: false,
            reason: `$${fracTex(a2xNum, S)}$ is $${a2}x$, which leaves out the constant $${b2}$ in $y=${line2}$` },
          { num: signSlipNum, den: S, isCorrect: false,
            reason: `$${fracTex(signSlipNum, S)}$ comes from solving the first equation for $y$ as $y=${c1}+${a1}x$ instead of $y=${c1}-${a1}x$` }
        ];
      }

      // STEP 2: All four choices must be distinct by value.
      let distinct = true;
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          if (optionsData[i].num * optionsData[j].den === optionsData[j].num * optionsData[i].den) distinct = false;
        }
      }
      if (!distinct) continue;

      // STEP 3: Shuffle and assign letters (letters known only after shuffle).
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        text: `$${fracTex(opt.num, opt.den)}$`,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const asked = askX ? 'x' : 'y';
      const questionText = `$$\\begin{cases} ${a1}x + y = ${c1} \\\\ y = ${a2}x ${b2 < 0 ? '-' : '+'} ${Math.abs(b2)} \\end{cases}$$ \n\nThe solution to the given system of equations is $(x, y)$. What is the value of $${asked}$?`;

      // STEP 4: Explanation with every step.
      const moveStep = b2 < 0
        ? `Adding $${-b2}$ to both sides gives $${S}x=${n0}$`
        : `Subtracting $${b2}$ from both sides gives $${S}x=${n0}$`;
      // Show the reduction step only when x/S is not already reduced.
      const xRaw = n0 < 0 ? `-\\frac{${-n0}}{${S}}` : `\\frac{${n0}}{${S}}`;
      const xStep = xRaw === xTex ? `x=${xTex}` : `x=${xRaw}=${xTex}`;
      const xParen = n0 < 0 ? `(${xTex})` : xTex;
      const a2xTex = fracTex(a2 * n0, S);
      const yStep = ` Substituting $${xTex}$ for $x$ in the second equation gives $y=${a2}\\cdot ${xParen}${b2Term}=${a2xTex}${b2Term}=${yTex}$.`;

      const explanation =
        `Choice ${correctOption.letter} is correct. The second equation gives $y$ in terms of $x$, so substitute $${line2}$ for $y$ in the first equation: $${a1}x+(${line2})=${c1}$. ` +
        `Combining like terms gives $${S}x${b2Term}=${c1}$. ${moveStep}, so $${xStep}$.` +
        (askX ? '' : yStep) +
        ` Therefore, the value of $${asked}$ is $${askX ? xTex : yTex}$. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      return {
        questionText: questionText,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: explanation
      };
    }
    throw new Error('generator_826: no valid draw');
  }
};
