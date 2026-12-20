import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 689
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x-intercept: 60, y-intercept: 40, slope: -2/3]
 * - Difficulty factors: [Finding equation from intercepts]
 * - Distractor patterns: [A/C: slope-intercept wrong values, B: correct, D: swapped coefficients]
 * - Constraints: [Clean integer intercepts]
 * - Question type: [Figure->Multiple Choice Text]
 * - Figure generation: [Line plot with intercept points]
 */

export const generator_689 = {
  metadata: {
    id: "689",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Pick a context, then the coefficients of Ax + By = C.
    // Before this fix every draw was the same stock story with both prices
    // drawn from 2 to 15. Now there are three stories, each item has its own
    // price range, and either item can be on the x-axis. The two ranges in a
    // story never overlap, so A !== B and the swapped choice is a different line.
    // C = A * B * k keeps both intercepts whole numbers.
    const contexts = [
      { cheap: 'shares of stock in Company A', pricey: 'shares of stock in Company B',
        cheapRange: [3, 7], priceyRange: [9, 15], buyer: 'an investor can buy with a fixed amount of money' },
      { cheap: 'bags of mulch', pricey: 'bags of crushed stone',
        cheapRange: [3, 6], priceyRange: [8, 14], buyer: 'a landscaper can buy with a fixed budget' },
      { cheap: 'pounds of peanuts', pricey: 'pounds of cashews',
        cheapRange: [2, 5], priceyRange: [9, 14], buyer: 'a snack shop can buy with a fixed budget' }
    ];
    const ctx = getRandomElement(contexts);
    const cheapOnX = Math.random() < 0.5;
    const xItem = cheapOnX ? ctx.cheap : ctx.pricey;
    const yItem = cheapOnX ? ctx.pricey : ctx.cheap;
    const xRange = cheapOnX ? ctx.cheapRange : ctx.priceyRange;
    const yRange = cheapOnX ? ctx.priceyRange : ctx.cheapRange;
    // Redraw if an intercept equals a coefficient (A * k === B or B * k === A):
    // then the "intercepts as coefficients" choice would share an intercept
    // with the graph and its reason would be false.
    let A = 0, B = 0, k = 0, guard = 0;
    do {
      A = getRandomInt(xRange[0], xRange[1]);
      B = getRandomInt(yRange[0], yRange[1]);
      k = getRandomInt(2, 6);
    } while ((A * k === B || B * k === A) && guard++ < 100);
    if (A * k === B || B * k === A) { A = xRange[0]; B = yRange[1]; k = 2; if (A * k === B || B * k === A) k = 3; }
    const C = A * B * k; // ensures clean intercepts
    // C stays under 1,000 here, but format it with {,} in case ranges change.
    const Cm = C.toLocaleString('en-US').replace(/,/g, '{,}');

    const xInt = C / A; // = B * k, integer
    const yInt = C / B; // = A * k, integer

    // STEP 2: Build a compact SVG line graph. The drawn line passes through
    // BOTH intercepts (0, yInt) and (xInt, 0), matching the question's numbers
    // for every draw. Axes auto-scale to contain the data.
    const W = 460, H = 300, P = 46;
    const xMin = -xInt * 0.18, xMax = xInt * 1.18;
    const yMin = -yInt * 0.18, yMax = yInt * 1.18;
    const mx = (x: number) => P + ((x - xMin) / (xMax - xMin)) * (W - 2 * P);
    const my = (y: number) => H - P - ((y - yMin) / (yMax - yMin)) * (H - 2 * P);
    const x0 = mx(0), y0 = my(0);

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">`
      // axes
      + `<line x1="${P}" y1="${y0}" x2="${W - P}" y2="${y0}" stroke="currentColor" stroke-width="1.5"/>`
      + `<line x1="${x0}" y1="${P}" x2="${x0}" y2="${H - P}" stroke="currentColor" stroke-width="1.5"/>`
      // axis arrows / labels
      + `<text x="${W - P + 10}" y="${y0 + 4}" text-anchor="middle" font-size="12" fill="currentColor">x</text>`
      + `<text x="${x0}" y="${P - 12}" text-anchor="middle" font-size="12" fill="currentColor">y</text>`
      // x-intercept tick + label
      + `<line x1="${mx(xInt)}" y1="${y0 - 4}" x2="${mx(xInt)}" y2="${y0 + 4}" stroke="currentColor" stroke-width="1"/>`
      + `<text x="${mx(xInt)}" y="${y0 + 18}" text-anchor="middle" font-size="11" fill="currentColor">${xInt}</text>`
      // y-intercept tick + label
      + `<line x1="${x0 - 4}" y1="${my(yInt)}" x2="${x0 + 4}" y2="${my(yInt)}" stroke="currentColor" stroke-width="1"/>`
      + `<text x="${x0 - 10}" y="${my(yInt) + 4}" text-anchor="end" font-size="11" fill="currentColor">${yInt}</text>`
      // the line through both intercepts
      + `<line x1="${mx(0)}" y1="${my(yInt)}" x2="${mx(xInt)}" y2="${my(0)}" stroke="#3b82f6" stroke-width="2.5"/>`
      // intercept points
      + `<circle cx="${mx(0)}" cy="${my(yInt)}" r="4.5" fill="#3b82f6" stroke="white" stroke-width="1.5"/>`
      + `<circle cx="${mx(xInt)}" cy="${my(0)}" r="4.5" fill="#3b82f6" stroke="white" stroke-width="1.5"/>`
      + `</svg></div>`;

    // STEP 3: Options. Before this fix two wrong choices were y = Ax + B and
    // y = Bx + A, which no real slip produces, no wrong choice had its own
    // reason, x and y were outside math in the stem and explanation, and the
    // explanation did not use the Choice ... is incorrect because format.
    const optionsData = [
      { text: `$${A}x + ${B}y = ${Cm}$`, isCorrect: true, reason: '' },
      { text: `$${B}x + ${A}y = ${Cm}$`, isCorrect: false,
        // matches each coefficient with the wrong variable
        reason: `$${B}x + ${A}y = ${Cm}$ pairs each coefficient with the wrong variable, so its $x$-intercept is $(${yInt}, 0)$ and its $y$-intercept is $(0, ${xInt})$, which switches the two intercepts in the graph` },
      { text: `$${A}x - ${B}y = ${Cm}$`, isCorrect: false,
        // writes a minus sign because the line slopes downward
        reason: `$${A}x - ${B}y = ${Cm}$ comes from writing a minus sign for the downward slope, but its $y$-intercept is $(0, -${yInt})$, so its graph rises through $(${xInt}, 0)$ instead of passing through $(0, ${yInt})$` },
      { text: `$${xInt}x + ${yInt}y = ${Cm}$`, isCorrect: false,
        // uses the intercepts themselves as the coefficients
        reason: `$${xInt}x + ${yInt}y = ${Cm}$ uses the intercepts as the coefficients, but then its $x$-intercept is $(${A}, 0)$ and its $y$-intercept is $(0, ${B})$, not the intercepts in the graph` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The graph shows the relationship between the number of ${xItem}, $x$, and the number of ${yItem}, $y$, that ${ctx.buyer}. Which equation could represent this relationship?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The graph passes through the $y$-intercept $(0, ${yInt})$ and the $x$-intercept $(${xInt}, 0)$, so an equation of the line must be true for both points. Substituting $x = 0$ into $${A}x + ${B}y = ${Cm}$ gives $${B}y = ${Cm}$, so $y = ${yInt}$. Substituting $y = 0$ gives $${A}x = ${Cm}$, so $x = ${xInt}$. Both intercepts match the graph, so this equation represents the relationship. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
