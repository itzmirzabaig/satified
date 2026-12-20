import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 739
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [system cost: 100, game cost: 25 per game, points: (0,100), (1,125)]
 * - Difficulty factors: [Interpreting slope in context]
 * - Distractor patterns: [B = y-intercept interpretation, C = wrong cost, D = wrong cost]
 * - Constraints: [Must have Mafs figure]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Mafs graph with line and points]
 *
 * FIXED (figure showed only two dots — no graph, same class as Q602/Q611):
 * the figure drew axes plus two points and never the line, but the stem
 * says "the graph of the function" and the explanation cites points on it.
 * Now draws the line y = fixedCost + perItemCost*x across x in [0, 5] with
 * the two marked points ON it. The x-axis sits at the plot bottom (y = 0 is
 * below the cost window — standard for cost graphs). Question logic untouched.
 */

export const generator_739 = {
  metadata: {
    id: "739",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values
    // Fixed cost (y-intercept): 80-150
    const fixedCost = getRandomInt(80, 150);
    // Cost per item (slope): 15-40
    const perItemCost = getRandomInt(15, 40);
    // Show range up to 5 items
    const maxItems = 5;
    const secondCost = fixedCost + perItemCost;

    // FIXED (Q1210): it always asked for the slope. Now it asks for the slope
    // or the y-intercept, so the asked-for thing changes between draws.
    const ask: 'slope' | 'yint' = Math.random() < 0.5 ? 'slope' : 'yint';

    // STEP 2: Figure.
    // FIXED (Q1210): the y-axis started near the fixed cost (a hidden break),
    // ticks fell every 25 while the costs were random, so the two marked points
    // could not be read from the graph (the explanation quoted values the
    // student had no way to see), and the line was a fixed blue. Now the
    // y-axis starts at 0 and is drawn to scale, both marked points carry their
    // coordinates, the axes are labeled x and y, and everything is currentColor.
    const W = 460, H = 320, L = 52, R = 24, T = 20, B = 36;
    const xMax = maxItems + 0.5;
    const yTop = Math.ceil((fixedCost + perItemCost * maxItems + 10) / 50) * 50;
    const X = (x: number) => L + (x / xMax) * (W - L - R);
    const Y = (y: number) => H - B - (y / yTop) * (H - T - B);
    const f = (x: number) => fixedCost + perItemCost * x;

    let grid = '';
    for (let y = 50; y <= yTop; y += 50) {
      grid += `<line x1="${X(0)}" y1="${Y(y)}" x2="${X(xMax)}" y2="${Y(y)}" stroke="currentColor" stroke-width="0.5" opacity="0.25"/>`;
      grid += `<text x="${X(0) - 7}" y="${Y(y) + 4}" text-anchor="end" font-size="12" fill="currentColor">${y}</text>`;
    }
    for (let x = 1; x <= maxItems; x++) {
      grid += `<line x1="${X(x)}" y1="${Y(0)}" x2="${X(x)}" y2="${Y(yTop)}" stroke="currentColor" stroke-width="0.5" opacity="0.25"/>`;
      grid += `<text x="${X(x)}" y="${Y(0) + 16}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`;
    }
    grid += `<text x="${X(0) - 7}" y="${Y(0) + 16}" text-anchor="end" font-size="12" fill="currentColor">0</text>`;

    const axes =
      `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(xMax)}" y2="${Y(0)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(yTop)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${X(xMax) + 6}" y="${Y(0) + 4}" font-size="14" font-style="italic" fill="currentColor">x</text>` +
      `<text x="${X(0) - 4}" y="${Y(yTop) - 6}" font-size="14" font-style="italic" fill="currentColor">y</text>`;

    const lineSvg = `<line x1="${X(0)}" y1="${Y(f(0))}" x2="${X(maxItems)}" y2="${Y(f(maxItems))}" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>`;

    // Labels sit below and to the right of each point, away from the rising line.
    const dot = (x: number, y: number) =>
      `<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="currentColor"/>` +
      `<text x="${X(x) + 7}" y="${Y(y) + 17}" text-anchor="start" font-size="12" fill="currentColor">(${x}, ${y})</text>`;

    const mafsCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A line through the points (0, ${fixedCost}) and (1, ${secondCost})">` +
      grid + axes + lineSvg + dot(0, fixedCost) + dot(1, secondCost) + `</svg></div>`;

    // STEP 3: Create options
    // Note: perItemCost (15-40) and fixedCost (80-150) are disjoint ranges,
    // so no two options can ever collide.
    // FIXED (Q1210): reasons named no values and used "per-game"; now each
    // reason names its dollar value and the slip behind it.
    const gameP = `Each game costs \\$${perItemCost}.`;
    const gameF = `Each game costs \\$${fixedCost}.`;
    const sysP = `The video game system costs \\$${perItemCost}.`;
    const sysF = `The video game system costs \\$${fixedCost}.`;
    const optionsData = ask === 'slope'
      ? [
          { text: gameP, isCorrect: true, reason: '' },
          { text: sysF, isCorrect: false, reason: `\\$${fixedCost} is the $y$-intercept, the total cost when $x = 0$, so it describes the starting cost rather than the slope` },
          { text: sysP, isCorrect: false, reason: `\\$${perItemCost} is the slope, but the slope is the increase in total cost for each additional game, not the cost of the system` },
          { text: gameF, isCorrect: false, reason: `\\$${fixedCost} is the $y$-intercept, the total cost when no games are bought, not the increase in cost for each game` }
        ]
      : [
          { text: sysF, isCorrect: true, reason: '' },
          { text: gameP, isCorrect: false, reason: `\\$${perItemCost} is the slope, the cost of each additional game, but the question asks about the $y$-intercept` },
          { text: sysP, isCorrect: false, reason: `\\$${perItemCost} is the slope of the graph, not the total cost when $x = 0$` },
          { text: gameF, isCorrect: false, reason: `\\$${fixedCost} is the $y$-intercept, but when $x = 0$ no games are bought, so \\$${fixedCost} is the cost of the system, not of each game` }
        ];

    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // FIXED (Q1210): the subtraction "(151 - 122 = 29)" sat outside math and
    // the solution was one sentence; now the steps are typeset sentences.
    const solution = ask === 'slope'
      ? `The graph passes through the points $(0, ${fixedCost})$ and $(1, ${secondCost})$, so as $x$ increases by $1$, from $0$ to $1$, $y$ increases by $${secondCost} - ${fixedCost} = ${perItemCost}$. This means the slope of the graph is $${perItemCost}$. The slope is the change in the total cost $y$ for each increase of $1$ in the number of games $x$, so the total cost goes up by \\$${perItemCost} for each game. Therefore, each game costs \\$${perItemCost}.`
      : `The $y$-intercept is the point where the graph crosses the $y$-axis, which is $(0, ${fixedCost})$. At this point $x = 0$, so no games are bought and the total cost of \\$${fixedCost} is the cost of the video game system alone. Therefore, the video game system costs \\$${fixedCost}.`;

    // STEP 5: Return question data
    return {
      questionText: `The graph of the function $f$, where $y = f(x)$, gives the total cost $y$, in dollars, for a certain video game system and $x$ games. What is the best interpretation of the ${ask === 'slope' ? 'slope' : '$y$-intercept'} of the graph in this context?`,
      figureCode: mafsCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
