import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 729
 *
 * Evaluate a linear function f(x) = (x + c)/d at two points and subtract.
 *   f(p) - f(q) = ((p + c) - (q + c)) / d = (p - q) / d.
 *
 * Construction: the two inputs differ by a multiple of d, so the answer is a
 * clean integer.
 */
export const generator_729 = {
  metadata: {
    id: "729",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: the explanation was markdown (bold numbered steps) and repeated each value
  // ("\dfrac{27}{4} = \frac{27}{4}"), no wrong choice had a reason, one wrong choice was just
  // the answer plus 1 (no real slip), and every draw used x + c with c positive and asked for
  // the larger input minus the smaller. Now the explanation is plain sentences in the site
  // format, each wrong choice is a real slip (difference of the numerators without dividing,
  // the first value alone, the slope alone) with a reason naming its value, the constant can
  // be added or subtracted, the subtraction order varies (so the answer can be negative), and
  // a redraw loop keeps the four choices distinct by value.
  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => {
      let x = Math.abs(a);
      let y = Math.abs(b);
      while (y !== 0) { const t = y; y = x % y; x = t; }
      return x || 1;
    };
    // Reduced fraction as TeX: "a" or "\frac{a}{b}" (numerators here are never negative).
    const fracStr = (n: number, de: number): string => {
      const g = gcd(n, de);
      const nn = n / g;
      const dd = de / g;
      return dd === 1 ? `${nn}` : `\\frac{${nn}}{${dd}}`;
    };

    for (let attempt = 0; attempt < 500; attempt++) {
      // 1. Math setup: f(x) = (x + c)/d, with c positive or negative.
      const c = getRandomElement([1, -1]) * getRandomInt(2, 12);
      const d = getRandomInt(3, 6);
      const lo = getRandomInt(1, 5);
      const k = getRandomInt(2, 4);
      const hi = lo + k * d;                 // hi - lo = k*d, so the answer is an integer
      if (lo + c < 1) continue;              // keep every numerator positive

      // Ask for f(hi) - f(lo) or f(lo) - f(hi).
      const hiFirst = getRandomElement([true, false]);
      const p = hiFirst ? hi : lo;           // first input
      const q = hiFirst ? lo : hi;           // second input
      const np = p + c;                      // numerator of f(p)
      const nq = q + c;                      // numerator of f(q)
      const answerVal = (np - nq) / d;       // = +k or -k

      // 2. Wrong choices, each a real slip.
      const noDivideVal = np - nq;           // subtracted the numerators but never divided by d
      const firstOnlyVal = np / d;           // reported f(p) and never subtracted f(q)
      const slopeVal = 1 / d;                // reported the slope of f

      const vals = [answerVal, noDivideVal, firstOnlyVal, slopeVal];
      const distinct = vals.every((v, i) => vals.every((w, j) => i === j || Math.abs(v - w) > 1e-9));
      if (!distinct) continue;

      const cStr = c < 0 ? `- ${-c}` : `+ ${c}`;
      const fp = fracStr(np, d);
      const slopeStr = `\\frac{1}{${d}}`;

      const optionsData = [
        { text: `$${answerVal}$`, isCorrect: true, reason: '' },
        { text: `$${noDivideVal}$`, isCorrect: false,
          reason: `$${noDivideVal}$ is $${np} - ${nq}$, the difference of the numerators, without dividing by $${d}$` },
        { text: `$${fp}$`, isCorrect: false,
          reason: `$${fp}$ is the value of $f(${p})$ alone, which leaves out subtracting $f(${q})$` },
        { text: `$${slopeStr}$`, isCorrect: false,
          reason: `$${slopeStr}$ is the slope of $f$, which is the change in $f(x)$ when $x$ increases by $1$, but the inputs $${p}$ and $${q}$ differ by $${Math.abs(p - q)}$` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // A value whose fraction reduces is shown both ways, as in "\frac{24}{4} = 6".
      const valueStep = (x: number, n: number) => {
        const red = fracStr(n, d);
        const unreduced = `\\frac{${n}}{${d}}`;
        return `$f(${x}) = \\frac{${x} ${cStr}}{${d}} = ${unreduced}${red === unreduced ? '' : ` = ${red}`}$`;
      };

      return {
        questionText: `For the function $f$ defined by $f(x) = \\dfrac{x ${cStr}}{${d}}$, what is the value of $f(${p}) - f(${q})$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. Substituting $${p}$ for $x$ gives ${valueStep(p, np)}, and substituting $${q}$ for $x$ gives ${valueStep(q, nq)}. Both values have the denominator $${d}$, so $f(${p}) - f(${q}) = \\frac{${np} - ${nq}}{${d}} = \\frac{${np - nq}}{${d}} = ${answerVal}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_729: no valid draw');
  }
};
