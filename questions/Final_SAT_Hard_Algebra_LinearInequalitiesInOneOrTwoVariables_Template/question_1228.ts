import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1228
 * Skill: Linear Inequalities In One Or Two Variables
 * Difficulty: Hard
 *
 * Description: Identifies which table of (x, y) pairs are all solutions to y < slope*x + intercept.
 *   Correct table: every y strictly below the boundary slope*x + intercept.
 *   Distractors each contain at least one pair that fails.
 * Fixes (repair pass):
 *   - correctAnswer was the string "Table B" while options are full HTML tables, so it
 *     matched no option (CORRECT_MISMATCH on every draw). Switched to the numeric index
 *     convention used by the sibling table question (question_1221).
 *   - Removed dead <Mafs> code that referenced an unavailable renderer and was never used.
 *   - Removed the SVG boundary-line figure per review — the inequality is stated in
 *     the stem with its actual coefficients and the options are the tables, so the
 *     question remains fully answerable; the graph-building code went with it.
 *   - Table headers use $x$/$y$ and currentColor borders for theme consistency.
 *   - Explanation derives the choice letter from the shuffled index and verifies each row
 *     from the same live values.
 */

export const generator_1228 = {
  metadata: {
    id: "1228",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: two wrong tables were copies of the correct table with one cell changed, so
    // the table sharing the most cells gave the answer away, the same rows always failed,
    // and the wrong choices had no reasons of their own. The wrong tables are now pairs
    // on the line, pairs on the wrong side, and one failing pair in a random row.
    const slope = getRandomInt(3, 7);
    const intercept = getRandomInt(2, 10);
    const startX = getRandomInt(2, 4);
    const xGap = getRandomInt(1, 3);
    const xValues = [startX, startX + xGap, startX + 2 * xGap];
    const thresholdValues = xValues.map(x => slope * x + intercept);

    const sign = getRandomElement(['<', '>']);
    const inside = sign === '<' ? -1 : 1; // direction from the line into the solutions
    const insideWord = sign === '<' ? 'less' : 'greater';
    const outsideWord = sign === '<' ? 'greater' : 'less';
    const line = `${slope}x + ${intercept}`;

    const correctYValues = thresholdValues.map(t => t + inside * getRandomInt(1, 4));
    const onLineY = [...thresholdValues];
    const wrongSideY = thresholdValues.map(t => t - inside * getRandomInt(1, 4));
    const badRow = getRandomInt(0, 2);
    const mixedY = thresholdValues.map((t, i) => t + (i === badRow ? -inside : inside) * getRandomInt(1, 4));
    // The four tables always differ: the number of pairs that are solutions is 3, 0, 0
    // and 2, and only the second table lies on the line.

    const buildTable = (yVals: number[]) => {
      const rows = xValues.map((x, i) => `
        <tr>
          <td style="border: 1px solid currentColor; padding: 6px; text-align: center;">${x}</td>
          <td style="border: 1px solid currentColor; padding: 6px; text-align: center;">${yVals[i]}</td>
        </tr>`).join('');
      return `
        <table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent; font-size: 0.9em;">
          <thead>
            <tr>
              <th style="border: 1px solid currentColor; padding: 6px;">$x$</th>
              <th style="border: 1px solid currentColor; padding: 6px;">$y$</th>
            </tr>
          </thead>
          <tbody>${rows}
          </tbody>
        </table>`;
    };

    const value = (i: number) => `$${slope}(${xValues[i]}) + ${intercept} = ${thresholdValues[i]}$`;

    const optionsData = [
      { text: buildTable(correctYValues), isCorrect: true, reason: '' },
      { text: buildTable(onLineY), isCorrect: false, reason: `every value of $y$ is equal to $${line}$, and a number is not ${insideWord} than itself; for example, when $x = ${xValues[0]}$, both $y$ and $${line}$ are ${thresholdValues[0]}` },
      { text: buildTable(wrongSideY), isCorrect: false, reason: `every value of $y$ is ${outsideWord} than $${line}$; for example, when $x = ${xValues[0]}$, $y = ${wrongSideY[0]}$ is ${outsideWord} than ${value(0)}` },
      { text: buildTable(mixedY), isCorrect: false, reason: `only two of its three pairs are solutions; when $x = ${xValues[badRow]}$, $y = ${mixedY[badRow]}$ is ${outsideWord} than ${value(badRow)}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOptionIndex = shuffledOptions.findIndex(o => o.isCorrect);
    const correctOption = shuffledOptions[correctOptionIndex];
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const checks = xValues.map((x, i) => `When $x = ${x}$, the value of $${line}$ is ${value(i)}, and $${correctYValues[i]} ${sign} ${thresholdValues[i]}$.`).join(' ');

    return {
      questionText: `For which of the following tables are all the values of $x$ and their corresponding values of $y$ solutions to the inequality $y ${sign} ${line}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOptionIndex,
      explanation: `Choice ${correctOption.letter} is correct. Each pair in the table must have a value of $y$ that is ${insideWord} than $${line}$. ${checks} All three pairs are solutions. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
