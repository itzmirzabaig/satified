import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 712
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [s: 3,6,9, P: 8,18,28, slope: 10/3, intercept: -2]
 * - Difficulty factors: [Finding linear equation from table data]
 * - Distractor patterns: [A: wrong slope, B: wrong intercept, D: inverted slope]
 * - Constraints: [Clean fraction slope]
 * - Question type: [Table -> Multiple Choice Text]
 * - Figure generation: [HTML table of (s, P) points]
 */

export const generator_712 = {
  metadata: {
    id: "712",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: no wrong choice had a reason; two wrong choices were the right line
    // with a random intercept offset and a random larger whole number slope, which
    // are not real slips; small slopes such as 2/3 with a negative intercept could
    // give a tile a price of $0 or less; and the side lengths were always 3, 6, 9.
    // Now the side lengths step by 2, 3 or 4 inches, every price is at least $5,
    // and each wrong choice is a real slip (first row price used as the constant,
    // slope inverted, sign error when solving for b, or the change in price used as
    // the slope without dividing by the change in side length), with a reason
    // naming its equation.
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    // Signed constant inside math: never "+ -3" or "+0".
    const con = (n: number) => (n < 0 ? `- ${Math.abs(n)}` : `+ ${n}`);
    const fracTex = (n: number, d: number) => {
      const g = gcd(Math.abs(n), d);
      return d / g === 1 ? `${n / g}` : `\\frac{${n / g}}{${d / g}}`;
    };
    const eqText = (mTex: string, c: number) => `$P = ${mTex}s ${con(c)}$`;

    // STEP 1: Table s0, s0+d, s0+2d (all multiples of d) and slope a/d, so every
    // price is a whole number of dollars.
    let d = 3, k = 1, a = 10, intercept = -2, s0 = 3, P0 = 8;
    for (let tries = 0; tries < 200; tries++) {
      d = getRandomElement([2, 3, 4]);
      k = getRandomInt(1, 2);
      a = getRandomInt(6, 24);                 // change in price per row
      intercept = getRandomInt(-6, 6);
      s0 = d * k;
      P0 = (a / d) * s0 + intercept;
      if (intercept !== 0 && P0 >= 5) break;
    }
    if (intercept === 0 || P0 < 5) { d = 3; k = 1; a = 10; intercept = -2; s0 = 3; P0 = 8; }
    const sVals = [s0, s0 + d, s0 + 2 * d];
    const pVals = sVals.map(sv => (a * sv) / d + intercept); // whole numbers
    const slope = a / d;
    const slopeTex = fracTex(a, d);
    const recipTex = fracTex(d, a);
    const mTimesS0 = slope * s0;                // whole number since d divides s0
    const noDivB = P0 - a * s0;

    // STEP 2: Table built from the same values.
    const tableCode = `<table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Side length, $s$ (inches)</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Price, $P$ (dollars)</th>
    </tr>
  </thead>
  <tbody>
    ${sVals.map((sv, i) => `<tr>
      <td style="border: 1px solid currentColor; padding: 8px;">${sv}</td>
      <td style="border: 1px solid currentColor; padding: 8px;">${pVals[i]}</td>
    </tr>`).join('')}
  </tbody>
</table>`;

    // STEP 3: Wrong choices, each a real slip. Pick three whose lines differ in
    // value from the correct line and from each other.
    // At most one slip can be dropped: only the first two can coincide (when
    // P0 = -intercept), and the last has c = 0 only when P0 = a*s0 >= 12, which
    // would need intercept = -P0 <= -12, outside the range. So three always remain.
    const slips = [
      { m: slope, c: P0, text: eqText(slopeTex, P0),
        reason: `${eqText(slopeTex, P0)} uses $${P0}$, the price in the first row of the table, as the constant term, but $${P0}$ is the price when $s = ${s0}$, not when $s = 0$` },
      { m: d / a, c: intercept, text: eqText(recipTex, intercept),
        reason: `${eqText(recipTex, intercept)} uses $${recipTex}$ as the slope, which is the change in $s$ divided by the change in $P$; the slope is the change in $P$ divided by the change in $s$` },
      { m: slope, c: -intercept, text: eqText(slopeTex, -intercept),
        reason: `${eqText(slopeTex, -intercept)} has the constant term $${-intercept}$, which comes from computing $${mTimesS0} - ${P0}$ instead of $${P0} - ${mTimesS0}$, a sign error when solving for $b$` },
      { m: a, c: noDivB, text: eqText(String(a), noDivB),
        reason: `${eqText(String(a), noDivB)} uses $${a}$, the change in price from one row to the next, as the slope without dividing by the change in side length, $${d}$` },
    ];
    const key = (m: number, c: number) => `${m.toFixed(9)}|${c}`;
    const used = new Set<string>([key(slope, intercept)]);
    const picked: typeof slips = [];
    for (const sl of shuffle(slips)) {
      if (picked.length === 3) break;
      const kk = key(sl.m, sl.c);
      if (sl.c === 0 || used.has(kk)) continue;
      used.add(kk);
      picked.push(sl);
    }

    const correctText = eqText(slopeTex, intercept);
    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      ...picked.map(sl => ({ text: sl.text, isCorrect: false, reason: sl.reason })),
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 4: Explanation from the same values.
    const deltaP = pVals[1] - pVals[0];   // = a
    const reduced = gcd(a, d) !== 1;
    const slopeStep = `$\\frac{${pVals[1]} - ${pVals[0]}}{${sVals[1]} - ${sVals[0]}} = \\frac{${deltaP}}{${d}}${reduced ? ` = ${slopeTex}` : ''}$`;

    return {
      questionText: `An artist paints and sells square tiles. The selling price $P$, in dollars, of a painted tile is a linear function of the side length $s$, in inches, of the tile, as shown in the table. Which equation could represent this relationship?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. A linear relationship can be written as $P = ms + b$, where $m$ is the slope and $b$ is the value of $P$ when $s = 0$. Using the first two rows of the table, the slope is ${slopeStep}. Substituting $s = ${s0}$ and $P = ${P0}$ into $P = ${slopeTex}s + b$ gives $${P0} = ${mTimesS0} + b$, so $b = ${P0} - ${mTimesS0} = ${intercept}$. Therefore, the relationship can be represented by ${correctText}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
