import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 960
 *
 * Conditional probability from a one-variable frequency table.
 * Of the people at least a years old, what fraction were at least b years old?
 * P(>= b | >= a) = count(>= b) / count(>= a).
 *
 * FIXES (earlier):
 * - correctAnswer exactly equals the correct option string (with $...$).
 * - Bounded retry guarantees all four option VALUES are distinct.
 *
 * FIXES (this pass):
 * - The stem claimed the table was real data on United States presidents from 1789
 *   to 2015, but the counts were random (e.g. 45 presidents in all), which states a
 *   false fact. The context is now a fictional race, so random counts are honest.
 * - The age intervals used en dashes ("40–44"); now "40 to 44".
 * - "The table above" -> "The table gives"; sums in the explanation are typeset;
 *   "11/35 = 11/35" no longer appears when the fraction does not reduce.
 * - Reasons now name their values; the thresholds (at least a, at least b) vary.
 */

const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

// Reduced-fraction TeX plus a numeric value for collision checks.
const frac = (num: number, den: number): { tex: string; value: number } => {
  const g = gcd(Math.abs(num), Math.abs(den)) || 1;
  return { tex: `$\\frac{${num / g}}{${den / g}}$`, value: num / den };
};

export const generator_960 = {
  metadata: {
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const starts = [40, 45, 50, 55, 60, 65];
    let bands: number[] = [];
    let ia = 0, ib = 0, a = 0, b = 0;
    let total = 0, atA = 0, atB = 0;
    let correct = frac(0, 1);
    let pool: { f: { tex: string; value: number }; reason: string }[] = [];

    let tries = 0;
    do {
      tries++;
      bands = [
        getRandomInt(8, 14), getRandomInt(10, 16), getRandomInt(7, 13),
        getRandomInt(5, 10), getRandomInt(3, 8), getRandomInt(2, 5)
      ];
      ia = getRandomInt(1, 3);            // condition: at least 45, 50 or 55
      ib = getRandomInt(ia + 1, 5);       // target: a later band start
      a = starts[ia];
      b = starts[ib];
      total = bands.reduce((s, x) => s + x, 0);
      atA = bands.slice(ia).reduce((s, x) => s + x, 0);
      atB = bands.slice(ib).reduce((s, x) => s + x, 0);

      correct = frac(atB, atA);
      const fTotal = frac(atB, total);
      const fComp = frac(atA - atB, atA);
      const fInv = frac(atA, atB);
      const fBand = frac(bands[ib], atA);
      const candidates = [
        { f: fTotal, reason: `${fTotal.tex} divides the ${atB} runners who were at least ${b} by all ${total} runners instead of by only the ${atA} who were at least ${a}` },
        { f: fComp, reason: `${fComp.tex} is the fraction of the ${atA} runners at least ${a} years old who were younger than ${b}, not at least ${b}` }
      ];
      // The inverted fraction is offered only when it does not reduce to a whole number
      // (a choice like 3/1 would look broken).
      if (atA % atB !== 0) {
        candidates.push({ f: fInv, reason: `${fInv.tex} inverts the fraction, dividing the ${atA} runners at least ${a} years old by the ${atB} who were at least ${b}` });
      }
      if (ib < 5) {
        candidates.push({ f: fBand, reason: `${fBand.tex} uses only the ${bands[ib]} runners aged ${b} to ${b + 4} instead of all ${atB} who were at least ${b}` });
      }
      pool = shuffle(candidates).slice(0, 3);
    } while (
      tries < 200 &&
      new Set([correct.value, ...pool.map(p => p.f.value)]).size !== 4
    );

    const g = gcd(atB, atA) || 1;
    const reducedStep = g > 1 ? ` = \\frac{${atB / g}}{${atA / g}}` : '';
    const sumTex = (arr: number[]) => arr.length === 1 ? `${arr[0]}` : `${arr.join(' + ')} = ${arr.reduce((s, x) => s + x, 0)}`;

    const td = 'border: 1px solid currentColor; padding: 8px;';
    const rows = starts.map((s, i) => `    <tr>
      <td style="${td}">${s} to ${s + 4}</td>
      <td style="${td}">${bands[i]}</td>
    </tr>`).join('\n');
    const tableCode = `<table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent; width: 100%; max-width: 300px;">
  <thead>
    <tr>
      <th style="${td}">Age (years)</th>
      <th style="${td}">Number of runners</th>
    </tr>
  </thead>
  <tbody>
${rows}
  </tbody>
</table>`;

    const optionsData = [
      { text: correct.tex, isCorrect: true, reason: '' },
      ...pool.map(p => ({ text: p.f.tex, isCorrect: false, reason: p.reason }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The table gives the number of runners in the masters division of a local race whose age on race day is within the interval listed. Of those runners who were at least ${a} years old on race day, what fraction were at least ${b} years old?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correct.tex,
      explanation: `Choice ${correctLetter} is correct. The number of runners who were at least ${a} years old is $${sumTex(bands.slice(ia))}$. Of those, the number who were at least ${b} years old is $${sumTex(bands.slice(ib))}$. Therefore, the fraction is $\\frac{${atB}}{${atA}}${reducedStep}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
