import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 758
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [table: (0,-2), (2,4), (6,16), slope: 3, f(3) = 7]
 * - Difficulty factors: [Finding slope from table, extending to find missing value]
 * - Distractor patterns: [A = linear step, C = wrong calculation, D = wrong calculation]
 * - Constraints: [Table must show consistent linear pattern]
 * - Question type: [Table in Question→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 */

export const generator_758 = {
  metadata: {
    id: "758",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed (Q1229): the stem said "the table above"; the wrong choices were the answer minus 1,
  // plus 1 and plus 2 with reasons like "it computation error" (no real slips, broken grammar,
  // no values); the explanation left "y-intercept" and its value outside math, could show
  // "+ 0", and wrapped positive numbers in parentheses; the table and choices were not typeset;
  // and every draw used f, x = 0, 2, 6, a positive slope and asked for f(3). Now the function
  // name, the x values, their spacing, the slope sign and the asked input vary, the table and
  // choices are typeset, and each wrong choice is a real slip whose reason names its value.
  generate: (): QuestionData => {
    const p = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const term = (c: number) => (c < 0 ? ` - ${-c}` : ` + ${c}`);

    for (let attempt = 0; attempt < 500; attempt++) {
      const fn = getRandomElement(['f', 'g', 'h']);
      const m = getRandomElement([1, 1, -1]) * getRandomInt(2, 6);
      const b = getRandomElement([1, -1]) * getRandomInt(1, 9);
      // Spacing of 2 or 3 so that forgetting to divide by the change in x is a real slip.
      const d = getRandomInt(2, 3);
      const x1 = getRandomElement([0, 0, -2, -1, 1, 2, 3]);
      const xs = [x1, x1 + d, x1 + 2 * d];
      const ys = xs.map(x => m * x + b);
      if (ys.some(y => y === 0 || Math.abs(y) > 60)) continue;
      // When x = 0 is in the table, b is read from it directly.
      const hasZero = xs.includes(0);

      // Asked input: an integer near the table that is not in it and is not 0.
      const candidates: number[] = [];
      for (let x = x1 + 1; x <= x1 + 2 * d + 3; x++) if (!xs.includes(x) && x !== 0) candidates.push(x);
      const t = getRandomElement(candidates);
      const answer = m * t + b;

      // Slope rows: the first two, or the second and third when the first row is x = 0 (avoids "- 0").
      const r = x1 === 0 ? 1 : 0;
      const [xA, xB] = [xs[r], xs[r + 1]];
      const [yA, yB] = [ys[r], ys[r + 1]];
      const [x0, y0] = [xs[0], ys[0]];
      const dy = yB - yA;                       // m * d
      const P = m * x0;

      const noDivide = y0 + dy * (t - x0);      // used the change in f(x) per row as the slope
      const noConst = m * t;                    // left out the constant term
      const third = !hasZero
        ? { value: m * t + y0,                  // used the first table value as the constant term
            reason: `$${m * t + y0}$ results from using $${y0}$, the value of $${fn}(x)$ in the first row of the table, as the constant term, but the constant term is the value of $${fn}(x)$ when $x = 0$, which is $${b}$` }
        : { value: -m * t + b,                  // slope with the wrong sign
            reason: `$${-m * t + b}$ results from using $${-m}$ as the slope, which has the wrong sign and comes from subtracting the values of $${fn}(x)$ in one order and the values of $x$ in the other order` };

      const optionsData = [
        { value: answer, isCorrect: true, reason: '' },
        { value: noDivide, isCorrect: false,
          reason: `$${noDivide}$ results from using $${dy}$, the change in $${fn}(x)$ from one row to the next, as the slope, but the change in $x$ between rows is $${d}$, so the slope is $\\frac{${dy}}{${d}} = ${m}$` },
        { value: noConst, isCorrect: false,
          reason: `$${noConst}$ is $${m}(${t})$, which leaves out the constant term, $${b}$` },
        { value: third.value, isCorrect: false, reason: third.reason }
      ].map(o => ({ ...o, text: `$${o.value}$` }));
      if (new Set(optionsData.map(o => o.value)).size < 4) continue;

      const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
      const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;"><thead><tr><th style="${cell}">$x$</th><th style="${cell}">$${fn}(x)$</th></tr></thead><tbody>` +
        xs.map((x, i) => `<tr><td style="${cell}">$${x}$</td><td style="${cell}">$${ys[i]}$</td></tr>`).join('') +
        `</tbody></table>`;

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const slopeStep = `Write $${fn}(x) = mx + b$, where $m$ is the slope and $b$ is a constant. The slope is the change in $${fn}(x)$ divided by the change in $x$. Using the ${r === 0 ? 'first two rows' : 'second and third rows'} of the table, $m = \\frac{${yB} - ${p(yA)}}{${xB} - ${p(xA)}} = \\frac{${dy}}{${d}} = ${m}$.`;
      const constStep = hasZero
        ? ` The table shows that $${fn}(0) = ${b}$, so $b = ${b}$.`
        : ` Substituting $${m}$ for $m$ and the first row, $x = ${x0}$ and $${fn}(x) = ${y0}$, gives $${y0} = ${m}(${x0}) + b$, or $${y0} = ${P} + b$, so $b = ${y0} ${P < 0 ? '+' : '-'} ${Math.abs(P)} = ${b}$.`;
      const evalStep = ` Therefore, $${fn}(x) = ${m}x${term(b)}$, and $${fn}(${t}) = ${m}(${t})${term(b)} = ${m * t}${term(b)} = ${answer}$.`;

      return {
        questionText: `The table shows three values of $x$ and their corresponding values of $${fn}(x)$ for the linear function $${fn}$. What is the value of $${fn}(${t})$? ${tableCode}`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${slopeStep}${constStep}${evalStep} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_758: no valid draw');
  }
};
