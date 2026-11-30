import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1193
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Equations In Two Variables
 * - Context: Budget constraint / Pricing.
 * - Logic: Total = Price_1 * Qty_1 + Price_2 * Qty_2.
 * - Graph: Line connecting (0, Max_Wallflowers) and (Max_Cornflowers, 0).
 * - Goal: Find the price of one kind of flower from the total and an intercept.
 * - Review fixes:
 *   1. The label of the x-intercept was drawn on top of the line.
 *   2. The explanation did not open with the answer and used bullets and a
 *      display formula made of words.
 *   3. The question always asked for the price of a cornflower; it now asks for
 *      either flower.
 */

export const generator_1193 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // 1. Prices, in cents to avoid floating point issues
    const prices = [150, 200, 250, 300, 400, 500];
    const cC = getRandomElement(prices);
    let cW = cC;
    while (cW === cC) cW = getRandomElement(prices);

    // 2. A total that both prices divide evenly, so both intercepts are whole numbers
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
    const baseLCM = (cC * cW) / gcd(cC, cW);
    const scaleFactor = Math.ceil(6000 / baseLCM) + getRandomInt(0, 3);
    const totalCents = baseLCM * scaleFactor;
    const money = (cents: number): string => (cents % 100 === 0 ? `${cents / 100}` : (cents / 100).toFixed(2));
    const total = money(totalCents);

    // 3. Intercepts: cornflowers on the x-axis, wallflowers on the y-axis
    const xInt = totalCents / cC;
    const yInt = totalCents / cW;

    const askCornflower = getRandomInt(0, 1) === 0;
    const flower = askCornflower ? 'cornflower' : 'wallflower';
    const otherFlower = askCornflower ? 'wallflower' : 'cornflower';
    const priceCents = askCornflower ? cC : cW;
    const count = askCornflower ? xInt : yInt;
    const axis = askCornflower ? 'x' : 'y';
    const interceptPoint = askCornflower ? `(${xInt}, 0)` : `(0, ${yInt})`;

    // 4. Build SVG graph
    const width = 400;
    const height = 350;
    const margin = { top: 20, right: 40, bottom: 60, left: 70 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;

    const xMax = xInt + Math.ceil(xInt * 0.2);
    const yMax = yInt + Math.ceil(yInt * 0.2);
    const scaleX = (x: number) => margin.left + (x / xMax) * plotWidth;
    const scaleY = (y: number) => margin.top + plotHeight - (y / yMax) * plotHeight;

    let svg = '';
    const stepY = Math.ceil(yMax / 5);
    for (let i = 0; i <= yMax; i += stepY) {
      const y = scaleY(i);
      svg += `<line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="currentColor" stroke-opacity="0.2" stroke-width="1" />`;
      if (i > 0) svg += `<text x="${margin.left - 10}" y="${y + 5}" text-anchor="end" font-size="13" fill="currentColor">${i}</text>`;
    }
    const stepX = Math.ceil(xMax / 5);
    for (let i = 0; i <= xMax; i += stepX) {
      const x = scaleX(i);
      svg += `<line x1="${x}" y1="${margin.top}" x2="${x}" y2="${margin.top + plotHeight}" stroke="currentColor" stroke-opacity="0.2" stroke-width="1" />`;
      if (i > 0) svg += `<text x="${x}" y="${margin.top + plotHeight + 20}" text-anchor="middle" font-size="13" fill="currentColor">${i}</text>`;
    }

    svg += `
        <line x1="${margin.left}" y1="${scaleY(0)}" x2="${width - margin.right}" y2="${scaleY(0)}" stroke="currentColor" stroke-width="2" />
        <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${scaleY(0)}" stroke="currentColor" stroke-width="2" />
        <text x="${margin.left - 10}" y="${scaleY(0) + 5}" text-anchor="end" font-size="13" fill="currentColor">0</text>
        <text x="${margin.left + plotWidth / 2}" y="${height - 15}" text-anchor="middle" font-size="14" fill="currentColor">Number of cornflowers</text>
        <text transform="rotate(-90)" x="${-(margin.top + plotHeight / 2)}" y="20" text-anchor="middle" font-size="14" fill="currentColor">Number of wallflowers</text>
        <line x1="${scaleX(0)}" y1="${scaleY(yInt)}" x2="${scaleX(xInt)}" y2="${scaleY(0)}" stroke="currentColor" stroke-width="3" />
        <circle cx="${scaleX(0)}" cy="${scaleY(yInt)}" r="5" fill="currentColor" />
        <text x="${scaleX(0) + 12}" y="${scaleY(yInt) - 4}" font-size="13" fill="currentColor">(0, ${yInt})</text>
        <circle cx="${scaleX(xInt)}" cy="${scaleY(0)}" r="5" fill="currentColor" />
        <text x="${scaleX(xInt) + 5}" y="${scaleY(0) - 10}" font-size="13" fill="currentColor">(${xInt}, 0)</text>
    `;

    const figure = `
      <div style="width:100%;max-width:460px;margin:0 auto;">
        <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;color:inherit;">${svg}</svg>
      </div>
    `;

    const price = money(priceCents);

    return {
      questionText: `The graph shown models the possible combinations of cornflowers and wallflowers that can be purchased for exactly \\$${total}. What is the price, in dollars, of 1 ${flower}?`,
      figureCode: figure,
      options: [],
      correctAnswer: `${priceCents / 100}`,
      explanation: `The correct answer is ${priceCents / 100}. The $${axis}$-axis of the graph shows the number of ${flower}s. The $${axis}$-intercept of the line is $${interceptPoint}$, so exactly \\$${total} buys ${count} ${flower}s and 0 ${otherFlower}s. The price of 1 ${flower} is therefore the total cost divided by the number of ${flower}s: $\\frac{${total}}{${count}} = ${price}$. The price of 1 ${flower} is \\$${price}.`
    };
  }
};
