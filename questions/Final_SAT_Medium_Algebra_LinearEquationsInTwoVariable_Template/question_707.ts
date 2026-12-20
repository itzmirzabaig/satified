import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 707
 *
 * INTENT: Given a table of three (x, y) pairs on a line y = mx + b, choose the
 * equation of the line.
 *
 * MATH: slope m is a nonzero integer with |m| in [2,7] (either sign), intercept
 * b is an integer with |b| in [2,12] (either sign) and b != m. The table uses
 * x = x1, x1 + d, x1 + 2d with x1 in [1,5] (never 0, so the intercept is not
 * read straight off the table) and d in {1,2,3}. Wrong choices are real slips:
 * the first y value used as the intercept, a sign error when solving for b,
 * and either the change in y not divided by the change in x (d > 1) or the
 * slope and intercept switched (d = 1). A redraw loop keeps all four distinct.
 */
export const generator_707 = {
  metadata: {
    id: "707",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: the explanation never said why the wrong choices were wrong, two wrong choices
  // were not real slips (y = bx + y0 combined two unrelated mistakes), the math used \( \)
  // while the folder now uses $...$, the choices were plain text, and every draw had
  // x = 1, 2, 3 with a positive slope and intercept. Now the x values, their spacing and
  // the signs vary, each wrong choice is a real slip whose reason names its value, and all
  // math is in $...$.
  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: y = slope * x + intercept.
      const slope = getRandomElement([1, 1, -1]) * getRandomInt(2, 7);
      const intercept = getRandomElement([1, -1]) * getRandomInt(2, 12);
      if (intercept === slope) continue;
      const x1 = getRandomInt(1, 5);
      const d = getRandomElement([1, 1, 2, 3]);
      const xVals = [x1, x1 + d, x1 + 2 * d];
      const yVals = xVals.map(x => slope * x + intercept);
      // A y value of 0 would print "8 - 0" in the slope step; redraw instead.
      if (yVals.includes(0)) continue;
      const [y1, y2] = yVals;
      const mx1 = slope * x1;          // never 0
      const bAdd = y1 + mx1;           // sign slip when solving for b
      const bigSlope = slope * d;      // change in y not divided by the change in x
      const bigB = y1 - bigSlope * x1; // intercept that goes with that slope

      const constStr = (c: number) => (c === 0 ? '' : c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`);
      const line = (m: number, c: number) => `$y = ${m}x${constStr(c)}$`;
      const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

      const fourth = d > 1
        ? { text: line(bigSlope, bigB), isCorrect: false,
            reason: `its slope, $${bigSlope}$, is the change in $y$ between rows, $${y2} - ${par(y1)} = ${bigSlope}$, without dividing by the change in $x$, which is $${d}$` }
        : { text: line(intercept, slope), isCorrect: false,
            reason: `it switches the slope and the $y$-intercept: the slope is $${slope}$ and the $y$-intercept is $${intercept}$, not the other way around` };

      const optionsData = [
        { text: line(slope, intercept), isCorrect: true, reason: '' },
        { text: line(slope, y1), isCorrect: false,
          reason: `its $y$-intercept, $${y1}$, is the value of $y$ when $x = ${x1}$, not when $x = 0$` },
        { text: line(slope, bAdd), isCorrect: false,
          reason: `its $y$-intercept, $${bAdd}$, comes from $b = ${y1} + ${par(mx1)}$ instead of $b = ${y1} - ${par(mx1)}$, a sign error when solving for $b$` },
        fourth
      ];
      if (new Set(optionsData.map(o => o.text)).size !== 4) continue;

      // STEP 2: Table as plain HTML with currentColor borders.
      const th = 'style="border:1px solid currentColor;padding:8px 15px;text-align:center;font-style:italic;"';
      const td = 'style="border:1px solid currentColor;padding:8px 15px;text-align:center;"';
      const neg = (n: number) => String(n).replace('-', '\u2212'); // minus sign in plain HTML
      const rows = xVals.map((x, i) => `<tr><td ${td}>${neg(x)}</td><td ${td}>${neg(yVals[i])}</td></tr>`).join('');
      const tableHTML =
        `<div style="width:100%;max-width:240px;margin:0 auto;">` +
        `<table style="width:100%;border-collapse:collapse;font-family:sans-serif;">` +
        `<thead><tr style="background-color:rgba(127,127,127,0.12);"><th ${th}>x</th><th ${th}>y</th></tr></thead>` +
        `<tbody>${rows}</tbody>` +
        `</table>` +
        `</div>`;

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const slopeStep = d === 1
        ? `$m = \\frac{${y2} - ${par(y1)}}{${xVals[1]} - ${x1}} = ${slope}$`
        : `$m = \\frac{${y2} - ${par(y1)}}{${xVals[1]} - ${x1}} = \\frac{${bigSlope}}{${d}} = ${slope}$`;
      const isolate = mx1 < 0
        ? `Adding $${-mx1}$ to both sides gives $b = ${intercept}$.`
        : `Subtracting $${mx1}$ from both sides gives $b = ${intercept}$.`;

      return {
        questionText: `The table shows three values of $x$ and their corresponding values of $y$. There is a linear relationship between $x$ and $y$. Which equation represents this relationship?`,
        figureCode: tableHTML,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. A linear relationship can be written as $y = mx + b$, where $m$ is the slope and $b$ is the $y$-intercept. Using the first two rows of the table, the slope is ${slopeStep}. Substituting $x = ${x1}$ and $y = ${y1}$ into $y = ${slope}x + b$ gives $${y1} = ${slope}(${x1}) + b$, or $${y1} = ${mx1} + b$. ${isolate} Therefore, the relationship is ${line(slope, intercept)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_707: no valid draw');
  }
};
