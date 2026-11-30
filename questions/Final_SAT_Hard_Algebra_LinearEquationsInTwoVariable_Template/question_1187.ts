import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1187
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Equations In Two Variables
 * - Format: Table -> Translation -> X-intercept.
 * - Logic: Find line h from the table. Translate h down to get k. Find the
 *   x-intercept of k.
 * - Review fixes:
 *   1. The choices had no $ around them, so fractions showed as raw TeX such as
 *      (\frac{25}{4}, 0).
 *   2. The wrong choices had no reasons, and the explanation was a bold outline.
 *   3. The y-intercept of h could be 0, which printed "+ 0" in the explanation.
 */

export const generator_1187 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

    // Format a fraction n/d in lowest terms as a LaTeX string (or a bare integer).
    const formatFrac = (n: number, d: number): string => {
      const common = Math.abs(gcd(n, d)) || 1;
      let sn = n / common;
      let sd = d / common;
      if (sd < 0) { sn = -sn; sd = -sd; } // keep denominator positive
      if (sd === 1) return `${sn}`;
      const sign = sn < 0 ? "-" : "";
      return `${sign}\\frac{${Math.abs(sn)}}{${sd}}`;
    };

    // Sign-aware "+ b" / "- |b|" for slope-intercept display.
    const addTerm = (b: number): string => (b < 0 ? `- ${Math.abs(b)}` : `+ ${b}`);
    const point = (x: string, y: string): string => `\\left(${x}, ${y}\\right)`;

    let slope = 0, x1 = 0, y1 = 0, b_h = 0, x2 = 0, y2 = 0, x3 = 0, y3 = 0;
    let trans = 0, b_k = 0;
    let correct = '', distA = '', distB = '', distC = '';
    do {
      slope = getRandomInt(3, 8);
      x1 = getRandomInt(10, 20);
      y1 = getRandomInt(50, 100);
      b_h = y1 - slope * x1;

      // Table points for h (all satisfy y = slope*x + b_h)
      x2 = x1 + getRandomInt(2, 5);
      y2 = slope * x2 + b_h;
      x3 = x2 + getRandomInt(2, 5);
      y3 = slope * x3 + b_h;

      // Line k = line h translated down `trans` units
      trans = getRandomInt(5, 15);
      b_k = b_h - trans;

      correct = point(formatFrac(-b_k, slope), '0');
      distA = point(formatFrac(-b_h, slope), '0');          // x-intercept of h
      distB = point('0', `${b_k}`);                         // y-intercept of k
      distC = point(formatFrac(-(b_h + trans), slope), '0'); // translated up
    } while (b_k === 0 || b_h === 0 || b_h + trans === 0);

    const eqH = `y = ${slope}x ${addTerm(b_h)}`;
    const eqK = `y = ${slope}x ${addTerm(b_k)}`;

    // The three x-intercepts come from three different y-intercepts and the same
    // slope, and distB is off the x-axis, so the four choices always differ.
    const optionsData = [
      { text: `$${correct}$`, isCorrect: true, reason: '' },
      { text: `$${distA}$`, isCorrect: false, reason: `$${distA}$ is the $x$-intercept of line $h$, before it is translated down ${trans} units` },
      { text: `$${distB}$`, isCorrect: false, reason: `$${distB}$ is the $y$-intercept of line $k$, not its $x$-intercept` },
      { text: `$${distC}$`, isCorrect: false, reason: `$${distC}$ is the $x$-intercept of the line that results from translating line $h$ up ${trans} units instead of down ${trans} units` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const cell = 'style="border: 1px solid currentColor; padding: 6px 15px;"';
    const tableHTML = `
      <table style="border-collapse: collapse; margin: 0 auto; text-align: center; font-size: 0.9em;">
        <thead>
          <tr><th ${cell}>$x$</th><th ${cell}>$y$</th></tr>
        </thead>
        <tbody>
          <tr><td ${cell}>${x1}</td><td ${cell}>${y1}</td></tr>
          <tr><td ${cell}>${x2}</td><td ${cell}>${y2}</td></tr>
          <tr><td ${cell}>${x3}</td><td ${cell}>${y3}</td></tr>
        </tbody>
      </table>
    `;

    const xIntVal = formatFrac(-b_k, slope);
    const explanation = `Choice ${correctOption.letter} is correct. Using the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$ from the table, the slope of line $h$ is $\\frac{${y2} - ${y1}}{${x2} - ${x1}} = \\frac{${y2 - y1}}{${x2 - x1}} = ${slope}$. An equation of line $h$ is therefore $y = ${slope}x + b$, where $b$ is a constant. Substituting $${x1}$ for $x$ and $${y1}$ for $y$ gives $${y1} = ${slope}(${x1}) + b$, so $b = ${y1} - ${slope * x1} = ${b_h}$, and line $h$ is $${eqH}$. Translating line $h$ down ${trans} units subtracts ${trans} from each $y$-value, so line $k$ is $${eqK}$. The $x$-intercept is where $y = 0$. Substituting $0$ for $y$ gives $0 = ${slope}x ${addTerm(b_k)}$, so $${slope}x = ${-b_k}$ and $x = ${xIntVal}$. The $x$-intercept of line $k$ is $${correct}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `For line $h$, the table shows three values of $x$ and their corresponding values of $y$. Line $k$ is the result of translating line $h$ down ${trans} units in the $xy$-plane. What is the $x$-intercept of line $k$?`,
      figureCode: tableHTML,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
