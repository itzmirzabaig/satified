import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1451
 *
 * Protein (x) and fat (y) of eight sandwiches with a line of best fit; the predicted
 * increase in fat per gram of protein is the slope of the line.
 *
 * FIX (review of site question 987):
 * - The stem said "The scatterplot above".
 * - The explanation was a markdown numbered list with **bold**.
 * - Wrong choices were the answer plus 1, plus 0.5 and minus 0.5, with no reasons.
 * - Points could share an x value, and the figure had no gridlines.
 * Now the wrong choices are real slips (run over rise, the y-intercept, the increase for
 * 10 grams instead of 1), each with a reason; the explanation is plain sentences; the
 * eight sandwiches have different protein amounts; the figure has gridlines and uses
 * currentColor.
 */

export const generator_1451 = {
  metadata: {
    id: "1451",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // 1. Line of best fit: fat = slope × protein + intercept.
    const slopeTenths = getRandomInt(12, 18);      // slope 1.2 .. 1.8
    const slope = slopeTenths / 10;
    const intercept = getRandomInt(2, 5) * 2;      // 4 .. 10

    // Eight sandwiches with different protein amounts between 10 and 40 grams.
    const xs = shuffle(Array.from({ length: 31 }, (_, i) => i + 10)).slice(0, 8).sort((a, b) => a - b);
    const points = xs.map(x => ({ x, y: slope * x + intercept + getRandomInt(-5, 5) }));

    // 2. SVG with gridlines, true proportions, currentColor.
    const width = 460;
    const height = 320;
    const pad = { left: 52, right: 20, top: 16, bottom: 52 };
    const xMax = 50;
    const yMax = Math.ceil((slope * xMax + intercept + 5) / 20) * 20;

    const mapX = (x: number) => pad.left + (x / xMax) * (width - pad.left - pad.right);
    const mapY = (y: number) => height - pad.bottom - (y / yMax) * (height - pad.top - pad.bottom);
    const r = (v: number) => Math.round(v * 10) / 10;

    const grid: string[] = [];
    for (let x = 0; x <= xMax; x += 5) {
      grid.push(`<line x1="${r(mapX(x))}" y1="${r(mapY(0))}" x2="${r(mapX(x))}" y2="${r(mapY(yMax))}" stroke="currentColor" stroke-opacity="0.15" />`);
      if (x % 10 === 0) {
        grid.push(`<text x="${r(mapX(x))}" y="${r(mapY(0) + 18)}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`);
      }
    }
    for (let y = 0; y <= yMax; y += 10) {
      grid.push(`<line x1="${r(mapX(0))}" y1="${r(mapY(y))}" x2="${r(mapX(xMax))}" y2="${r(mapY(y))}" stroke="currentColor" stroke-opacity="0.15" />`);
      if (y % 20 === 0) {
        grid.push(`<text x="${r(mapX(0) - 8)}" y="${r(mapY(y) + 4)}" text-anchor="end" font-size="12" fill="currentColor">${y}</text>`);
      }
    }

    const pointsSvg = points.map(p =>
      `<circle cx="${r(mapX(p.x))}" cy="${r(mapY(p.y))}" r="3.5" fill="currentColor" />`
    ).join('');
    const lineSvg = `<line x1="${r(mapX(0))}" y1="${r(mapY(intercept))}" x2="${r(mapX(xMax))}" y2="${r(mapY(slope * xMax + intercept))}" stroke="currentColor" stroke-width="2" />`;

    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
<svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;" font-family="sans-serif">
${grid.join('\n')}
<line x1="${r(mapX(0))}" y1="${r(mapY(0))}" x2="${r(mapX(xMax))}" y2="${r(mapY(0))}" stroke="currentColor" stroke-width="1.5" />
<line x1="${r(mapX(0))}" y1="${r(mapY(0))}" x2="${r(mapX(0))}" y2="${r(mapY(yMax))}" stroke="currentColor" stroke-width="1.5" />
${lineSvg}
${pointsSvg}
<text x="${r((mapX(0) + mapX(xMax)) / 2)}" y="${height - 8}" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">Total protein (grams)</text>
<text x="16" y="${r((mapY(0) + mapY(yMax)) / 2)}" text-anchor="middle" transform="rotate(-90, 16, ${r((mapY(0) + mapY(yMax)) / 2)})" font-size="13" font-weight="bold" fill="currentColor">Total fat (grams)</text>
</svg>
</div>`;

    // 3. Options: the slope and three real slips.
    const correctVal = slope.toFixed(1);                 // e.g. "1.5"
    const inverseVal = (1 / slope).toFixed(1);           // run over rise, 0.6 .. 0.8
    const interceptVal = String(intercept);              // y-intercept, 4 .. 10
    const tenGramsVal = String(slopeTenths);             // increase for 10 grams, 12 .. 18
    const y40 = 4 * slopeTenths + intercept;             // 40 × slope + intercept, an exact integer

    const optionsData = [
      { text: correctVal, isCorrect: true, reason: '' },
      {
        text: inverseVal,
        isCorrect: false,
        reason: `${inverseVal} is about $1 \\div ${correctVal}$, the change in protein divided by the change in fat (run over rise), not the change in fat for each gram of protein`
      },
      {
        text: interceptVal,
        isCorrect: false,
        reason: `${interceptVal} is about where the line meets the vertical axis, the predicted total fat for a sandwich with $0$ grams of protein, not the increase in fat for each gram of protein`
      },
      {
        text: tenGramsVal,
        isCorrect: false,
        reason: `${tenGramsVal} is the predicted increase in total fat for an increase of $10$ grams of protein, $10 \\times ${correctVal}$, not for an increase of $1$ gram`
      }
    ];

    if (new Set(optionsData.map(o => Number(o.text))).size !== 4) {
      throw new Error('question_1451: duplicate option values');
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The predicted increase in total fat for every increase of $1$ gram in total protein is the slope of the line of best fit. The line passes through about $(0, ${intercept})$ and $(40, ${y40})$, so its slope is about $\\frac{${y40} - ${intercept}}{40} = \\frac{${y40 - intercept}}{40} = ${correctVal}$. So the predicted increase is about ${correctVal} grams of fat for each gram of protein. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The scatterplot shows the numbers of grams of both total protein and total fat for eight sandwiches on a restaurant menu. The line of best fit for the data is also shown. According to the line of best fit, which of the following is closest to the predicted increase in total fat, in grams, for every increase of $1$ gram in total protein?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
