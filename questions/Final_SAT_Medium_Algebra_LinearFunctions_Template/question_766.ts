import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 766
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [graph: y = 20x + 50, slope interpretation]
 * - Difficulty factors: [Interpreting slope in cost context]
 * - Distractor patterns: [B = y-intercept, C = wrong values, D = total cost]
 * - Constraints: [Must have figure]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [SVG line graph of y = hourlyRate * x + fee]
 */

export const generator_766 = {
  metadata: {
    id: "766",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values.
    // FIX: before, the rate was 15-40 dollars per hour (too low for an
    // electrician) and the fee 40-80, so neither could be read from a graph
    // with labels every 50. Now the rate is 50, 75 or 100 dollars per hour and
    // the fee 50, 100 or 150 dollars, so (0, fee) and (4, total) sit on gridlines.
    const hourlyRate = getRandomElement([50, 75, 100]);
    const fee = getRandomElement([50, 100, 150]);
    const maxX = 4; // graph domain 0..maxX hours
    const top = hourlyRate * maxX + fee; // charge at x = maxX
    const oneHour = hourlyRate + fee;    // charge at x = 1

    // FIX: before, it was always an electrician and always asked for the slope,
    // and the stem said "one-time fee", a hyphenated compound; now it says "fixed fee",
    // the worker changes, and it asks for the slope or the y-intercept.
    const pro = getRandomElement([
      { name: 'electrician', a: 'an' },
      { name: 'plumber', a: 'a' }
    ]);
    const ask = getRandomElement(['slope', 'intercept']);

    // STEP 2: Build the SVG line graph for y = hourlyRate * x + fee.
    const width = 460;
    const height = 320;
    const margin = { top: 20, right: 30, bottom: 45, left: 60 };
    const graphWidth = width - margin.left - margin.right;
    const graphHeight = height - margin.top - margin.bottom;

    // Y-axis top: the next multiple of 50 above the line's highest point.
    const yMax = top + 50;

    const getX = (x: number) => margin.left + (x / maxX) * graphWidth;
    const getY = (y: number) => margin.top + graphHeight - (y / yMax) * graphHeight;

    // Horizontal grid lines + y labels every 50 dollars.
    let gridLines = '';
    for (let v = 0; v <= yMax; v += 50) {
      const gy = getY(v);
      gridLines += `<line x1="${margin.left}" y1="${gy}" x2="${width - margin.right}" y2="${gy}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      gridLines += `<text x="${margin.left - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="currentColor">${v}</text>`;
    }

    // Vertical grid lines + x labels at each whole hour.
    let xLabels = '';
    for (let h = 0; h <= maxX; h++) {
      const gx = getX(h);
      xLabels += `<line x1="${gx}" y1="${margin.top}" x2="${gx}" y2="${height - margin.bottom}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      xLabels += `<text x="${gx}" y="${height - margin.bottom + 18}" text-anchor="middle" font-size="11" fill="currentColor">${h}</text>`;
    }

    // The line from (0, fee) to (maxX, top).
    const x0 = getX(0), y0 = getY(fee);
    const x1 = getX(maxX), y1 = getY(top);

    const svgContent = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;">
      <rect width="${width}" height="${height}" fill="transparent"/>
      ${gridLines}
      ${xLabels}
      <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${height - margin.bottom}" stroke="currentColor" stroke-width="2"/>
      <line x1="${margin.left}" y1="${height - margin.bottom}" x2="${width - margin.right}" y2="${height - margin.bottom}" stroke="currentColor" stroke-width="2"/>
      <polyline points="${x0},${y0} ${x1},${y1}" fill="none" stroke="#3b82f6" stroke-width="3"/>
      <circle cx="${x0}" cy="${y0}" r="4" fill="#3b82f6" stroke="white" stroke-width="1.5"/>
      <circle cx="${x1}" cy="${y1}" r="4" fill="#3b82f6" stroke="white" stroke-width="1.5"/>
      <text x="${margin.left + graphWidth / 2}" y="${height - 6}" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Hours of work</text>
      <text transform="rotate(-90, 14, ${margin.top + graphHeight / 2})" x="14" y="${margin.top + graphHeight / 2}" text-anchor="middle" font-size="12" font-weight="bold" fill="currentColor">Total charge (dollars)</text>
    </svg></div>`;

    // STEP 3: Create options.
    // FIX: before, the reasons named no values, and "the total amount" choice
    // was vague; now each wrong choice is a real slip whose reason names its value.
    const rateText = `The ${pro.name}'s hourly rate`;
    const feeText = `The ${pro.name}'s fixed fee`;
    const oneHourText = `The total amount that the ${pro.name} charges for $1$ hour of work`;
    const maxText = `The maximum amount that the ${pro.name} charges`;

    const optionsData = ask === 'slope'
      ? [
          { text: rateText, isCorrect: true, reason: '' },
          { text: feeText, isCorrect: false, reason: `the fixed fee, $${fee}$ dollars, is the $y$-intercept of the graph, the charge for $0$ hours of work, not the slope` },
          { text: oneHourText, isCorrect: false, reason: `the total charge for $1$ hour of work is $${oneHour}$ dollars, the charge where $x = 1$, which includes the fixed fee and is not the increase per hour` },
          { text: maxText, isCorrect: false, reason: `the graph keeps rising by $${hourlyRate}$ dollars for each additional hour, so it shows no maximum charge; $${top}$ dollars is only the charge at the last point shown, $${maxX}$ hours` }
        ]
      : [
          { text: feeText, isCorrect: true, reason: '' },
          { text: rateText, isCorrect: false, reason: `the hourly rate, $${hourlyRate}$ dollars per hour, is the slope of the graph, the increase in the charge for each additional hour, not the $y$-intercept` },
          { text: oneHourText, isCorrect: false, reason: `$${oneHour}$ dollars is the total charge for $1$ hour of work, the charge where $x = 1$, but the $y$-intercept is the charge where $x = 0$` },
          { text: maxText, isCorrect: false, reason: `the $y$-intercept, $${fee}$ dollars, is the smallest charge on the graph, not the largest; the charge rises to $${top}$ dollars at $${maxX}$ hours` }
        ];

    // STEP 4: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const feature = ask === 'slope' ? 'slope' : '$y$-intercept';
    const solution = ask === 'slope'
      ? `The graph passes through the points $(0, ${fee})$ and $(${maxX}, ${top})$. Over these $${maxX}$ hours the charge rises from $${fee}$ to $${top}$ dollars, so the slope is $\\frac{${top} - ${fee}}{${maxX}} = ${hourlyRate}$. The slope is the increase in the total charge, in dollars, for each additional hour of work. The fixed fee is charged only once, so the amount added for each hour is the hourly rate. So the slope, $${hourlyRate}$, is the ${pro.name}'s hourly rate of \\$${hourlyRate} per hour.`
      : `The $y$-intercept is the point where $x = 0$, which is $(0, ${fee})$. It gives the total charge, $${fee}$ dollars, for $0$ hours of work. The only part of the charge that does not depend on the number of hours is the fixed fee, so the $y$-intercept, $${fee}$, is the ${pro.name}'s fixed fee of \\$${fee}.`;

    // STEP 5: Return question data. Currency escaped as \$ throughout.
    // FIX: the explanation gave no steps from the graph and its reasons named
    // no values; now it reads the points off the graph and each reason names a value.
    return {
      questionText: `The graph represents the total charge, in dollars, by ${pro.a} ${pro.name} for $x$ hours of work. The ${pro.name} charges a fixed fee plus an hourly rate. What is the best interpretation of the ${feature} of the graph?`,
      figureCode: svgContent,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
