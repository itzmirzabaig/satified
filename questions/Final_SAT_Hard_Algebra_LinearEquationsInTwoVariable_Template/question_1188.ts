import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1188
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Equations In Two Variables
 * - Logic: A line is graphed with y-intercept (0, Y) and x-intercept (X, 0), so
 *   its equation is y = -(Y/X)x + Y. The point (d, t) is on the line, so
 *   d = (Y - t) * X / Y.
 * - Review fixes:
 *   1. The x-intercept could be a fraction such as 56/3, which nobody can read
 *      from a graph. Both intercepts are now whole numbers on a unit grid.
 *   2. One wrong choice was "half the y-intercept", a guess rather than a slip.
 *   3. The slope was shown unreduced (-3/9), the wrong choices had no reasons,
 *      and the explanation was a bold outline with bullets.
 */

export const generator_1188 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

    // n/d in lowest terms (all values here are positive).
    const frac = (n: number, d: number): string => {
      const g = gcd(n, d);
      return d / g === 1 ? `${n / g}` : `\\frac{${n / g}}{${d / g}}`;
    };

    // --- Draw until the four choices differ by value ---
    let X = 0, Y = 0, t = 0;
    let correct = '', inverted = '', signSlip = '', fromX = '';
    do {
      X = getRandomInt(3, 9);
      Y = getRandomInt(4, 9);
      t = getRandomInt(2, Y - 2);
      correct = frac((Y - t) * X, Y);
      inverted = frac((Y - t) * Y, X);
      signSlip = frac((Y + t) * X, Y);
      fromX = frac(t * X, Y);
    } while (X === Y || new Set([correct, inverted, signSlip, fromX]).size !== 4);

    const slope = frac(Y, X);      // the slope of the line is -slope
    const recip = frac(X, Y);
    const rawSlope = `\\frac{${Y}}{${X}}`;
    const slopeStep = rawSlope === slope ? `$-${slope}$` : `$-${rawSlope} = -${slope}$`;

    const optionsData = [
      { text: `$${correct}$`, isCorrect: true, reason: '' },
      { text: `$${inverted}$`, isCorrect: false, reason: `$${inverted}$ comes from using $-${recip}$ as the slope, which divides the change in $x$ by the change in $y$` },
      { text: `$${signSlip}$`, isCorrect: false, reason: `$${signSlip}$ comes from adding $${t}$ to $${Y}$ instead of subtracting $${t}$ from $${Y}$ when solving for $d$` },
      { text: `$${fromX}$`, isCorrect: false, reason: `$${fromX}$ is the horizontal distance between the point and the $x$-intercept, not the $x$-coordinate of the point` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // --- Figure: one grid square is one unit on both axes ---
    const u = 34;
    const pad = 22;
    const gx = (x: number) => pad + (x + 1) * u;
    const gy = (y: number) => pad + (Y + 1 - y) * u;
    const W = 2 * pad + (X + 2) * u;
    const H = 2 * pad + (Y + 2) * u;

    let svg = '';
    for (let i = -1; i <= X + 1; i++) {
      svg += `<line x1="${gx(i)}" y1="${gy(-1)}" x2="${gx(i)}" y2="${gy(Y + 1)}" stroke="currentColor" stroke-opacity="0.2" stroke-width="1" />`;
      // Tick labels sit down and left of their gridlines so the line never crosses them, and stop at the intercepts.
      if (i > 0 && i <= X) svg += `<text x="${gx(i) - 4}" y="${gy(0) + 15}" text-anchor="end" font-size="13" fill="currentColor">${i}</text>`;
    }
    for (let i = -1; i <= Y + 1; i++) {
      svg += `<line x1="${gx(-1)}" y1="${gy(i)}" x2="${gx(X + 1)}" y2="${gy(i)}" stroke="currentColor" stroke-opacity="0.2" stroke-width="1" />`;
      if (i > 0 && i <= Y) svg += `<text x="${gx(0) - 5}" y="${gy(i) + 14}" text-anchor="end" font-size="13" fill="currentColor">${i}</text>`;
    }
    svg += `<text x="${gx(0) - 5}" y="${gy(0) + 15}" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">O</text>`;
    svg += `<line x1="${gx(-1)}" y1="${gy(0)}" x2="${gx(X + 1)}" y2="${gy(0)}" stroke="currentColor" stroke-width="2" />`;
    svg += `<line x1="${gx(0)}" y1="${gy(-1)}" x2="${gx(0)}" y2="${gy(Y + 1)}" stroke="currentColor" stroke-width="2" />`;
    svg += `<text x="${gx(X + 1) + 7}" y="${gy(0) + 5}" font-size="15" font-style="italic" fill="currentColor">x</text>`;
    svg += `<text x="${gx(0)}" y="${gy(Y + 1) - 7}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">y</text>`;
    // Extend the line past both intercepts while staying inside the grid.
    const e = 0.95 / Math.max(X, Y);
    svg += `<line x1="${gx(-e * X)}" y1="${gy(Y + e * Y)}" x2="${gx(X + e * X)}" y2="${gy(-e * Y)}" stroke="currentColor" stroke-width="3" />`;

    const figure = `
    <div style="width:100%;max-width:${Math.min(W, 400)}px;margin:0 auto;">
      <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;color:inherit;">${svg}</svg>
    </div>
    `;

    const explanation = `Choice ${correctOption.letter} is correct. The line crosses the $y$-axis at $(0, ${Y})$ and the $x$-axis at $(${X}, 0)$. Between these points, $x$ increases by ${X} and $y$ decreases by ${Y}, so the slope of the line is ${slopeStep}. An equation of the line is $y = -${slope}x + ${Y}$. Since the point $(d, ${t})$ lies on the line, substituting $d$ for $x$ and $${t}$ for $y$ gives $${t} = -${slope}d + ${Y}$. Adding $${slope}d$ to both sides and subtracting $${t}$ from both sides gives $${slope}d = ${Y - t}$. Dividing both sides by $${slope}$ gives $d = ${correct}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The graph of a line is shown in the $xy$-plane. The point with coordinates $(d, ${t})$ lies on the line. What is the value of $d$?`,
      figureCode: figure,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
