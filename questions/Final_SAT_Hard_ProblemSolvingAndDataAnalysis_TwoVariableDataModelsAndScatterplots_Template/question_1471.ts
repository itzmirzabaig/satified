import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1471
 * 
 * FIXES:
 * - Implemented proper SVG scatterplot with line of best fit.
 * - Context: Ice Cream Sales vs Temperature.
 * - Task: Identify equation of line of best fit (estimating slope and intercept).
 */

export const generator_1471 = {
  metadata: {
    id: "1471",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the choices were plain text ("d = 33t + 84", no $...$); the wrong
    // choices were random (a random slope from 5 to 15, intercept plus 200)
    // with no reasons; the line and the axis started at t = 5, so the
    // intercept the explanation asked students to read was not on the graph;
    // the stem said "scatterplot above"; the explanation was a markdown list.
    // Now the axes start at 0 and the line is drawn from t = 0, the wrong
    // choices are real slips (slope and intercept swapped, negative slope,
    // reciprocal of the slope), each with a reason, in a plain explanation.

    // 1. Math Setup
    const slope = getRandomInt(25, 40); // e.g., 33
    const intercept = getRandomInt(10, 30) * 10; // e.g., 180, readable at t = 0

    const tMin = 10, tMax = 26;
    const points: { x: number; y: number }[] = [];
    for (let t = tMin; t <= tMax; t += 2) {
      points.push({ x: t, y: slope * t + intercept + getRandomInt(-40, 40) });
    }

    // 2. SVG Configuration
    const width = 400;
    const height = 300;
    const padding = { left: 60, right: 30, top: 20, bottom: 50 };

    const xGraphMax = 30;
    const yGraphMax = Math.ceil((slope * xGraphMax + intercept + 50) / 200) * 200;

    const mapX = (x: number) => padding.left + (x / xGraphMax) * (width - padding.left - padding.right);
    const mapY = (y: number) => height - padding.bottom - (y / yGraphMax) * (height - padding.top - padding.bottom);

    const pointsSvg = points.map(p =>
      `<circle cx="${mapX(p.x)}" cy="${mapY(p.y)}" r="3" fill="#3b82f6" stroke="white" stroke-width="1" />`
    ).join('');

    const lineSvg = `<line x1="${mapX(0)}" y1="${mapY(intercept)}" x2="${mapX(xGraphMax)}" y2="${mapY(slope * xGraphMax + intercept)}" stroke="#3b82f6" stroke-width="2" />`;

    let ticks = '';
    for (let x = 0; x <= xGraphMax; x += 5) {
      ticks += `<text x="${mapX(x)}" y="${height - padding.bottom + 20}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`;
      ticks += `<line x1="${mapX(x)}" y1="${height - padding.bottom}" x2="${mapX(x)}" y2="${height - padding.bottom + 5}" stroke="currentColor" />`;
    }
    for (let y = 0; y <= yGraphMax; y += 200) {
      ticks += `<text x="${padding.left - 10}" y="${mapY(y) + 4}" text-anchor="end" font-size="12" fill="currentColor">${y.toLocaleString('en-US')}</text>`;
      ticks += `<line x1="${padding.left}" y1="${mapY(y)}" x2="${padding.left - 5}" y2="${mapY(y)}" stroke="currentColor" />`;
      ticks += `<line x1="${padding.left}" y1="${mapY(y)}" x2="${width - padding.right}" y2="${mapY(y)}" stroke="currentColor" stroke-opacity="0.15" />`;
    }

    const svgCode = `
      <div style="width: 100%; max-width: 460px; margin: 0 auto; font-family: sans-serif;">
        <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto; overflow: visible;">
          <line x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          <line x1="${padding.left}" y1="${padding.top}" x2="${padding.left}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          ${ticks}
          ${lineSvg}
          ${pointsSvg}
          <text x="${(padding.left + width - padding.right) / 2}" y="${height - 10}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">High temperature (°C)</text>
          <text x="15" y="${height / 2}" text-anchor="middle" transform="rotate(-90, 15, ${height / 2})" font-size="14" font-weight="bold" fill="currentColor">Sales (dollars)</text>
        </svg>
      </div>
    `;

    // 3. Options
    const t2 = 20;
    const d2 = slope * t2 + intercept;
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const optionsData = [
      { text: `$d = ${slope}t + ${intercept}$`, isCorrect: true, reason: '' },
      {
        text: `$d = ${intercept}t + ${slope}$`,
        isCorrect: false,
        reason: `it swaps the slope and the intercept: its slope ${intercept} would give $d = ${intercept}(${t2}) + ${slope} = ${fmt(intercept * t2 + slope)}$ at $t = ${t2}$, far above the line, and it would cross the vertical axis at ${slope}, not near ${intercept}`
      },
      {
        text: `$d = -${slope}t + ${intercept}$`,
        isCorrect: false,
        reason: `its slope $-${slope}$ is negative, so sales would decrease as the temperature increases, but the line rises from left to right`
      },
      {
        text: `$d = \\frac{1}{${slope}}t + ${intercept}$`,
        isCorrect: false,
        reason: `its slope $\\frac{1}{${slope}}$ is the change in temperature divided by the change in sales (run over rise), which would make the line almost flat instead of rising about ${slope} dollars for each degree`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The scatterplot shows a company's ice cream sales $d$, in dollars, and the high temperature $t$, in degrees Celsius, on several different days. A line of best fit for the data is also shown. Which of the following could be an equation of the line of best fit?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The line of best fit crosses the vertical axis at about $d = ${intercept}$, so the intercept is about ${intercept}. The line also passes through about $(${t2}, ${fmt(d2)})$, so its slope is about $\\frac{${fmt(d2)} - ${intercept}}{${t2}} = \\frac{${fmt(d2 - intercept)}}{${t2}} = ${slope}$. An equation with a slope of about ${slope} and an intercept of about ${intercept} is $d = ${slope}t + ${intercept}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
