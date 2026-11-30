import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1203
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Functions
 * - Format: Table.
 * - Logic: Find a and b from points, then calculate a - b.
 *
 * REVIEW FIX: the explanation used bold numbered headings, printed
 * "b = -180 = -180", and gave no reason for any wrong choice.
 */

export const generator_1203 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // f(x) = ax + b, with f(xInt) = 0
    const a = getRandomInt(30, 80);
    const xInt = getRandomInt(2, 5);
    const b = -a * xInt;

    const rows = [xInt - 1, xInt, xInt + 1].map(x => ({ x, y: a * x + b }));
    const answer = a - b;

    const optionsData = [
      { value: answer, isCorrect: true, reason: '' },
      { value: a + b, isCorrect: false, reason: `$${a + b}$ is the value of $a + b$, not $a - b$` },
      { value: a, isCorrect: false, reason: `$${a}$ is the value of $a$, not $a - b$` },
      { value: -b, isCorrect: false, reason: `$${-b}$ is the value of $-b$, not $a - b$` }
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: `$${opt.value}$`,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // Borders only, transparent background, centered
    const cell = 'border: 1px solid currentColor; padding: 6px 20px;';
    const tableHTML = `
      <table style="border-collapse: collapse; margin: 0 auto 20px auto; text-align: center; font-size: 0.9em;">
        <thead><tr><th style="${cell}">$x$</th><th style="${cell}">$f(x)$</th></tr></thead>
        <tbody>${rows.map(r => `<tr><td style="${cell}">$${r.x}$</td><td style="${cell}">$${r.y}$</td></tr>`).join('')}</tbody>
      </table>
    `;

    const explanation = `Choice ${correctOption.letter} is correct. For the function $f(x) = ax + b$, the constant $a$ is the slope of the graph of $y = f(x)$. Using the points $(${rows[0].x}, ${rows[0].y})$ and $(${rows[1].x}, 0)$ from the table, $a = \\frac{0 - (${rows[0].y})}{${rows[1].x} - ${rows[0].x}} = \\frac{${a}}{1} = ${a}$. The table shows that $f(${xInt}) = 0$, so substituting $${xInt}$ for $x$ and $${a}$ for $a$ gives $0 = ${a}(${xInt}) + b$, or $0 = ${a * xInt} + b$. Subtracting $${a * xInt}$ from both sides gives $b = ${b}$. Therefore, $a - b = ${a} - (${b}) = ${answer}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `For the linear function $f$, the table shows three values of $x$ and their corresponding values of $f(x)$. The function $f$ is defined by $f(x) = ax + b$, where $a$ and $b$ are constants. What is the value of $a - b$?`,
      figureCode: tableHTML,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
