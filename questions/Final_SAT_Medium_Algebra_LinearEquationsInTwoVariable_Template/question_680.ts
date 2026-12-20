import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 680
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [intercepts: (0,35), (90,0), slope: -7/18]
 * - Difficulty factors: [Finding equation from intercepts]
 * - Distractor patterns: [A/C: slope-intercept wrong values, B: correct, D: swapped coefficients]
 * - Constraints: [Clean integer coefficients in standard form]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Mafs line plot with intercepts]
 */

export const generator_680 = {
  metadata: {
    id: "680",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Pick a context, then the coefficients of Ax + By = C.
    // Before this fix every draw was the same T-shirt/sweatshirt story with
    // both prices drawn from 5 to 20, so a T-shirt could cost four times as
    // much as a sweatshirt. Now the story changes, each item has a realistic
    // price range, and either item can be on the x-axis. The two ranges never
    // overlap, so A !== B always and the swapped choice is a different line.
    const contexts = [
      { cheap: 'T-shirts', pricey: 'sweatshirts', cheapRange: [6, 12], priceyRange: [15, 25],
        buyer: 'a student council can purchase for a school fundraiser' },
      { cheap: 'student tickets', pricey: 'adult tickets', cheapRange: [5, 10], priceyRange: [12, 20],
        buyer: 'a school can buy for a museum field trip' },
      { cheap: 'small plants', pricey: 'large plants', cheapRange: [5, 9], priceyRange: [12, 24],
        buyer: 'a community garden can buy with its spring budget' },
      { cheap: 'paperback books', pricey: 'hardcover books', cheapRange: [6, 11], priceyRange: [15, 25],
        buyer: 'a library can buy for its new reading room' }
    ];
    const ctx = getRandomElement(contexts);
    const cheapOnX = Math.random() < 0.5;
    const xItem = cheapOnX ? ctx.cheap : ctx.pricey;
    const yItem = cheapOnX ? ctx.pricey : ctx.cheap;
    const xRange = cheapOnX ? ctx.cheapRange : ctx.priceyRange;
    const yRange = cheapOnX ? ctx.priceyRange : ctx.cheapRange;
    const A = getRandomInt(xRange[0], xRange[1]);
    const B = getRandomInt(yRange[0], yRange[1]);
    const k = getRandomInt(3, 6);
    const C = A * B * k;
    // C can pass 1,000, which needs a comma ({,} inside math).
    const Cm = C.toLocaleString('en-US').replace(/,/g, '{,}');
    const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

    // Intercepts are clean integers: yInt = C/B = A*k, xInt = C/A = B*k.
    const yInt = A * k; // y-intercept (0, yInt)
    const xInt = B * k; // x-intercept (xInt, 0)

    // STEP 2: Build a plain-SVG line graph through the two intercepts.
    // The drawn line and marked points MUST match yInt and xInt for every draw.
    const W = 450, H = 260;
    const M = { top: 20, right: 24, bottom: 40, left: 52 };
    const gW = W - M.left - M.right;
    const gH = H - M.top - M.bottom;
    // Data domain: origin to just past each intercept so both points sit inside.
    const xMax = Math.ceil((xInt * 1.15) / 10) * 10;
    const yMax = Math.ceil((yInt * 1.15) / 10) * 10;
    const sx = (x: number) => M.left + (x / xMax) * gW;
    const sy = (y: number) => M.top + gH - (y / yMax) * gH;

    // Gridlines + numeric labels (5 divisions each axis, rounded to integers).
    let grid = '';
    for (let i = 0; i <= 5; i++) {
      const yv = Math.round((yMax / 5) * i);
      const yp = sy(yv);
      grid += `<line x1="${M.left}" y1="${yp}" x2="${W - M.right}" y2="${yp}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      grid += `<text x="${M.left - 8}" y="${yp + 4}" text-anchor="end" font-size="11" fill="currentColor">${yv}</text>`;
      const xv = Math.round((xMax / 5) * i);
      const xp = sx(xv);
      grid += `<line x1="${xp}" y1="${M.top}" x2="${xp}" y2="${H - M.bottom}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      grid += `<text x="${xp}" y="${H - M.bottom + 16}" text-anchor="middle" font-size="11" fill="currentColor">${xv}</text>`;
    }

    const p1x = sx(0), p1y = sy(yInt);   // (0, yInt)
    const p2x = sx(xInt), p2y = sy(0);   // (xInt, 0)

    const figureCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">`
      + grid
      + `<line x1="${M.left}" y1="${M.top}" x2="${M.left}" y2="${H - M.bottom}" stroke="currentColor" stroke-width="1.5"/>`
      + `<line x1="${M.left}" y1="${H - M.bottom}" x2="${W - M.right}" y2="${H - M.bottom}" stroke="currentColor" stroke-width="1.5"/>`
      + `<line x1="${p1x}" y1="${p1y}" x2="${p2x}" y2="${p2y}" stroke="#3b82f6" stroke-width="3"/>`
      + `<circle cx="${p1x}" cy="${p1y}" r="5" fill="#3b82f6" stroke="white" stroke-width="2"/>`
      + `<circle cx="${p2x}" cy="${p2y}" r="5" fill="#3b82f6" stroke="white" stroke-width="2"/>`
      + `<text x="${p1x + 8}" y="${p1y - 6}" font-size="11" fill="currentColor">(0, ${yInt})</text>`
      + `<text x="${p2x}" y="${p2y - 10}" text-anchor="middle" font-size="11" fill="currentColor">(${xInt}, 0)</text>`
      + `<text x="${W - M.right}" y="${H - M.bottom + 30}" text-anchor="end" font-size="11" font-weight="bold" fill="currentColor">${cap(xItem)} (x)</text>`
      + `<text transform="rotate(-90, 14, ${M.top + gH / 2})" x="14" y="${M.top + gH / 2}" text-anchor="middle" font-size="11" font-weight="bold" fill="currentColor">${cap(yItem)} (y)</text>`
      + `</svg></div>`;

    // STEP 3: Options. Before this fix no wrong choice had a reason, the
    // explanation ended with one vague sentence for all three, and C over
    // 1,000 had no comma. Each wrong choice is now a named slip with a reason.
    const optionsData = [
      { text: `$${A}x + ${B}y = ${Cm}$`, isCorrect: true, reason: '' },
      { text: `$${B}x + ${A}y = ${Cm}$`, isCorrect: false,
        // pairs the larger coefficient with the larger intercept
        reason: `$${B}x + ${A}y = ${Cm}$ pairs each coefficient with the wrong intercept, so its $x$-intercept is $(${yInt}, 0)$ and its $y$-intercept is $(0, ${xInt})$, which switches the two intercepts in the graph` },
      { text: `$${A}x - ${B}y = ${Cm}$`, isCorrect: false,
        // writes a minus sign because the line slopes downward
        reason: `$${A}x - ${B}y = ${Cm}$ comes from writing a minus sign for the downward slope, but its $y$-intercept is $(0, -${yInt})$, so its graph rises through $(${xInt}, 0)$ instead of passing through $(0, ${yInt})$` },
      { text: `$${B}x - ${A}y = ${Cm}$`, isCorrect: false,
        // makes both slips
        reason: `$${B}x - ${A}y = ${Cm}$ switches the coefficients and also uses a minus sign, so its intercepts are $(${yInt}, 0)$ and $(0, -${xInt})$, and neither point is on the graph` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The graph models the relationship between the number of ${xItem}, $x$, and the number of ${yItem}, $y$, that ${ctx.buyer}. Which equation could represent this relationship?`,
      figureCode: figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The graph passes through the $y$-intercept $(0, ${yInt})$ and the $x$-intercept $(${xInt}, 0)$, so an equation of the line must be true for both points. Substituting $(0, ${yInt})$ into $${A}x + ${B}y = ${Cm}$ gives $${B}(${yInt}) = ${Cm}$, which is true. Substituting $(${xInt}, 0)$ gives $${A}(${xInt}) = ${Cm}$, which is also true. Since both intercepts satisfy the equation, it represents the relationship shown in the graph. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};