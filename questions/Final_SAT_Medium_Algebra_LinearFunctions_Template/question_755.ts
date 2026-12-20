import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 755
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [g(1)=54, g(2)=51, g(3)=48, g(4)=45, slope=-3, intercept=57]
 * - Difficulty factors: [Finding y-intercept from table with negative slope]
 * - Distractor patterns: [A = slope, B = wrong calculation, C = first value]
 * - Constraints: [Table must show consistent linear decrease]
 * - Question type: [Table in Question→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 */

export const generator_755 = {
  metadata: {
    id: "755",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed (Q1226): one wrong choice was the intercept minus 30 ("results from miscalculation",
  // no real slip), another was the absolute value of the slope although the slope was negative,
  // reasons named no values, the explanation had numbers and the substituted equation outside
  // math, the table and choices were not typeset, and every draw used x = 1, 2, 3, 4, the name g,
  // a negative slope and asked for b. Now the function name, the x values, their spacing and the
  // slope sign vary, it asks for b or for m, choices are typeset, and each wrong choice is a real
  // slip whose reason names its value.
  generate: (): QuestionData => {
    const p = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    for (let attempt = 0; attempt < 500; attempt++) {
      const fn = getRandomElement(['f', 'g', 'h']);
      const ask = getRandomElement(['b', 'm']);
      const m = getRandomElement([1, -1]) * getRandomInt(2, 6);
      const b = getRandomInt(15, 70);
      // Asking for m uses a spacing of 2 or 3 so that forgetting to divide by the change in x is a real slip.
      const d = ask === 'm' ? getRandomInt(2, 3) : getRandomInt(1, 2);
      const x1 = getRandomInt(1, 4);
      const xs = [0, 1, 2, 3].map(i => x1 + i * d);
      const ys = xs.map(x => m * x + b);
      if (ys.some(y => y === 0 || Math.abs(y) > 99)) continue;

      const [xA, xB] = [xs[0], xs[1]];
      const [yA, yB] = [ys[0], ys[1]];
      const dy = yB - yA;               // m * d
      const P = m * xA;                 // m times the first x value

      let optionsData: { text: string; value: number; isCorrect: boolean; reason: string }[];
      if (ask === 'b') {
        const bAdded = yA + P;          // added m*x1 instead of subtracting it
        optionsData = [
          { value: b, isCorrect: true, reason: '' },
          { value: yA, isCorrect: false,
            reason: `$${yA}$ is $${fn}(${xA})$, the value of $${fn}(x)$ in the first row of the table, but $b$ is the value of $${fn}(x)$ when $x = 0$` },
          { value: m, isCorrect: false,
            reason: `$${m}$ is the value of $m$, the slope, not the value of $b$` },
          { value: bAdded, isCorrect: false,
            reason: `$${bAdded}$ results from adding $${m}(${xA}) = ${P}$ to $${yA}$ instead of subtracting it when solving for $b$` }
        ].map(o => ({ ...o, text: `$${o.value}$` }));
      } else {
        optionsData = [
          { value: m, isCorrect: true, reason: '' },
          { value: -m, isCorrect: false,
            reason: `$${-m}$ has the wrong sign; it results from subtracting the values of $${fn}(x)$ in one order and the values of $x$ in the other order` },
          { value: dy, isCorrect: false,
            reason: `$${dy}$ is the change in $${fn}(x)$ from one row to the next, but the slope is that change divided by the change in $x$, which is $${d}$` },
          { value: b, isCorrect: false,
            reason: `$${b}$ is the value of $b$, the $y$-intercept, not the value of $m$` }
        ].map(o => ({ ...o, text: `$${o.value}$` }));
      }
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

      const slopeStep = `The slope $m$ is the change in $${fn}(x)$ divided by the change in $x$. Using the first two rows of the table, $m = \\frac{${yB} - ${p(yA)}}{${xB} - ${xA}} = \\frac{${dy}}{${d}} = ${m}$.`;
      const interceptStep = ` Substituting $${m}$ for $m$ and the first row, $x = ${xA}$ and $${fn}(x) = ${yA}$, into $${fn}(x) = mx + b$ gives $${yA} = ${m}(${xA}) + b$, or $${yA} = ${P} + b$. Solving for $b$ gives $b = ${yA} ${P < 0 ? '+' : '-'} ${Math.abs(P)} = ${b}$.`;
      const solution = ask === 'b' ? slopeStep + interceptStep : slopeStep;

      return {
        questionText: `For the linear function $${fn}$, the table shows four values of $x$ and their corresponding values of $${fn}(x)$. The function can be written as $${fn}(x) = mx + b$, where $m$ and $b$ are constants. What is the value of $${ask}$? ${tableCode}`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_755: no valid draw');
  }
};
