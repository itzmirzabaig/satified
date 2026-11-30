import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1215
 * 
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Functions
 * - Format: Table.
 * - Logic: Find linear equation y = mx + b from table, then evaluate at a fraction.
 * - Fixes: Replaced Mafs with SVG. Styled table (borders only). Fixed LaTeX escaping.
 * - Removed the SVG graph from the figure per review — the figure is now the
 *   table only (the two table points still determine the line, so the question
 *   remains fully answerable); the graph-building code went with it. Everything
 *   else is unchanged.
 */

export const generator_1215 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // 1. Generate Function Parameters
    // y = mx + b
    const m = getRandomInt(2, 6);       // Slope
    const b = getRandomInt(5, 15);      // Y-intercept
    
    // 2. Generate Table Points
    // Pick integer x-values
    let x1 = getRandomInt(-10, -5);
    // Keep the first y-value from being 0 so that the slope work never subtracts 0.
    while (m * x1 + b === 0) x1 = getRandomInt(-10, -5);
    const x2 = getRandomInt(5, 10);
    
    const y1 = m * x1 + b;
    const y2 = m * x2 + b;

    // 3. Evaluation Point (Fraction)
    // We want evaluate at x = num/den
    const fractions = [
      { n: 1, d: 2 },
      { n: 1, d: 4 },
      { n: 3, d: 4 },
      { n: 1, d: 5 },
      { n: 2, d: 5 }
    ];
    const frac = getRandomElement(fractions);
    
    // Calculate a = m(n/d) + b
    // a = (m*n + b*d) / d
    const numerator = m * frac.n + b * frac.d;
    const denominator = frac.d;
    
    // Simplify
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
    const common = Math.abs(gcd(numerator, denominator));
    const simpleNum = numerator / common;
    const simpleDen = denominator / common;
    
    // Format Result
    // LaTeX display form for the explanation/question text
    const formatFrac = (n: number, d: number) => {
        if (d === 1) return `${n}`;
        return `\\frac{${n}}{${d}}`;
    };

    // Plain typed form for the fill-in answer (student types into a text box):
    // a bare integer when the fraction reduces to a whole number, else "a/b".
    const correctAnswer = simpleDen === 1 ? `${simpleNum}` : `${simpleNum}/${simpleDen}`;

    const answerDisplay = formatFrac(simpleNum, simpleDen);
    const inputFracDisplay = formatFrac(frac.n, frac.d);

    // 4. Build Table HTML
    // Borders only, transparent background, centered
    const tableHTML = `
      <table style="border-collapse: collapse; margin: 0 auto 20px auto; text-align: center; font-size: 0.9em;">
        <thead>
          <tr>
            <th style="border: 1px solid currentColor; padding: 6px 20px;">$x$</th>
            <th style="border: 1px solid currentColor; padding: 6px 20px;">$y$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="border: 1px solid currentColor; padding: 6px 20px;">${x1}</td>
            <td style="border: 1px solid currentColor; padding: 6px 20px;">${y1}</td>
          </tr>
          <tr>
            <td style="border: 1px solid currentColor; padding: 6px 20px;">${x2}</td>
            <td style="border: 1px solid currentColor; padding: 6px 20px;">${y2}</td>
          </tr>
        </tbody>
      </table>
    `;

    // 5. Explanation
    // Before: bold numbered headings, no "The correct answer is" sentence, the bare
    // "$y_2 - (y_1)$" style setup, and no decimal form of the answer.
    const decimalAnswer = numerator / denominator;
    const answerSentence = simpleDen === 1
      ? `The correct answer is $${simpleNum}$.`
      : `The correct answer is $${answerDisplay}$, which can also be entered as $${decimalAnswer}$.`;
    const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    const explanation = `${answerSentence} The line passes through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$ from the table. Its slope is $\\frac{${y2} - ${paren(y1)}}{${x2} - (${x1})} = \\frac{${y2 - y1}}{${x2 - x1}} = ${m}$, so the equation of the line can be written as $y = ${m}x + b$, where $b$ is a constant. Substituting $${x2}$ for $x$ and $${y2}$ for $y$ gives $${y2} = ${m}(${x2}) + b$, or $${y2} = ${m * x2} + b$. Subtracting $${m * x2}$ from both sides gives $b = ${b}$, so the equation is $y = ${m}x + ${b}$. Since the line passes through $(${inputFracDisplay}, a)$, substituting $${inputFracDisplay}$ for $x$ and $a$ for $y$ gives $a = ${m}\\left(${inputFracDisplay}\\right) + ${b}$, or $a = ${answerDisplay}$.`;

    return {
      // "Enter your answer as a fraction or decimal" was dropped: the answer is
      // sometimes a whole number.
      questionText: `The table shows two values of $x$ and their corresponding values of $y$. The graph of the linear equation representing this relationship passes through the point $(${inputFracDisplay}, a)$. What is the value of $a$?`,
      figureCode: tableHTML,
      options: [], // Fill-in-the-blank
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
