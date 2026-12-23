import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1001
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x-values: ~1400-6100, y-values: ~76-96, slope: ~0.0017, intercept: ~78]
 * - Difficulty factors: [Reading scatterplot with scaled axes, finding highest point, calculating residual]
 * - Question type: [Figure -> Multiple Choice Text]
 * - Figure generation: [Scatterplot with positive trend + line of best fit]
 *
 * REVIEW FIX (Q1464): the wrong choices were the answer plus or minus 1 to 4 (random
 * offsets, impossible to tell apart by reading a graph with grid lines every 5) and
 * shared one generic reason; the highest point was drawn larger than the rest (gave it
 * away); the explanation quoted an x-coordinate like 3771 that nobody can read off the
 * graph, with no comma. Now the wrong choices are real slips (the predicted percent,
 * the actual percent, the greatest minus least percent), redrawn until every pair of
 * choices is at least 3 apart, each with its own reason; all points are the same size;
 * the highest point sits on a multiple of 100 and the explanation says "about".
 */

export const generator_1001 = {
  metadata: {
    id: "1001",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: Line of best fit parameters (positive trend, gentle slope).
      const slopeNum = getRandomInt(15, 20);       // slope = slopeNum / 10000
      const slope = slopeNum / 10000;
      const intercept = getRandomInt(76, 80);

      // STEP 2: The highest (greatest percent) charity, answer first.
      const highestX = getRandomInt(34, 39) * 100;
      const predictedAtHighest = Math.round(slope * highestX + intercept);
      const residual = getRandomInt(4, 8);                                  // correct answer
      const highestY = predictedAtHighest + residual;

      // STEP 3: The remaining charities, near the line and at least 2 below the highest.
      const otherXs = [1400, 1700, 2000, 2600, 3000, 4200, 4600, 5200, 6100];
      const otherPoints = otherXs.map((x) => {
        const base = slope * x + intercept;
        let y = Math.round(base + getRandomInt(-2, 2));
        if (y > highestY - 2) y = highestY - 2;
        return { x, y };
      });
      const points = [...otherPoints, { x: highestX, y: highestY }].sort((a, b) => a.x - b.x);
      const minY = Math.min(...points.map(p => p.y));
      const rangeY = highestY - minY;

      // STEP 4: Wrong choices are real slips.
      const optionsData = [
        { value: residual, isCorrect: true, reason: '' },
        { value: predictedAtHighest, isCorrect: false, reason: `${predictedAtHighest}% is the percent the line of best fit predicts for that charity, not the difference between the actual and predicted percents` },
        { value: highestY, isCorrect: false, reason: `${highestY}% is the actual percent for that charity, not its difference from the predicted percent` },
        { value: rangeY, isCorrect: false, reason: `${rangeY}% is the difference between the greatest percent, ${highestY}%, and the least percent, ${minY}%, in the data rather than the vertical distance from the highest point to the line of best fit` }
      ];
      const vals = optionsData.map(o => o.value);
      let spaced = true;
      for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) if (Math.abs(vals[i] - vals[j]) < 3) spaced = false;
      if (!spaced) continue;

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        text: `${opt.value}%`,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

      // STEP 5: Figure, a plain SVG scatterplot with the line of best fit.
      const width = 450;
      const height = 260;
      const margin = { top: 20, right: 24, bottom: 44, left: 52 };
      const graphW = width - margin.left - margin.right;
      const graphH = height - margin.top - margin.bottom;

      const xMin = 1000, xMax = 6500;
      const yMin = 70, yMax = 100;
      const mapX = (x: number) => margin.left + ((x - xMin) / (xMax - xMin)) * graphW;
      const mapY = (y: number) => margin.top + graphH - ((y - yMin) / (yMax - yMin)) * graphH;

      let gridY = '';
      for (let v = yMin; v <= yMax; v += 5) {
        const y = mapY(v);
        gridY += `<line x1="${mapX(xMin)}" y1="${y.toFixed(1)}" x2="${mapX(xMax)}" y2="${y.toFixed(1)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
        gridY += `<text x="${(margin.left - 8)}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="10" fill="currentColor">${v}</text>`;
      }

      let gridX = '';
      for (let v = 2000; v <= 6000; v += 1000) {
        const x = mapX(v);
        gridX += `<line x1="${x.toFixed(1)}" y1="${mapY(yMax).toFixed(1)}" x2="${x.toFixed(1)}" y2="${mapY(yMin).toFixed(1)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
        gridX += `<text x="${x.toFixed(1)}" y="${(height - margin.bottom + 16)}" text-anchor="middle" font-size="10" fill="currentColor">${v.toLocaleString('en-US')}</text>`;
      }

      const lineY1 = slope * xMin + intercept;
      const lineY2 = slope * xMax + intercept;

      // All points the same size (the highest one used to be drawn larger).
      const circles = points.map((p) =>
        `<circle cx="${mapX(p.x).toFixed(1)}" cy="${mapY(p.y).toFixed(1)}" r="4" fill="#3b82f6" stroke="white" stroke-width="1.5"/>`
      ).join('');

      const figureCode = `<div style="width:100%;max-width:450px;margin:0 auto;">
      <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">
        <rect width="${width}" height="${height}" fill="transparent"/>
        ${gridY}
        ${gridX}
        <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${height - margin.bottom}" stroke="currentColor" stroke-width="1.5"/>
        <line x1="${margin.left}" y1="${height - margin.bottom}" x2="${width - margin.right}" y2="${height - margin.bottom}" stroke="currentColor" stroke-width="1.5"/>
        <line x1="${mapX(xMin).toFixed(1)}" y1="${mapY(lineY1).toFixed(1)}" x2="${mapX(xMax).toFixed(1)}" y2="${mapY(lineY2).toFixed(1)}" stroke="#ef4444" stroke-width="2"/>
        ${circles}
        <text x="${(margin.left + (width - margin.right)) / 2}" y="${height - 6}" text-anchor="middle" font-size="11" fill="currentColor">Total expenses (dollars)</text>
        <text transform="rotate(-90, 14, ${height / 2})" x="14" y="${height / 2}" text-anchor="middle" font-size="11" fill="currentColor">Percent on programs</text>
      </svg>
    </div>`;

      return {
        questionText: "The scatterplot shows data for ten charities along with the line of best fit. For the charity with the greatest percent of total expenses spent on programs, which of the following is closest to the difference of the actual percent and the percent predicted by the line of best fit?",
        figureCode: figureCode,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The charity with the greatest percent spent on programs is the highest point in the scatterplot, at about $(${fmt(highestX)}, ${highestY})$. At $${fmt(highestX)}$ dollars, the line of best fit is at about $${predictedAtHighest}$, so the difference between the actual percent and the predicted percent is about $${highestY} - ${predictedAtHighest} = ${residual}$, or $${residual}\\%$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_1001: no valid draw');
  }
};
