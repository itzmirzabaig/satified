import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 786
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 4, intercept: 8, x values: 2,4,6]
 * - Difficulty factors: [Table verification, strict inequality y > 4x + 8]
 * - Distractor patterns: [A=only one point checks, others fail]
 * - Constraints: [Must satisfy y > 4x + 8 for ALL points]
 * - Question type: [Table→Multiple Choice Text]
 * - Figure generation: [HTML Table in question content]
 */

export const generator_786 = {
  metadata: {
    id: "786",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1257): the wrong choices had no reasons in the required form (the explanation said
  // "Choice X fails because" and two of the three named no values), the boundary values in the
  // explanation sat outside math, the table headers and values were not typeset, the
  // inequality used a bare >, and every draw was y > mx + b with a positive slope and
  // constant, positive x values, and the middle row as the failing row. Now the slope sign,
  // the constant sign and the symbol (> or <) vary, the x values can be negative or zero, the
  // failing row varies, the tables are typeset, and each wrong table is a real slip (every
  // point on the boundary line, the symbol reversed, or checking only the first row) whose
  // reason names its values.
  generate: (): QuestionData => {
    // STEP 1: Boundary line y = slope x + intercept and the x values.
    const slope = getRandomInt(3, 6) * getRandomElement([1, -1]);
    const intercept = getRandomInt(5, 15) * getRandomElement([1, -1]);
    const greater = getRandomElement([true, false]);
    const x1 = getRandomInt(-2, 3);
    const x2 = x1 + getRandomInt(2, 3);
    const x3 = x2 + getRandomInt(2, 3);
    const xs = [x1, x2, x3];
    const ts = xs.map(x => slope * x + intercept);   // boundary value of y at each x

    // STEP 2: Tables (all integers). s points toward the solution side.
    const s = greater ? 1 : -1;
    const good = (i: number) => ts[i] + s * getRandomInt(2, 5);
    const wrong = (i: number) => ts[i] - s * getRandomInt(1, 4);
    const correct = [good(0), good(1), good(2)];
    // Slip 1: every point on the boundary line (treats the strict symbol as including equality).
    const onLine = [...ts];
    // Slip 2: every point on the other side (symbol reversed).
    const reversed = [wrong(0), wrong(1), wrong(2)];
    // Slip 3: the first row works but a later row does not (checked only the first row).
    const badRow = getRandomInt(1, 2);
    const firstOnly = [0, 1, 2].map(i => (i === badRow ? wrong(i) : good(i)));
    // The four tables always differ: all rows on the solution side, all on the line, all on
    // the other side, or a mix, so no redraw is needed.

    const sym = greater ? '\\gt' : '\\lt';
    const symNonStrict = greater ? '\\ge' : '\\le';
    const symReversed = greater ? '\\lt' : '\\gt';
    const more = greater ? 'greater' : 'less';
    const opB = intercept < 0 ? '-' : '+';
    const absB = Math.abs(intercept);
    const lin = `${slope}x ${opB} ${absB}`;
    const boundaryCalc = (i: number) => `${slope}(${xs[i]}) ${opB} ${absB} = ${ts[i]}`;

    // STEP 3: Table builder (headers and values typeset).
    const cellTh = 'border: 1px solid currentColor; padding: 8px;';
    const cellTd = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const buildTable = (ys: number[]) =>
      `<table style="border-collapse: collapse; margin: 10px auto;"><thead><tr>` +
      `<th style="${cellTh}">$x$</th><th style="${cellTh}">$y$</th></tr></thead><tbody>` +
      xs.map((x, i) => `<tr><td style="${cellTd}">$${x}$</td><td style="${cellTd}">$${ys[i]}$</td></tr>`).join('') +
      `</tbody></table>`;

    // STEP 4: Options; the option text is the table itself.
    const optionsData = [
      { text: buildTable(correct), isCorrect: true, reason: '' },
      { text: buildTable(onLine), isCorrect: false,
        reason: `its $y$-values $${onLine[0]}$, $${onLine[1]}$, and $${onLine[2]}$ equal the boundary values exactly, so every point lies on the line $y = ${lin}$; this table would work only for $y ${symNonStrict} ${lin}$, but the symbol $${sym}$ does not include equality` },
      { text: buildTable(reversed), isCorrect: false,
        reason: `every $y$ in it is ${greater ? 'less' : 'greater'} than its boundary value ($${reversed[0]} ${symReversed} ${ts[0]}$, $${reversed[1]} ${symReversed} ${ts[1]}$, and $${reversed[2]} ${symReversed} ${ts[2]}$), so it lists solutions to $y ${symReversed} ${lin}$, which reverses the inequality symbol` },
      { text: buildTable(firstOnly), isCorrect: false,
        reason: `only some of its rows work: at $x = ${xs[0]}$, $${firstOnly[0]} ${sym} ${ts[0]}$, but at $x = ${xs[badRow]}$, $y = ${firstOnly[badRow]}$ is not ${more} than the boundary value $${ts[badRow]}$; choosing it comes from checking only the first row` }
    ];

    // STEP 5: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 6: Explanation (all values live and typeset).
    const explanation = `Choice ${correctOption.letter} is correct. A point $(x, y)$ is a solution only if its $y$ is ${more} than the value of $${lin}$ at its $x$. Substituting each value of $x$ gives the boundary values $${boundaryCalc(0)}$, $${boundaryCalc(1)}$, and $${boundaryCalc(2)}$. In choice ${correctOption.letter}, $${correct[0]} ${sym} ${ts[0]}$, $${correct[1]} ${sym} ${ts[1]}$, and $${correct[2]} ${sym} ${ts[2]}$, so all three points are solutions. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 7: Return question data.
    return {
      questionText: `For which of the following tables are all the values of $x$ and their corresponding values of $y$ solutions to the given inequality? $$y ${sym} ${lin}$$`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};
