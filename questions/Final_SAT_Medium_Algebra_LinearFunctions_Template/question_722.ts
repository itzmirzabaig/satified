import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 722
 * 
 * FIXES:
 * - Replaced broken SVG code with a proper line graph through origin.
 * - Logic: Given line passing through (0,0) and (x,y), find d = km.
 */
export const generator_722 = {
  metadata: {
    id: "722",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: the stem said "graph above", the explanation was a markdown list (**bold**, numbered
  // lines) instead of the "Choice X is correct" sentences, no wrong choice had a reason, choices
  // were plain text with no $...$, the axis labels gave no units, the labeled point was always at
  // m = 4 and its label sat on the line. Now the stem says "The graph shows", the axes read
  // Time (minutes) and Distance (feet), the point's m value varies, each wrong choice is a real
  // slip (inverted slope, the point's d value used as the rate, rate added instead of multiplied)
  // with a reason naming its value, and the explanation is written in sentences.
  generate: (): QuestionData => {
    // 1. Math Setup
    // d = slope * m
    const slope = getRandomInt(2, 9); // Positive integer slope (feet per minute)
    
    // Choose a point to highlight for clarity; m varies between draws
    const xVal = getRandomInt(2, 5);
    const yVal = slope * xVal;
    
    // 2. SVG Configuration
    const width = 400;
    const height = 300;
    const padding = { left: 60, right: 30, top: 20, bottom: 50 };
    
    const xMax = 6;
    const yMax = slope * xMax;
    
    const mapX = (x: number) => padding.left + (x / xMax) * (width - padding.left - padding.right);
    const mapY = (y: number) => height - padding.bottom - (y / yMax) * (height - padding.top - padding.bottom);
    
    // Line passing through (0,0)
    const lineSvg = `
      <line x1="${mapX(0)}" y1="${mapY(0)}" 
            x2="${mapX(xMax)}" y2="${mapY(yMax)}" 
            stroke="#3b82f6" stroke-width="3" />
    `;
    
    // Highlight Point (label below and to the right, clear of the rising line)
    const pointSvg = `
      <circle cx="${mapX(xVal)}" cy="${mapY(yVal)}" r="5" fill="#ef4444" stroke="white" stroke-width="1.5" />
      <text x="${mapX(xVal) + 10}" y="${mapY(yVal) + 18}" font-size="14" fill="currentColor">(${xVal}, ${yVal})</text>
    `;
    
    // Axes and Ticks
    const xTicks = [];
    for (let x = 0; x <= xMax; x += 1) {
      xTicks.push(`
        <text x="${mapX(x)}" y="${height - padding.bottom + 20}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>
        <line x1="${mapX(x)}" y1="${height - padding.bottom}" x2="${mapX(x)}" y2="${height - padding.bottom + 5}" stroke="currentColor" />
        <line x1="${mapX(x)}" y1="${height - padding.bottom}" x2="${mapX(x)}" y2="${padding.top}" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.2" />
      `);
    }
    
    const yTicks = [];
    const yStep = slope * 2; // Clean steps
    for (let y = 0; y <= yMax; y += yStep) {
      yTicks.push(`
        <text x="${padding.left - 10}" y="${mapY(y) + 4}" text-anchor="end" font-size="12" fill="currentColor">${y}</text>
        <line x1="${padding.left}" y1="${mapY(y)}" x2="${padding.left - 5}" y2="${mapY(y)}" stroke="currentColor" />
        <line x1="${padding.left}" y1="${mapY(y)}" x2="${width - padding.right}" y2="${mapY(y)}" stroke="currentColor" stroke-width="0.5" stroke-opacity="0.2" />
      `);
    }

    const svgCode = `
      <div style="width: 100%; max-width: 460px; margin: 0 auto; font-family: sans-serif;">
        <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto; overflow: visible;">
          <!-- Axes -->
          <line x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          <line x1="${padding.left}" y1="${padding.top}" x2="${padding.left}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          
          <!-- Ticks -->
          <g>${xTicks.join('')}</g>
          <g>${yTicks.join('')}</g>
          
          <!-- Graph -->
          ${lineSvg}
          ${pointSvg}
          
          <!-- Labels -->
          <text x="${width / 2}" y="${height - 10}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Time (minutes)</text>
          <text x="15" y="${height / 2}" text-anchor="middle" transform="rotate(-90, 15, ${height / 2})" font-size="14" font-weight="bold" fill="currentColor">Distance (feet)</text>
        </svg>
      </div>
    `;
    
    // 3. Options: every wrong choice is a real slip. Values are distinct by construction:
    // slope >= 2 so 1/slope != slope, and xVal >= 2 so yVal != slope.
    const optionsData = [
      { text: `$d = ${slope}m$`, isCorrect: true, reason: '' },
      { text: `$d = \\frac{1}{${slope}}m$`, isCorrect: false,
        reason: `its rate, $\\frac{1}{${slope}}$, is the change in $m$ divided by the change in $d$, which inverts the slope` },
      { text: `$d = ${yVal}m$`, isCorrect: false,
        reason: `it uses $${yVal}$, the distance at the point $(${xVal}, ${yVal})$, as the rate, but that is the distance after $${xVal}$ minutes, not the distance per minute` },
      { text: `$d = m + ${slope}$`, isCorrect: false,
        reason: `it adds the rate of $${slope}$ feet per minute to $m$ instead of multiplying $m$ by it, so it gives $d = ${slope}$ when $m = 0$, but the line passes through $(0, 0)$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The graph shows the distance $d$, in feet, traveled by a product on a conveyor belt $m$ minutes after the product is placed on the belt. Which of the following equations correctly relates $d$ and $m$?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The graph is a line that passes through the origin, $(0, 0)$, and the point $(${xVal}, ${yVal})$. From $(0, 0)$ to $(${xVal}, ${yVal})$, $d$ increases by $${yVal}$ while $m$ increases by $${xVal}$, so the slope is $\\frac{${yVal}}{${xVal}} = ${slope}$ and the product travels $${slope}$ feet each minute. Because the line passes through the origin, $d = 0$ when $m = 0$, so there is no constant term. Therefore, the equation is $d = ${slope}m$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
