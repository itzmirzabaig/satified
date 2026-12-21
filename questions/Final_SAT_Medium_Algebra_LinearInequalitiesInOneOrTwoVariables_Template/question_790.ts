import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 790
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x bound: 22, y < x relationship]
 * - Difficulty factors: [System verification with table, two constraints]
 * - Distractor patterns: [B=fails y<x, C=fails x<bound, D=fails both]
 * - Constraints: [Every (x,y) row of the correct table satisfies y < x AND x < bound]
 * - Question type: [Table -> Multiple Choice (figure options)]
 * - Figure generation: [HTML tables live in the options]
 *
 * No pre-baked "Table A/B/C/D" label is placed in the option text, because the
 * choice letter is only known after shuffling.
 */

export const generator_790 = {
  metadata: {
    id: "790",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1261): the stem and explanation used a bare < and left the numbers outside math,
    // the table values were not typeset, no wrong table had a reason, one wrong table broke
    // both inequalities at once (not a single slip), and every draw was y < x and x < b with
    // the x values always b - 3, b - 2, b - 1 and the same rows failing. Now both symbols vary
    // (y < x or y > x, and x < b or x > b), the x values and failing rows vary, values are
    // typeset with \lt and \gt, and each wrong table is one real slip (checked only the x
    // condition, checked only the y condition, or treated a strict symbol as including
    // equality) whose reason names the row and values that fail. correctAnswer is now the
    // correct option's text, as in the other fixed table questions in this folder.
    type Row = [number, number];
    let yLess = true, xLess = true, xBound = 20, xs: number[] = [];
    let correct: Row[] = [], onlyX: Row[] = [], onlyY: Row[] = [], boundary: Row[] = [];
    let yRow = 0, edgeRow = 2, eqRow = 0, eqOnY = true;
    for (let tries = 0; tries < 200; tries++) {
      yLess = getRandomInt(0, 1) === 1;   // y < x  (else y > x)
      xLess = getRandomInt(0, 1) === 1;   // x < b  (else x > b)
      xBound = getRandomInt(15, 40);

      // STEP 1: Three increasing x-values on the solution side of the bound.
      const gap1 = getRandomInt(1, 2), gap2 = getRandomInt(1, 2);
      if (xLess) {
        const x3 = xBound - getRandomInt(1, 3);
        xs = [x3 - gap1 - gap2, x3 - gap2, x3];
      } else {
        const x1 = xBound + getRandomInt(1, 3);
        xs = [x1, x1 + gap1, x1 + gap1 + gap2];
      }
      // The row next to the bound (largest x when x < b, smallest x when x > b), so the
      // x-values stay in increasing order when that row is moved past or onto the bound.
      edgeRow = xLess ? 2 : 0;
      const goodY = (x: number) => (yLess ? x - getRandomInt(1, 4) : x + getRandomInt(1, 4));
      const badY = (x: number) => (yLess ? x + getRandomInt(1, 4) : x - getRandomInt(1, 4));

      correct = xs.map(x => [x, goodY(x)] as Row);

      // Slip 1: checked only the x condition. One row has y on the wrong side of x.
      yRow = getRandomInt(0, 2);
      onlyX = xs.map((x, i) => [x, i === yRow ? badY(x) : goodY(x)] as Row);

      // Slip 2: checked only the y condition. The edge row's x is past the bound.
      const pastX = xLess ? xBound + getRandomInt(1, 3) : xBound - getRandomInt(1, 3);
      onlyY = xs.map((x, i) => (i === edgeRow ? [pastX, goodY(pastX)] : [x, goodY(x)]) as Row);

      // Slip 3: treated a strict symbol as including equality. Either one row has y = x, or
      // the edge row has x equal to the bound.
      eqOnY = getRandomInt(0, 1) === 1;
      eqRow = eqOnY ? getRandomInt(0, 2) : edgeRow;
      boundary = xs.map((x, i) => {
        if (i !== eqRow) return [x, goodY(x)] as Row;
        return (eqOnY ? [x, x] : [xBound, goodY(xBound)]) as Row;
      });

      const keys = [correct, onlyX, onlyY, boundary].map(t => t.map(r => r.join(',')).join(';'));
      if (new Set(keys).size === 4) break;
    }

    const ySym = yLess ? '\\lt' : '\\gt';
    const xSym = xLess ? '\\lt' : '\\gt';
    const ySymNot = yLess ? '\\geq' : '\\leq';
    const xSymNot = xLess ? '\\geq' : '\\leq';
    const yWord = yLess ? 'less' : 'greater';
    const xWord = xLess ? 'less' : 'greater';

    // STEP 2: Table builder (headers and values typeset).
    const cellTh = 'border: 1px solid currentColor; padding: 8px;';
    const cellTd = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const buildTable = (rows: Row[]) =>
      `<table style="border-collapse: collapse; margin: 10px auto;"><thead><tr>` +
      `<th style="${cellTh}">$x$</th><th style="${cellTh}">$y$</th></tr></thead><tbody>` +
      rows.map(([x, y]) => `<tr><td style="${cellTd}">$${x}$</td><td style="${cellTd}">$${y}$</td></tr>`).join('') +
      `</tbody></table>`;

    const [yx, yy] = onlyX[yRow];
    const [px] = onlyY[edgeRow];
    const [ex, ey] = boundary[eqRow];
    const optionsData = [
      { text: buildTable(correct), isCorrect: true, reason: '' },
      { text: buildTable(onlyX), isCorrect: false,
        reason: `in its row with $x = ${yx}$, the value of $y$ is $${yy}$, and $${yy} ${ySymNot} ${yx}$, so $y ${ySym} x$ is false there; choosing it comes from checking only $x ${xSym} ${xBound}$` },
      { text: buildTable(onlyY), isCorrect: false,
        reason: `it has the value $x = ${px}$, and $${px} ${xSymNot} ${xBound}$, so $x ${xSym} ${xBound}$ is false there; choosing it comes from checking only $y ${ySym} x$` },
      { text: buildTable(boundary), isCorrect: false,
        reason: eqOnY
          ? `in its row with $x = ${ex}$, the value $y = ${ey}$ is equal to $x$, not ${yWord} than it, so $y ${ySym} x$ is false there; choosing it comes from treating $${ySym}$ as if it included equality`
          : `it has the value $x = ${ex}$, which is equal to $${xBound}$, not ${xWord} than it, so $x ${xSym} ${xBound}$ is false there; choosing it comes from treating $${xSym}$ as if it included equality` }
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation (all values typeset).
    const explanation =
      `Choice ${correctOption.letter} is correct. A pair $(x, y)$ is a solution to the system only if it satisfies both $y ${ySym} x$ and $x ${xSym} ${xBound}$. ` +
      `In choice ${correctOption.letter}, each value of $x$ is ${xWord} than $${xBound}$: $${xs[0]} ${xSym} ${xBound}$, $${xs[1]} ${xSym} ${xBound}$, and $${xs[2]} ${xSym} ${xBound}$. ` +
      `Each value of $y$ is ${yWord} than its value of $x$: $${correct[0][1]} ${ySym} ${xs[0]}$, $${correct[1][1]} ${ySym} ${xs[1]}$, and $${correct[2][1]} ${ySym} ${xs[2]}$. So every row is a solution. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data. The system sits on its own lines, as in question_778.
    return {
      questionText: `For which of the following tables are all the values of $x$ and their corresponding values of $y$ solutions to the given system of inequalities?\n\n$y ${ySym} x$\n$x ${xSym} ${xBound}$`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
