import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 772
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 7, intercept: -4, x values: 3,5,8]
 * - Difficulty factors: [Table verification, strict inequality y > mx + b]
 * - Distractor patterns: [Tables with some points satisfying, some not]
 * - Constraints: [Correct table must satisfy y > mx + b for ALL points; each
 *   distractor must fail at exactly one point]
 * - Question type: [Table -> Multiple Choice Text]
 * - Figure generation: [HTML table inside each option]
 */

export const generator_772 = {
  metadata: {
    id: "772",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1243): no wrong choice had a reason (the explanation only said each other table
    // "has at least one row" that fails), the wrong tables were random points just past the
    // line, the boundary values in the explanation sat outside math, the table headers and
    // values were not typeset, and it was always y > mx - b with a positive slope. Now the
    // slope sign, the constant sign and the symbol (> or <) vary, the x values can be negative
    // or zero, the tables are typeset, and each wrong table is a real slip (a point on the
    // boundary line, the symbol reversed, or checking only the first row) whose reason names
    // the failing value.
    let slope = 0, intercept = 0, greater = true;
    let xs: number[] = [], ts: number[] = [];
    let tables: number[][] = [];
    let eqRow = 0, badRow = 0;
    for (let tries = 0; tries < 200; tries++) {
      slope = getRandomInt(2, 9) * (getRandomInt(0, 1) ? 1 : -1);
      intercept = getRandomInt(1, 9) * (getRandomInt(0, 1) ? 1 : -1);
      greater = getRandomInt(0, 1) === 1;
      const x1 = getRandomInt(-3, 3);
      const x2 = x1 + getRandomInt(1, 3);
      const x3 = x2 + getRandomInt(1, 3);
      xs = [x1, x2, x3];
      ts = xs.map(x => slope * x + intercept);
      const s = greater ? 1 : -1; // direction toward the solution side
      const good = (i: number) => ts[i] + s * getRandomInt(1, 6);
      const wrong = (i: number) => ts[i] - s * getRandomInt(1, 6);
      // Correct table: every row on the solution side.
      const correct = [good(0), good(1), good(2)];
      // Slip 1: one row lies on the boundary line (treats the strict symbol as including equality).
      eqRow = getRandomInt(0, 2);
      const onLine = [0, 1, 2].map(i => (i === eqRow ? ts[i] : good(i)));
      // Slip 2: every row on the other side (symbol reversed).
      const reversed = [wrong(0), wrong(1), wrong(2)];
      // Slip 3: the first row works, a later row does not (checked only the first row).
      badRow = getRandomInt(1, 2);
      const firstOnly = [0, 1, 2].map(i => (i === badRow ? wrong(i) : good(i)));
      tables = [correct, onLine, reversed, firstOnly];
      if (new Set(tables.map(t => t.join(','))).size === 4) break;
    }

    const sym = greater ? '\\gt' : '\\lt';
    const symNonStrict = greater ? '\\geq' : '\\leq';
    const symReversed = greater ? '\\lt' : '\\gt';
    const more = greater ? 'greater' : 'less';
    const opB = intercept < 0 ? '-' : '+';
    const absB = Math.abs(intercept);
    const lin = `${slope}x ${opB} ${absB}`;
    const ineq = `y ${sym} ${lin}`;
    const boundaryCalc = (i: number) => `${slope}(${xs[i]}) ${opB} ${absB} = ${ts[i]}`;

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
        reason: `at $x = ${xs[eqRow]}$ its value $y = ${onLine[eqRow]}$ equals the boundary value $${ts[eqRow]}$, so that point lies on the line $y = ${lin}$; this table would work only for $y ${symNonStrict} ${lin}$, but the symbol $${sym}$ does not include equality` },
      { text: buildTable(reversed), isCorrect: false,
        reason: `every $y$ in it is ${greater ? 'less' : 'greater'} than its boundary value (for example, $${reversed[0]} ${symReversed} ${ts[0]}$ at $x = ${xs[0]}$), so it lists solutions to $y ${symReversed} ${lin}$, which reverses the inequality symbol` },
      { text: buildTable(firstOnly), isCorrect: false,
        reason: `only some of its rows work: at $x = ${xs[0]}$, $${firstOnly[0]} ${sym} ${ts[0]}$, but at $x = ${xs[badRow]}$, $y = ${firstOnly[badRow]}$ is not ${more} than the boundary value $${ts[badRow]}$; choosing it comes from checking only the first row` },
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctIndex = shuffledOptions.findIndex(o => o.isCorrect);
    const correctOption = shuffledOptions[correctIndex];
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation (all values live and typeset).
    const explanation = `Choice ${correctOption.letter} is correct. Substituting each value of $x$ into $${lin}$ gives the boundary value of $y$: $${boundaryCalc(0)}$, $${boundaryCalc(1)}$, and $${boundaryCalc(2)}$. A point is a solution only if its $y$ is ${more} than its boundary value. In choice ${correctOption.letter}, $${correct[0]} ${sym} ${ts[0]}$, $${correct[1]} ${sym} ${ts[1]}$, and $${correct[2]} ${sym} ${ts[2]}$, so every row is a solution. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data. correctAnswer is the index of the correct (shuffled)
    // option, since the options are tables rather than short text.
    return {
      questionText: `For which of the following tables are all the values of $x$ and their corresponding values of $y$ solutions to the given inequality $${ineq}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctIndex,
      explanation: explanation
    };
  }
};
