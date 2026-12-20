import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1479
 * 
 * ANALYSIS:
 * - Context: Linear Equation from Table (Standard Form).
 * - Given: Table of values.
 * - Task: Find equation Ax + By = C.
 * - Logic: Find y = mx + b first, then rearrange.
 */
export const generator_1479 = {
  metadata: {
    id: "1479",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: the explanation was a markdown list (**Find Slope:** and numbered steps) with no
  // reason for any wrong choice, the choices had no $...$, one wrong choice (x coefficient + 6)
  // matched no real mistake, and every draw used the same x values, a negative slope and a
  // factor of 3. Now each wrong choice is a real slip with its own reason (sign not changed when
  // moving the x term, x and y switched, constant not multiplied), the x values, the sign of the
  // slope and the factor all vary, and the explanation is plain sentences.
  generate: (): QuestionData => {
    // 1. Math Setup: y = mx + b with |m| from 2 to 5 (never 1x), either sign, and b > 0.
    const m = getRandomElement([1, -1]) * getRandomInt(2, 5);
    const b = getRandomInt(10, 70);
    const k = getRandomInt(2, 4); // the answer is -mx + y = b multiplied by k

    // Four x values in equal steps, none of them 0 (so b is not read straight off the table).
    // No y value is 0 either, so the slope step never shows "- 0".
    let x0 = 0, d = 2;
    do {
      x0 = getRandomInt(-8, 2);
      d = getRandomElement([2, 3, 4]);
    } while ([0, 1, 2, 3].some(i => x0 + i * d === 0 || m * (x0 + i * d) + b === 0));
    const xVals = [0, 1, 2, 3].map(i => x0 + i * d);
    const yVals = xVals.map(x => m * x + b);

    // 2. Table Generation (Styled HTML)
    const tableStyle = `
      style="
        border-collapse: collapse; 
        margin: 20px auto; 
        font-family: sans-serif; 
        min-width: 200px;
        border: 1px solid currentColor;
      "
    `;
    const cellStyle = `
      style="
        border: 1px solid currentColor; 
        padding: 8px 15px; 
        text-align: center;
      "
    `;
    
    const rows = xVals.map((x, i) => `
      <tr>
        <td ${cellStyle}>$${x}$</td>
        <td ${cellStyle}>$${yVals[i]}$</td>
      </tr>
    `).join('');
    
    const tableHTML = `
      <table ${tableStyle}>
        <thead>
          <tr style="background-color: rgba(0,0,0,0.05);">
            <th ${cellStyle}>$x$</th>
            <th ${cellStyle}>$y$</th>
          </tr>
        </thead>
        <tbody>
          ${rows}
        </tbody>
      </table>
    `;

    // 3. Equations. Writes px + qy = r with clean signs.
    const lin = (p: number, q: number, r: number) =>
      `${p < 0 ? '-' : ''}${Math.abs(p)}x ${q < 0 ? '-' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}y = ${r}`;
    const A = -m * k;
    const B = k;
    const C = b * k;
    const correctEq = lin(A, B, C);
    const signSlip = lin(m * k, B, C);   // moved mx to the left without changing its sign
    const swapped = lin(B, A, C);        // x = my + b, the roles of x and y switched
    const constSlip = lin(A, B, b);      // multiplied only the left side by k

    const optionsData = [
      { text: `$${correctEq}$`, isCorrect: true, reason: '' },
      { text: `$${signSlip}$`, isCorrect: false, reason: `$${signSlip}$ comes from moving the term $${m}x$ to the left side without changing its sign, so this line has slope $${-m}$ instead of $${m}$` },
      { text: `$${swapped}$`, isCorrect: false, reason: `$${swapped}$ is equivalent to $x = ${m}y + ${b}$, which switches the roles of $x$ and $y$` },
      { text: `$${constSlip}$`, isCorrect: false, reason: `$${constSlip}$ comes from multiplying only the left side of $${lin(-m, 1, b)}$ by $${k}$ and leaving the constant $${b}$ unchanged` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const dy = yVals[3] - yVals[0];
    const dx = xVals[3] - xVals[0];
    const mx1 = m * xVals[1];
    const move = m < 0
      ? `Adding $${-m}x$ to both sides gives $${lin(-m, 1, b)}$`
      : `Subtracting $${m}x$ from both sides gives $${lin(-m, 1, b)}$`;

    return {
      questionText: `The table shows four values of $x$ and their corresponding values of $y$. There is a linear relationship between $x$ and $y$. Which of the following equations represents this relationship?`,
      figureCode: tableHTML,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since the relationship is linear, it can be written as $y = mx + b$, where $m$ is the slope and $b$ is the $y$-intercept. Using the points $(${xVals[0]}, ${yVals[0]})$ and $(${xVals[3]}, ${yVals[3]})$ from the table, the slope is $m = \\frac{${yVals[3]} - ${paren(yVals[0])}}{${xVals[3]} - ${paren(xVals[0])}} = \\frac{${dy}}{${dx}} = ${m}$. Substituting $${m}$ for $m$ and the point $(${xVals[1]}, ${yVals[1]})$ into $y = mx + b$ gives $${yVals[1]} = ${m}(${xVals[1]}) + b$, or $${yVals[1]} = ${mx1} + b$, so $b = ${b}$. The relationship is $y = ${m}x + ${b}$. ${move}. Multiplying both sides of this equation by $${k}$ gives $${correctEq}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
