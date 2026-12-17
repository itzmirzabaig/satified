import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1469
 * 
 * ANALYSIS:
 * - Context: Interpreting slope of line of best fit.
 * - Data: x = Years since 1940 (or similar), y = Minimum Wage.
 * - Slope: Rate of increase per year.
 * - Options: Predicted increase per year, per 10 years, predicted wage at start, etc.
 */
export const generator_1469 = {
  metadata: {
    id: "1469",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the stem called invented random points "the federal minimum
    // wage" (a real data series) and said "scatterplot above"; the figure had
    // no tick marks and the line of best fit was drawn from (0, 0) instead of
    // its own x-intercept, so its slope on screen was wrong; the explanation
    // was a markdown list ("1. **Identify Slope**", "1-unit") with no reasons
    // for the wrong choices. Now an unnamed state, ticks on both axes, the line
    // drawn to true proportions, and a reason with values for every choice.

    // 1. Math Setup
    const slopeBase = getRandomInt(80, 120);
    const slope = slopeBase / 1000; // e.g. 0.096
    const interceptBase = getRandomInt(400, 600);
    const intercept = -interceptBase / 1000; // e.g. -0.488
    const slopeStr = String(slope);
    const absInterceptStr = String(interceptBase / 1000);
    const at70 = (slopeBase * 70 - interceptBase) / 1000; // predicted wage in 2010, exact
    const tenYear = slopeBase / 100; // 10 times the slope, exact

    // 2. SVG Configuration
    const width = 400;
    const height = 300;
    const padding = { left: 60, right: 30, top: 20, bottom: 50 };

    const xMax = 70; // 0 to 70 years (1940 to 2010)
    const yMax = Math.ceil(slope * xMax + intercept + 0.7);

    const mapX = (x: number) => padding.left + (x / xMax) * (width - padding.left - padding.right);
    const mapY = (y: number) => height - padding.bottom - (y / yMax) * (height - padding.top - padding.bottom);

    const points: { x: number; y: number }[] = [];
    for (let x = 0; x <= 70; x += 5) {
      const y = Math.max(0.1, slope * x + intercept + (Math.random() - 0.5) * 0.8);
      points.push({ x, y });
    }

    const pointsSvg = points.map(p =>
      `<circle cx="${mapX(p.x)}" cy="${mapY(p.y)}" r="3" fill="#3b82f6" stroke="white" stroke-width="1" />`
    ).join('');

    // Line starts where it crosses y = 0, at x = -intercept / slope.
    const lineX1 = -intercept / slope;
    const lineX2 = xMax;
    const lineY2 = slope * lineX2 + intercept;
    const lineSvg = `<line x1="${mapX(lineX1)}" y1="${mapY(0)}" x2="${mapX(lineX2)}" y2="${mapY(lineY2)}" stroke="#3b82f6" stroke-width="2" />`;

    let ticks = '';
    for (let x = 0; x <= xMax; x += 10) {
      ticks += `<line x1="${mapX(x)}" y1="${height - padding.bottom}" x2="${mapX(x)}" y2="${height - padding.bottom + 5}" stroke="currentColor" />`;
      ticks += `<text x="${mapX(x)}" y="${height - padding.bottom + 20}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`;
    }
    for (let y = 0; y <= yMax; y += 1) {
      ticks += `<line x1="${padding.left - 5}" y1="${mapY(y)}" x2="${padding.left}" y2="${mapY(y)}" stroke="currentColor" />`;
      ticks += `<text x="${padding.left - 10}" y="${mapY(y) + 4}" text-anchor="end" font-size="12" fill="currentColor">${y}</text>`;
    }

    const svgCode = `
      <div style="width: 100%; max-width: 460px; margin: 0 auto; font-family: sans-serif;">
        <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto; overflow: visible;">
          <line x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          <line x1="${padding.left}" y1="${padding.top}" x2="${padding.left}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          ${ticks}
          ${lineSvg}
          ${pointsSvg}
          <text x="${(padding.left + width - padding.right) / 2}" y="${height - 10}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Years since 1940</text>
          <text x="15" y="${height / 2}" text-anchor="middle" transform="rotate(-90, 15, ${height / 2})" font-size="14" font-weight="bold" fill="currentColor">Minimum wage (dollars)</text>
        </svg>
      </div>
    `;

    // 3. Options
    const optionsData = [
      {
        text: "the predicted increase in the minimum wage, in dollars, for each increase of 1 year",
        isCorrect: true,
        reason: ''
      },
      {
        text: "the predicted minimum wage, in dollars, in 1940",
        isCorrect: false,
        reason: `the predicted minimum wage in 1940 is the value of $y$ when $x = 0$, which is the y-intercept $-${absInterceptStr}$, not the slope`
      },
      {
        text: "the predicted minimum wage, in dollars, in 2010",
        isCorrect: false,
        reason: `the predicted minimum wage in 2010 is the value of $y$ when $x = 70$, which is $${slopeStr}(70) - ${absInterceptStr} = ${at70}$, not the slope`
      },
      {
        text: "the predicted increase in the minimum wage, in dollars, for each increase of 10 years",
        isCorrect: false,
        reason: `$x$ is measured in years, so the slope ${slopeStr} is the increase for each 1 year; the predicted increase for each 10 years is $10(${slopeStr}) = ${tenYear}$ dollars`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The scatterplot shows the minimum hourly wage, in dollars, set by a certain state for selected years from 1940 to 2010. A line of best fit is shown. The equation of the line of best fit is $y = ${slopeStr}x - ${absInterceptStr}$, where $x$ is the number of years since 1940 and $y$ is the minimum wage, in dollars. Which of the following is the best interpretation of the slope of the line of best fit in this context?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The equation $y = ${slopeStr}x - ${absInterceptStr}$ has the form $y = mx + b$, where the slope is $m = ${slopeStr}$. The slope is the change in $y$ for each increase of 1 in $x$. Since $x$ is the number of years since 1940 and $y$ is the minimum wage in dollars, the slope ${slopeStr} is the predicted increase in the minimum wage, in dollars, for each increase of 1 year. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
