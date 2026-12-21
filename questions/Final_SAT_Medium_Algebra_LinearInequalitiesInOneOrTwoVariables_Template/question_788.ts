import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 788
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient: 2, constant: 883 (three-digit), x values: 440-442]
 * - Difficulty factors: [Table verification, inequality testing]
 * - Distractor patterns: [Tables where some points satisfy but not all]
 * - Constraints: [Must satisfy ax - y > c for ALL table entries]
 * - Question type: [Table -> Multiple Choice Text]
 * - Figure generation: [HTML Table inside each option]
 *
 * FIXED / REBUILT:
 * - correctAnswer equals the correct option's exact text (the table HTML).
 * - Removed the baked-in "Table A/B/C/D" labels; the choice letter comes only
 *   from the shuffle.
 * - Answer-first thresholds keep every y a small positive integer, and
 *   a*x1 >= 60 > threshold1 + 5 keeps the constant c and every y positive.
 */

export const generator_788 = {
  metadata: {
    id: "788",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1259): the explanation used the undefined letters a and c ("ax - y > c"), left
    // x, y and the numbers outside math, said "fails because" instead of "is incorrect
    // because", and two reasons named no values; two wrong tables were the same slip (a row on
    // the boundary); the table values were not typeset; and every draw used the symbol >. Now
    // the symbol (> or <) varies, the tables are typeset, and each wrong table is one real slip
    // (a row on the boundary, not reversing the symbol when multiplying by -1, or checking only
    // the first row) whose reason names the values that fail.
    let a = 2, constant = 0, greater = true;
    let xs: number[] = [], ts: number[] = [];
    let tables: number[][] = [];
    let eqRow = 0, badRow = 0;
    for (let tries = 0; tries < 200; tries++) {
      // STEP 1: Answer-first design. y-boundary t = a*x - c at each x.
      a = getRandomInt(2, 5);
      const x1 = getRandomInt(30, 50);
      const x2 = x1 + getRandomInt(1, 3);
      const x3 = x2 + getRandomInt(1, 3);
      xs = [x1, x2, x3];
      const threshold1 = getRandomInt(15, 35);
      constant = a * x1 - threshold1; // >= 60 - 35 = 25 > 0
      ts = xs.map(x => a * x - constant);
      greater = getRandomInt(0, 1) === 1;
      // a*x - y > c  <=>  y < t (solutions below);  a*x - y < c  <=>  y > t (solutions above)
      const s = greater ? -1 : 1;
      const good = (i: number) => ts[i] + s * getRandomInt(1, 5);
      const wrong = (i: number) => ts[i] - s * getRandomInt(1, 5);
      // Correct table: every row on the solution side.
      const correct = [good(0), good(1), good(2)];
      // Slip 1: one row on the boundary (treats the strict symbol as including equality).
      eqRow = getRandomInt(0, 2);
      const onLine = [0, 1, 2].map(i => (i === eqRow ? ts[i] : good(i)));
      // Slip 2: every row on the other side (did not reverse the symbol after multiplying by -1).
      const reversed = [wrong(0), wrong(1), wrong(2)];
      // Slip 3: the first row works, a later row does not (checked only the first row).
      badRow = getRandomInt(1, 2);
      const firstOnly = [0, 1, 2].map(i => (i === badRow ? wrong(i) : good(i)));
      tables = [correct, onLine, reversed, firstOnly];
      if (new Set(tables.map(t => t.join(','))).size === 4) break;
    }

    const sym = greater ? '\\gt' : '\\lt';
    const solSym = greater ? '\\lt' : '\\gt';   // symbol in the solved form y ? ax - c
    const cmp = greater ? 'greater than' : 'less than';
    const yWord = greater ? 'less' : 'greater';  // solutions have y less (or greater) than t
    const ineq = `${a}x - y ${sym} ${constant}`;
    const value = (i: number, y: number) => a * xs[i] - y;
    const boundaryCalc = (i: number) => `${a}(${xs[i]}) - ${constant} = ${ts[i]}`;

    // STEP 2: Table builder (headers and values typeset).
    const cellTh = 'border: 1px solid currentColor; padding: 8px;';
    const cellTd = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const buildTable = (ys: number[]) =>
      `<table style="border-collapse: collapse; margin: 10px auto;"><thead><tr>` +
      `<th style="${cellTh}">$x$</th><th style="${cellTh}">$y$</th></tr></thead><tbody>` +
      xs.map((x, i) => `<tr><td style="${cellTd}">$${x}$</td><td style="${cellTd}">$${ys[i]}$</td></tr>`).join('') +
      `</tbody></table>`;

    const [correct, onLine, reversed, firstOnly] = tables;
    const optionsData = [
      { text: buildTable(correct), isCorrect: true, reason: '' },
      { text: buildTable(onLine), isCorrect: false,
        reason: `at $x = ${xs[eqRow]}$ its value $y = ${onLine[eqRow]}$ equals the boundary value, so $${a}(${xs[eqRow]}) - ${onLine[eqRow]} = ${constant}$, which is not ${cmp} $${constant}$ because the symbol $${sym}$ does not include equality` },
      { text: buildTable(reversed), isCorrect: false,
        reason: `every $y$ in it is ${greater ? 'greater' : 'less'} than its boundary value (for example, $${reversed[0]} ${sym} ${ts[0]}$ at $x = ${xs[0]}$), which comes from not reversing the symbol when multiplying both sides by $-1$ and using $y ${sym} ${a}x - ${constant}$` },
      { text: buildTable(firstOnly), isCorrect: false,
        reason: `only some of its rows work: at $x = ${xs[0]}$, $${a}(${xs[0]}) - ${firstOnly[0]} = ${value(0, firstOnly[0])}$, which is ${cmp} $${constant}$, but at $x = ${xs[badRow]}$, $${a}(${xs[badRow]}) - ${firstOnly[badRow]} = ${value(badRow, firstOnly[badRow])}$, which is not; choosing it comes from checking only the first row` }
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation (all values live and typeset).
    const explanation =
      `Choice ${correctOption.letter} is correct. Subtracting $${a}x$ from both sides of $${ineq}$ gives $-y ${sym} ${constant} - ${a}x$, and multiplying both sides by $-1$ reverses the symbol, so $y ${solSym} ${a}x - ${constant}$. ` +
      `Substituting each value of $x$ into $${a}x - ${constant}$ gives the boundary value of $y$: $${boundaryCalc(0)}$, $${boundaryCalc(1)}$, and $${boundaryCalc(2)}$. ` +
      `A point is a solution only if its $y$ is ${yWord} than its boundary value. In choice ${correctOption.letter}, $${correct[0]} ${solSym} ${ts[0]}$, $${correct[1]} ${solSym} ${ts[1]}$, and $${correct[2]} ${solSym} ${ts[2]}$, so every row is a solution. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data.
    return {
      questionText: `For which of the following tables are all the values of $x$ and their corresponding values of $y$ solutions to the given inequality $${ineq}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
