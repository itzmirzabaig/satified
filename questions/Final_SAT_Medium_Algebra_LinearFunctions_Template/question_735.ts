import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 735
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [h(28)=15, h(26)=22, slope=-7/2, intercept=113]
 * - Difficulty factors: [Finding equation from two points with negative slope]
 * - Distractor patterns: [A = wrong slope fraction, B = wrong slope and wrong intercept, C = correct slope wrong intercept]
 * - Constraints: [Points must give clean fractional slope]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_735 = {
  metadata: {
    id: "735",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: the slope was shown unreduced (such as -6/2), the choices were plain text instead
  // of $...$ math, the explanation put TeX outside $...$, the wrong choices were made up
  // (constant divided by 5 or 2, constant plus 20) with reasons that named no values, and every
  // draw used h, a negative slope and inputs 2 apart. Now the slope is a reduced fraction of
  // either sign, the inputs can be 2, 3, 4 or 6 apart and listed in either order, the function
  // name varies, and each wrong choice is a real slip (slope sign flipped, constant found by
  // adding instead of subtracting, a given output used as the constant) with a reason.
  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const term = (c: number) => (c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`);

    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: slope m = s*p/q in lowest terms, not a whole number.
      const q = getRandomElement([2, 3]);
      const p = getRandomInt(3, 11);
      if (gcd(p, q) !== 1) continue;
      const s = getRandomElement([1, -1]);
      const mFrac = (sign: number) => `${sign < 0 ? '-' : ''}\\frac{${p}}{${q}}`;
      const fn = getRandomElement(['f', 'g', 'h']);
      const line = (sign: number, c: number) => `$${fn}(x) = ${mFrac(sign)}x${term(c)}$`;

      // Both inputs are multiples of q, so the constant term is a whole number.
      const j = getRandomElement([1, 2]);
      const xLow = q * getRandomInt(Math.ceil(10 / q), Math.floor(30 / q));
      const xHigh = xLow + q * j;
      const yLow = getRandomInt(5, 40);
      const yHigh = yLow + s * p * j;
      if (yHigh < 1) continue;

      // Points in the order the stem lists them: (xa, ya) first, (xb, yb) second.
      const highFirst = getRandomElement([true, false]);
      const [xa, ya, xb, yb] = highFirst ? [xHigh, yHigh, xLow, yLow] : [xLow, yLow, xHigh, yHigh];

      const mxa = (s * p * xa) / q;   // whole number since q divides xa
      const b = ya - mxa;             // correct constant term
      const bAdd = ya + mxa;          // slip: adds m*xa instead of subtracting
      if (b === 0 || bAdd === 0) continue;

      const dy = ya - yb;
      const dx = xa - xb;

      // STEP 2: options. Each wrong choice is a real slip.
      const optionsData = [
        { text: line(s, b), isCorrect: true, reason: '' },
        { text: line(-s, bAdd), isCorrect: false,
          reason: `its slope, $${mFrac(-s)}$, has the wrong sign, which comes from subtracting the outputs and the inputs in opposite orders, $\\frac{${yb} - ${ya}}{${xa} - ${xb}}$` },
        { text: line(s, bAdd), isCorrect: false,
          reason: `its constant term, $${bAdd}$, comes from solving $${ya} = ${mxa} + b$ as $b = ${ya} + ${par(mxa)}$ instead of $b = ${ya} - ${par(mxa)}$` },
        { text: line(s, ya), isCorrect: false,
          reason: `its constant term, $${ya}$, is the value of $${fn}(${xa})$, but the constant term is the value of $${fn}(0)$` }
      ];
      if (new Set(optionsData.map(o => o.text)).size !== 4) continue;

      // STEP 3: Shuffle and assign letters
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // Skip the middle fraction when it is already the reduced slope (avoids 8/3 = 8/3).
      const middle = dy === p && dx === q ? '' : ` = \\frac{${dy}}{${dx}}`;
      const slopeStep = `The slope is $m = \\frac{${ya} - ${yb}}{${xa} - ${xb}}${middle} = ${mFrac(s)}$`;
      const interceptStep = `Substituting $${xa}$ for $x$ and $${ya}$ for $${fn}(x)$ gives $${ya} = ${mFrac(s)}(${xa}) + b$, or $${ya} = ${mxa} + b$, so $b = ${ya} - ${par(mxa)} = ${b}$`;

      // STEP 4: Return question data
      return {
        questionText: `For the linear function $${fn}$, $${fn}(${xa}) = ${ya}$ and $${fn}(${xb}) = ${yb}$. Which equation defines $${fn}$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. A linear function can be written as $${fn}(x) = mx + b$, where $m$ is the slope and $b$ is the constant term. ${slopeStep}. ${interceptStep}. Therefore, $${fn}$ is defined by ${line(s, b)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_735: no valid draw');
  }
};
