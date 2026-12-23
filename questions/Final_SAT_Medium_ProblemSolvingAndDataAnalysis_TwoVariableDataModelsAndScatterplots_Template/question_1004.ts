import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1004
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x-values: 0-8, y-values readable integers]
 * - Difficulty factors: [Reading a line graph, computing average rate of change]
 * - Question type: [Figure -> Fill-in-the-blank]
 * - Figure generation: [Line (polyline) graph of momentum vs. time]
 *
 * REVIEW FIX (Q1467): the graph had grid lines and labels only every 2 (or 4) units
 * while the points it asked about sat on odd values such as 3 and 9, so they could not
 * be read; the figure had no width limit and filled the whole card; the explanation
 * did not start "The correct answer is"; the interval was always x = 2 to x = 6; the
 * text used the hyphenated "newton-seconds". Now there is a grid line at every whole
 * unit (labels every 2), the standard 460px wrapper, the interval is drawn from five
 * choices, the answer opens the explanation, and the unit reads "newton seconds".
 */

export const generator_1004 = {
  metadata: {
    id: "1004",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: interval and rate, so the rise is a whole number.
    const [xa, xb] = getRandomElement([[0, 4], [2, 6], [4, 8], [0, 6], [2, 8]] as Array<[number, number]>);
    const width = xb - xa;
    const rate = getRandomElement([1, 1.5, 2, 2.5, 3]);
    const deltaY = rate * width; // whole number for width 4 or 6

    // STEP 2: momentum at x = 0, 2, 4, 6, 8 (increasing whole numbers).
    const xs = [0, 2, 4, 6, 8];
    const ys: number[] = new Array(5).fill(0);
    const ia = xs.indexOf(xa), ib = xs.indexOf(xb);
    ys[ia] = getRandomInt(2, 5) + (ia === 0 ? 0 : 2 * ia);
    ys[ib] = ys[ia] + deltaY;
    // Interior points strictly between the endpoints, increasing.
    const inner = ib - ia - 1;
    if (inner === 1) {
      ys[ia + 1] = ys[ia] + Math.round(deltaY * getRandomElement([0.35, 0.5, 0.65]));
    } else if (inner === 2) {
      const p = ys[ia] + Math.max(1, Math.round(deltaY * 0.3));
      const q = ys[ia] + Math.min(deltaY - 1, Math.max(p - ys[ia] + 1, Math.round(deltaY * 0.7)));
      ys[ia + 1] = p;
      ys[ia + 2] = q;
    }
    for (let i = ia - 1; i >= 0; i--) ys[i] = ys[i + 1] - getRandomInt(1, 2);
    for (let i = ib + 1; i < 5; i++) ys[i] = ys[i - 1] + getRandomInt(1, 3);

    const answer = Number.isInteger(rate) ? String(rate) : rate.toFixed(1);

    // STEP 3: SVG line graph with a grid line at every whole unit.
    const W = 460, H = 300;
    const margin = { top: 16, right: 20, bottom: 44, left: 48 };
    const gW = W - margin.left - margin.right;
    const gH = H - margin.top - margin.bottom;
    const xMax = 8;
    const yTop = Math.ceil((Math.max(...ys) + 1) / 2) * 2;
    const getX = (x: number) => margin.left + (x / xMax) * gW;
    const getY = (y: number) => margin.top + gH - (y / yTop) * gH;

    let grid = '';
    for (let v = 0; v <= yTop; v++) {
      const gy = getY(v).toFixed(1);
      grid += `<line x1="${getX(0)}" y1="${gy}" x2="${getX(xMax)}" y2="${gy}" stroke="currentColor" stroke-opacity="${v % 2 === 0 ? 0.22 : 0.1}" stroke-width="1"/>`;
      if (v % 2 === 0) grid += `<text x="${margin.left - 8}" y="${(getY(v) + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="currentColor">${v}</text>`;
    }
    for (let x = 1; x <= xMax; x++) {
      const gx = getX(x).toFixed(1);
      grid += `<line x1="${gx}" y1="${margin.top}" x2="${gx}" y2="${H - margin.bottom}" stroke="currentColor" stroke-opacity="${x % 2 === 0 ? 0.22 : 0.1}" stroke-width="1"/>`;
    }
    let xLabels = '';
    for (let x = 0; x <= xMax; x += 2) {
      xLabels += `<text x="${getX(x).toFixed(1)}" y="${H - margin.bottom + 16}" text-anchor="middle" font-size="11" fill="currentColor">${x}</text>`;
    }

    const polyPoints = xs.map((x, i) => `${getX(x).toFixed(1)},${getY(ys[i]).toFixed(1)}`).join(' ');
    const circles = xs
      .map((x, i) => `<circle cx="${getX(x).toFixed(1)}" cy="${getY(ys[i]).toFixed(1)}" r="4" fill="#3b82f6" stroke="white" stroke-width="1.5"/>`)
      .join('');

    const figureCode =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">` +
      grid +
      `<line x1="${getX(0)}" y1="${margin.top}" x2="${getX(0)}" y2="${H - margin.bottom}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${getX(0)}" y1="${H - margin.bottom}" x2="${getX(xMax)}" y2="${H - margin.bottom}" stroke="currentColor" stroke-width="1.5"/>` +
      `<polyline points="${polyPoints}" fill="none" stroke="#3b82f6" stroke-width="2.5"/>` +
      circles +
      xLabels +
      `<text x="${margin.left + gW / 2}" y="${H - 8}" text-anchor="middle" font-size="12" fill="currentColor">Time (seconds)</text>` +
      `<text transform="rotate(-90 14 ${margin.top + gH / 2})" x="14" y="${margin.top + gH / 2}" text-anchor="middle" font-size="12" fill="currentColor">Momentum (N·s)</text>` +
      `</svg></div>`;

    const ya = ys[ia], yb = ys[ib];
    return {
      questionText:
        `The graph shows the momentum $y$, in newton seconds, of an object $x$ seconds ` +
        `after it started moving, for values of $x$ from $0$ to $8$. What is the average ` +
        `rate of change, in newton seconds per second, of the object's momentum from ` +
        `$x = ${xa}$ to $x = ${xb}$? (Enter your answer as a fraction or a decimal.)`,
      figureCode,
      options: [],
      correctAnswer: answer,
      explanation:
        `The correct answer is ${answer}. The average rate of change over an interval is the change in $y$ divided by the change in $x$. ` +
        `From the graph, at $x = ${xa}$ the momentum is $y = ${ya}$, and at $x = ${xb}$ the momentum is $y = ${yb}$. ` +
        `So the average rate of change is $\\frac{${yb} - ${ya}}{${xa === 0 ? xb : `${xb} - ${xa}`}} = \\frac{${deltaY}}{${width}} = ${answer}$ newton seconds per second.`
    };
  }
};
