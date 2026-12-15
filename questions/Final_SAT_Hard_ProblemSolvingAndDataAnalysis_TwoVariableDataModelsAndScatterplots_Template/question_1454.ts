import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1454
 * 
 * FIXES:
 * - Implemented proper SVG scatterplot with line of best fit.
 * - Added correct axis labels (Years since [StartYear] vs Wage).
 * - Fixed options return type to `string[]`.
 * - Logic: Interpret slope as rate of change per year.
 */

export const generator_1454 = {
  metadata: {
    id: "1454",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the stem called invented random points "the federal-mandated
    // minimum wage" (a real data series, plus a hyphenated compound), said
    // "scatterplot above", the line of best fit was drawn from (0, 0) instead of
    // from its own x-intercept (wrong slope on screen), the equation showed 0.1
    // while the choices showed 0.100, the intercept choices used 2 and 3
    // decimals, and the explanation was markdown with no reasons for the wrong
    // choices. Now the wage is for an unnamed state, the line is drawn to true
    // proportions, and every wrong choice has a reason with its value.

    // 1. Math Setup
    const slopeBase = getRandomInt(80, 120);
    const slope = slopeBase / 1000; // e.g., 0.096
    const interceptBase = getRandomInt(400, 600);
    const intercept = -interceptBase / 1000; // e.g., -0.488
    const slopeStr = String(slope);
    const absInterceptStr = String(interceptBase / 1000);

    // Time Setup
    const startYear = 1940;
    const yearSpan = 70; // up to 2010
    const endYear = startYear + yearSpan;

    // Generate Points (every 10 years)
    const points: { x: number; y: number }[] = [];
    for (let x = 0; x <= yearSpan; x += 10) {
      const modelY = slope * x + intercept;
      const noise = (Math.random() - 0.5) * 0.5;
      const y = Math.max(0.2, modelY + noise);
      points.push({ x, y });
    }

    // 2. SVG Configuration
    const width = 450;
    const height = 300;
    const padding = { left: 60, right: 30, top: 20, bottom: 50 };

    const xGraphMax = 80; // Years since 1940
    const yGraphMax = Math.ceil(slope * xGraphMax + intercept + 0.5);

    const mapX = (x: number) => padding.left + (x / xGraphMax) * (width - padding.left - padding.right);
    const mapY = (y: number) => height - padding.bottom - (y / yGraphMax) * (height - padding.top - padding.bottom);

    const pointsSvg = points.map(p =>
      `<circle cx="${mapX(p.x)}" cy="${mapY(p.y)}" r="4" fill="#3b82f6" stroke="white" stroke-width="1" />`
    ).join('');

    // Line of best fit, starting where it crosses y = 0 (its x-intercept).
    const lineX1 = -intercept / slope;
    const lineY1 = 0;
    const lineX2 = xGraphMax;
    const lineY2 = slope * lineX2 + intercept;

    const lineSvg = `<line x1="${mapX(lineX1)}" y1="${mapY(lineY1)}" x2="${mapX(lineX2)}" y2="${mapY(lineY2)}" stroke="#3b82f6" stroke-width="2" />`;

    const xTicks: string[] = [];
    for (let x = 0; x <= xGraphMax; x += 10) {
      xTicks.push(`
        <text x="${mapX(x)}" y="${height - padding.bottom + 20}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>
        <line x1="${mapX(x)}" y1="${height - padding.bottom}" x2="${mapX(x)}" y2="${height - padding.bottom + 5}" stroke="currentColor" />
      `);
    }

    const yTicks: string[] = [];
    for (let y = 0; y <= yGraphMax; y += 1) {
      yTicks.push(`
        <text x="${padding.left - 10}" y="${mapY(y) + 4}" text-anchor="end" font-size="12" fill="currentColor">${y}</text>
        <line x1="${padding.left}" y1="${mapY(y)}" x2="${padding.left - 5}" y2="${mapY(y)}" stroke="currentColor" />
      `);
    }

    const svgCode = `
      <div style="width: 100%; max-width: 460px; margin: 0 auto; font-family: sans-serif;">
        <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto; overflow: visible;">
          <line x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          <line x1="${padding.left}" y1="${padding.top}" x2="${padding.left}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          <g>${xTicks.join('')}</g>
          <g>${yTicks.join('')}</g>
          ${lineSvg}
          ${pointsSvg}
          <text x="${width / 2}" y="${height - 10}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Years since ${startYear}</text>
          <text x="15" y="${height / 2}" text-anchor="middle" transform="rotate(-90, 15, ${height / 2})" font-size="14" font-weight="bold" fill="currentColor">Minimum wage (dollars)</text>
        </svg>
      </div>
    `;

    // 3. Options (slope and |intercept| always differ: 0.08 to 0.12 vs 0.4 to 0.6)
    const tenYear = (slopeBase / 100).toString(); // 10 * slope, exact
    const optionsData = [
      {
        text: `Each year between ${startYear} and ${endYear}, the average increase in minimum wage was ${slopeStr} dollars.`,
        isCorrect: true,
        reason: ''
      },
      {
        text: `Each year between ${startYear} and ${endYear}, the average increase in minimum wage was ${absInterceptStr} dollars.`,
        isCorrect: false,
        reason: `${absInterceptStr} comes from the constant term $${intercept}$, which is the y-intercept of the line (the predicted wage when $x = 0$), not the rate of change`
      },
      {
        text: `Every 10 years between ${startYear} and ${endYear}, the average increase in minimum wage was ${slopeStr} dollars.`,
        isCorrect: false,
        reason: `${slopeStr} is the predicted increase for each 1 year, since $x$ is measured in years, so the predicted increase every 10 years would be $10(${slopeStr}) = ${tenYear}$ dollars`
      },
      {
        text: `Every 10 years between ${startYear} and ${endYear}, the average increase in minimum wage was ${absInterceptStr} dollars.`,
        isCorrect: false,
        reason: `${absInterceptStr} comes from the y-intercept $${intercept}$, not the slope, and the slope gives the increase for each 1 year, not each 10 years`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The scatterplot shows the minimum hourly wage, in dollars, set by a certain state for selected years between ${startYear} and ${endYear}. A line of best fit is shown, and its equation is $y = ${slopeStr}x - ${absInterceptStr}$, where $x$ is the number of years since ${startYear} and $y$ is the minimum wage, in dollars. What does the slope of the line of best fit predict about the minimum wage over this period?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. In the equation $y = ${slopeStr}x - ${absInterceptStr}$, the slope is the coefficient of $x$, which is ${slopeStr}. The slope is the change in $y$ for each increase of 1 in $x$. Since $x$ is the number of years since ${startYear} and $y$ is the minimum wage in dollars, the slope predicts that the minimum wage increased by an average of ${slopeStr} dollars each year between ${startYear} and ${endYear}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
