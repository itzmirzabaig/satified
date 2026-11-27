import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1194
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Equations In Two Variables
 * - Context: Work/Wages (Rate x Time = Earnings).
 * - Logic: The graph shows rateA*x + rateB*y = s. The intercepts are the hours
 *   needed when working only one job, so s = rateA * xInt = rateB * yInt.
 *
 * REVIEW FIX: before, the intercepts ran up to 200 hours and the axis ticks
 * were odd values (29, 58, 87, 116) with a 124 tick right next to the (0, 128)
 * point; the explanation used bold headings and numbered steps and gave no
 * reason for any wrong choice; the 4th choice could fall back to s + rate
 * (an offset, not a real slip); numbers of 1,000+ had no commas. Now the
 * intercepts stay between 8 and 80 hours, the ticks use round steps, the
 * three wrong choices are the two swapped rate/hours products and the product
 * of the intercepts (redrawn until all four differ), and the explanation uses
 * the standard choice format.
 */

export const generator_1194 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
    const tex = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // 1. Rates, total and intercepts (redraw until everything is valid)
    let rateA = 16, rateB = 15, s = 240, xInt = 15, yInt = 16;
    for (let t = 0; t < 500; t++) {
      const rA = getRandomInt(10, 25);
      const rB = getRandomInt(10, 25);
      if (rA === rB) continue;
      const l = (rA * rB) / gcd(rA, rB);
      const total = l * getRandomInt(1, 4);
      const xi = total / rA;
      const yi = total / rB;
      if (xi < 8 || yi < 8 || xi > 80 || yi > 80) continue;
      const vals = [total, rB * xi, rA * yi, xi * yi];
      if (new Set(vals).size !== 4) continue;
      rateA = rA; rateB = rB; s = total; xInt = xi; yInt = yi;
      break;
    }

    // 2. Options: each wrong choice is a real slip
    const optionsData = [
      { value: s, isCorrect: true, reason: '' },
      { value: rateB * xInt, isCorrect: false, reason: `$${tex(rateB * xInt)}$ is the $${xInt}$ hours at Job A multiplied by the Job B rate of \\$${rateB} per hour, which pairs the hours with the wrong job's rate` },
      { value: rateA * yInt, isCorrect: false, reason: `$${tex(rateA * yInt)}$ is the $${yInt}$ hours at Job B multiplied by the Job A rate of \\$${rateA} per hour, which pairs the hours with the wrong job's rate` },
      { value: xInt * yInt, isCorrect: false, reason: `$${tex(xInt * yInt)}$ is the product of the two intercepts, $${xInt}$ and $${yInt}$, which are both numbers of hours and do not give an amount of money` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: `$${tex(opt.value)}$`,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // 3. SVG graph with round tick steps
    const width = 400;
    const height = 350;
    const margin = { top: 20, right: 30, bottom: 60, left: 60 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const niceStep = (m: number) => [1, 2, 5, 10, 20, 25, 50].find(st => m / st <= 6) ?? 50;
    const xStep = niceStep(xInt * 1.25);
    const yStep = niceStep(yInt * 1.2);
    const xMax = Math.ceil((xInt * 1.25) / xStep) * xStep;
    const yMax = Math.ceil((yInt * 1.2) / yStep) * yStep;

    const scaleX = (x: number) => margin.left + (x / xMax) * plotWidth;
    const scaleY = (y: number) => margin.top + plotHeight - (y / yMax) * plotHeight;

    let svgContent = '';
    for (let i = 0; i <= yMax; i += yStep) {
      const yPos = scaleY(i);
      svgContent += `<line x1="${margin.left}" y1="${yPos}" x2="${width - margin.right}" y2="${yPos}" stroke="currentColor" stroke-opacity="0.15" stroke-width="1" />`;
      if (i > 0) svgContent += `<text x="${margin.left - 10}" y="${yPos + 4}" text-anchor="end" font-size="12" fill="currentColor">${i}</text>`;
    }
    for (let i = 0; i <= xMax; i += xStep) {
      const xPos = scaleX(i);
      svgContent += `<line x1="${xPos}" y1="${margin.top}" x2="${xPos}" y2="${margin.top + plotHeight}" stroke="currentColor" stroke-opacity="0.15" stroke-width="1" />`;
      if (i > 0) svgContent += `<text x="${xPos}" y="${margin.top + plotHeight + 20}" text-anchor="middle" font-size="12" fill="currentColor">${i}</text>`;
    }

    svgContent += `
        <line x1="${margin.left}" y1="${margin.top + plotHeight}" x2="${width - margin.right}" y2="${margin.top + plotHeight}" stroke="currentColor" stroke-width="2" />
        <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${margin.top + plotHeight}" stroke="currentColor" stroke-width="2" />
        <text x="${margin.left - 10}" y="${margin.top + plotHeight + 16}" text-anchor="end" font-size="12" fill="currentColor">0</text>
        <text x="${margin.left + plotWidth / 2}" y="${height - 15}" text-anchor="middle" font-weight="bold" font-size="14" fill="currentColor">Hours worked at Job A</text>
        <text transform="rotate(-90)" x="${-(margin.top + plotHeight / 2)}" y="20" text-anchor="middle" font-weight="bold" font-size="14" fill="currentColor">Hours worked at Job B</text>
        <line x1="${scaleX(0)}" y1="${scaleY(yInt)}" x2="${scaleX(xInt)}" y2="${scaleY(0)}" stroke="currentColor" stroke-width="3" />
        <circle cx="${scaleX(0)}" cy="${scaleY(yInt)}" r="5" fill="currentColor" />
        <text x="${scaleX(0) + 12}" y="${scaleY(yInt) - 8}" font-size="12" fill="currentColor" font-weight="bold">(0, ${yInt})</text>
        <circle cx="${scaleX(xInt)}" cy="${scaleY(0)}" r="5" fill="currentColor" />
        <text x="${scaleX(xInt) + 6}" y="${scaleY(0) - 12}" text-anchor="start" font-size="12" fill="currentColor" font-weight="bold">(${xInt}, 0)</text>
    `;

    const finalFigure = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;color:inherit;">${svgContent}</svg></div>`;

    // 4. Explanation
    const explanation = `Choice ${correctOption.letter} is correct. Let $x$ be the number of hours worked at Job A and $y$ the number of hours worked at Job B. The total earned is $${rateA}x + ${rateB}y = s$, and the graph shows this line. The point $(${xInt}, 0)$ on the graph means the student works ${xInt} hours at Job A and 0 hours at Job B. Substituting it gives $s = ${rateA}(${xInt}) + ${rateB}(0) = ${tex(s)}$. The point $(0, ${yInt})$ gives the same total: $${rateB}(${yInt}) = ${tex(s)}$. So the value of $s$ is $${tex(s)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `A student earns \\$${rateA} per hour at Job A and \\$${rateB} per hour at Job B. The graph represents all combinations of hours the student can work to earn a total of $s$ dollars. What is the value of $s$?`,
      figureCode: finalFigure,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
