import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1399
 *
 * FIXES:
 * - Replaced broken code with a proper SVG line graph.
 * - Logic: Plots snowfall data over years.
 * - Task: Calculate percent decrease between two specific years (2003 and 2007).
 */

export const generator_1399 = {
  metadata: {
    id: "1399",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Fixed: random snowfall amounts were attributed to Washington, DC (false real world data);
    // values were any whole number on a graph with gridlines only every 10 inches, so they could
    // not be read; the explanation was a markdown numbered list with bold headings and did not
    // start with the answer; the graph was drawn in a fixed blue; the years were always 2003 and
    // 2007. Now the city is unnamed, every value is a multiple of 5 on a grid with a line every
    // 5 inches, the two years vary, the figure uses currentColor, and the explanation is plain
    // sentences that start with the answer (no exact .5 percent, so rounding is never a tie).
    const years = Array.from({ length: 10 }, (_, i) => 2003 + i);
    let vals: number[] = [], i0 = 0, i1 = 0, a = 0, b = 0;
    for (let tries = 0; tries < 500; tries++) {
      vals = years.map(() => 5 * getRandomInt(1, 12));
      i0 = getRandomInt(0, 6);
      i1 = i0 + getRandomInt(2, Math.min(5, 9 - i0));
      a = 5 * getRandomInt(7, 12);
      b = 5 * getRandomInt(1, a / 5 - 3);
      vals[i0] = a;
      vals[i1] = b;
      const twice = (200 * (a - b)) / a;   // twice the percent: odd integer means an exact .5
      if (Number.isInteger(twice) && twice % 2 === 1) continue;
      break;
    }
    const pct = ((a - b) / a) * 100;
    const p = Math.round(pct);
    const exact = Number.isInteger(pct);

    const width = 500, height = 300;
    const pad = { left: 55, right: 20, top: 20, bottom: 55 };
    const yMax = 65;
    const mapX = (i: number) => pad.left + ((i + 0.5) / years.length) * (width - pad.left - pad.right);
    const mapY = (v: number) => height - pad.bottom - (v / yMax) * (height - pad.top - pad.bottom);

    let grid = '';
    for (let v = 0; v <= 60; v += 5) {
      const major = v % 10 === 0;
      grid += `<line x1="${pad.left}" y1="${mapY(v).toFixed(1)}" x2="${width - pad.right}" y2="${mapY(v).toFixed(1)}" stroke="currentColor" stroke-opacity="${major ? 0.35 : 0.15}" stroke-width="1"/>`;
      if (major) grid += `<text x="${pad.left - 8}" y="${(mapY(v) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="currentColor">${v}</text>`;
    }
    let xLabels = '';
    years.forEach((y, i) => {
      xLabels += `<line x1="${mapX(i).toFixed(1)}" y1="${height - pad.bottom}" x2="${mapX(i).toFixed(1)}" y2="${height - pad.bottom + 5}" stroke="currentColor"/>`;
      xLabels += `<text x="${mapX(i).toFixed(1)}" y="${height - pad.bottom + 19}" text-anchor="middle" font-size="11" fill="currentColor">${y}</text>`;
    });
    const pathD = 'M ' + vals.map((v, i) => `${mapX(i).toFixed(1)} ${mapY(v).toFixed(1)}`).join(' L ');
    const dots = vals.map((v, i) => `<circle cx="${mapX(i).toFixed(1)}" cy="${mapY(v).toFixed(1)}" r="4" fill="currentColor"/>`).join('');

    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${grid}<line x1="${pad.left}" y1="${height - pad.bottom}" x2="${width - pad.right}" y2="${height - pad.bottom}" stroke="currentColor" stroke-width="2"/><line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${height - pad.bottom}" stroke="currentColor" stroke-width="2"/>${xLabels}<path d="${pathD}" fill="none" stroke="currentColor" stroke-width="2"/>${dots}<text x="${(pad.left + width - pad.right) / 2}" y="${height - 12}" text-anchor="middle" font-size="14" fill="currentColor">Year</text><text x="16" y="${(pad.top + height - pad.bottom) / 2}" text-anchor="middle" transform="rotate(-90, 16, ${(pad.top + height - pad.bottom) / 2})" font-size="14" fill="currentColor">Snowfall (inches)</text></svg></div>`;

    const y0 = years[i0], y1 = years[i1];
    const result = exact
      ? `$\\frac{${a} - ${b}}{${a}} \\times 100 = \\frac{${a - b}}{${a}} \\times 100 = ${p}$`
      : `$\\frac{${a} - ${b}}{${a}} \\times 100 = \\frac{${a - b}}{${a}} \\times 100 \\approx ${pct.toFixed(2)}$, which rounds to ${p}`;

    return {
      questionText: `The line graph shows the total amount of snow, in inches, recorded each year in a certain city from 2003 to 2012. If $p$ is the percent decrease in the annual snowfall from ${y0} to ${y1}, what is the value of $p$, to the nearest whole number?`,
      figureCode: svgCode,
      options: [],
      correctAnswer: p.toString(),
      explanation: `The correct answer is ${p}. The graph shows that the snowfall was ${a} inches in ${y0} and ${b} inches in ${y1}. The percent decrease is the decrease divided by the original amount, multiplied by 100: ${result}. Therefore $p = ${p}$.`
    };
  }
};
