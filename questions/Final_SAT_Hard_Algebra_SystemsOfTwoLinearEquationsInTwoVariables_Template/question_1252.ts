import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1252
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 6, intercepts: 18 and 22]
 * - Difficulty factors: [No solution from graph, identify second equation]
 * - Distractor patterns: [Same intercept, wrong slope, wrong form]
 * - Constraints: [Correct option must have same slope, different intercept]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Two parallel lines]
 *
 * REVIEW FIX (site question 776):
 * - The stem said one equation "is given" without saying it is shown as a
 *   graph.
 * - The graph labelled only (0, b1), and the y gridlines were 5 or 10 apart,
 *   so the slope could not be read exactly. A second point (2, b1 + 2m) is now
 *   marked and labelled.
 * - Two wrong choices (-2m x + y = 2b1 and -2m x + y = b1) matched no real
 *   slip and shared one vague reason. They are now the sign slip
 *   (m x + y = b2, slope -m) and the swapped coefficients slip
 *   (-x + m y = b2, slope 1/m), each with a reason naming its slope.
 * - "y-intercept" was plain text in the explanation; the explanation now shows
 *   how the slope and intercept are read from the graph.
 */

export const generator_1252 = {
  metadata: {
    id: "1252",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const slope = getRandomInt(3, 8);
    const b1 = getRandomInt(10, 25);
    const b2 = b1 + getRandomInt(3, 8);
    const x2 = 2;
    const y2 = slope * x2 + b1;

    // Viewing window: x from -5 to 5, y from 0 up past the second marked point.
    const xMin = -5;
    const xMax = 5;
    const yMin = 0;
    const yMax = Math.ceil((b1 + 3 * slope) / 5) * 5;
    const yStep = yMax <= 30 ? 5 : 10;

    const W = 400, H = 300, P = 40;
    const mx = (x: number): number => P + (x - xMin) / (xMax - xMin) * (W - 2 * P);
    const my = (y: number): number => H - P - (y - yMin) / (yMax - yMin) * (H - 2 * P);
    const baseY = my(0);

    let grid = '';
    for (let x = xMin; x <= xMax; x++) {
      if (x !== 0) {
        grid += `<line x1="${mx(x).toFixed(1)}" y1="${P}" x2="${mx(x).toFixed(1)}" y2="${H - P}" stroke="currentColor" stroke-width="0.3" stroke-dasharray="2,3" opacity="0.4"/>`;
        grid += `<text x="${mx(x).toFixed(1)}" y="${(baseY + 14).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor">${x}</text>`;
      }
    }
    for (let y = yStep; y <= yMax; y += yStep) {
      grid += `<line x1="${P}" y1="${my(y).toFixed(1)}" x2="${W - P}" y2="${my(y).toFixed(1)}" stroke="currentColor" stroke-width="0.3" stroke-dasharray="2,3" opacity="0.4"/>`;
      grid += `<text x="${(mx(0) - 8).toFixed(1)}" y="${(my(y) + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="currentColor">${y}</text>`;
    }
    grid += `<text x="${(mx(0) - 8).toFixed(1)}" y="${(baseY + 14).toFixed(1)}" text-anchor="end" font-size="9" fill="currentColor">0</text>`;
    const axes =
      `<line x1="${P}" y1="${baseY.toFixed(1)}" x2="${W - P}" y2="${baseY.toFixed(1)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${mx(0).toFixed(1)}" y1="${P}" x2="${mx(0).toFixed(1)}" y2="${H - P}" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${W - P + 8}" y="${(baseY + 4).toFixed(1)}" font-size="11" font-style="italic" fill="currentColor">x</text>` +
      `<text x="${(mx(0) + 4).toFixed(1)}" y="${P - 6}" font-size="11" font-style="italic" fill="currentColor">y</text>`;

    // The given line y = slope*x + b1, clipped to the window.
    const xLeft = Math.max(xMin, (yMin - b1) / slope);
    const xRight = Math.min(xMax, (yMax - b1) / slope);
    const line = `<line x1="${mx(xLeft).toFixed(1)}" y1="${my(slope * xLeft + b1).toFixed(1)}" x2="${mx(xRight).toFixed(1)}" y2="${my(slope * xRight + b1).toFixed(1)}" stroke="#3b82f6" stroke-width="2.5"/>`;

    // Two labelled points on the line: the y-intercept and (2, y2).
    const pts =
      `<circle cx="${mx(0).toFixed(1)}" cy="${my(b1).toFixed(1)}" r="3.5" fill="#3b82f6"/>` +
      `<text x="${(mx(0) + 8).toFixed(1)}" y="${(my(b1) + 12).toFixed(1)}" font-size="10" fill="currentColor">(0, ${b1})</text>` +
      `<circle cx="${mx(x2).toFixed(1)}" cy="${my(y2).toFixed(1)}" r="3.5" fill="#3b82f6"/>` +
      `<text x="${(mx(x2) + 8).toFixed(1)}" y="${(my(y2) + 12).toFixed(1)}" font-size="10" fill="currentColor">(${x2}, ${y2})</text>`;

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="transparent"/>${grid}${axes}${line}${pts}</svg></div>`;

    const optSame = `-${slope}x + y = ${b1}`;
    const optCorrect = `-${slope}x + y = ${b2}`;
    const optSign = `${slope}x + y = ${b2}`;
    const optSwap = `-x + ${slope}y = ${b2}`;
    const gcd = (p: number, q: number): number => (q === 0 ? p : gcd(q, p % q));
    const gS = gcd(b2, slope);
    const swapInt = slope / gS === 1 ? `${b2 / gS}` : `\\frac{${b2 / gS}}{${slope / gS}}`;

    const optionsData = [
      { text: optSame, isCorrect: false, reason: `$${optSame}$ is the given line itself, $y = ${slope}x + ${b1}$, so the system would have infinitely many solutions` },
      { text: optCorrect, isCorrect: true, reason: '' },
      { text: optSign, isCorrect: false, reason: `$${optSign}$ is $y = -${slope}x + ${b2}$, which has slope $-${slope}$; this comes from not changing the sign of $${slope}x$ when moving it to the left side, and since the slopes differ, the system would have exactly one solution` },
      { text: optSwap, isCorrect: false, reason: `$${optSwap}$ is $y = \\frac{1}{${slope}}x + ${swapInt}$, which has slope $\\frac{1}{${slope}}$; this comes from swapping the coefficients of $x$ and $y$, and since the slopes differ, the system would have exactly one solution` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The graph shows one of the two equations in a system of linear equations. The system has no solution. Which equation could be the second equation in the system?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: optCorrect,
      explanation: `Choice ${correctOption.letter} is correct. The graphed line passes through $(0, ${b1})$ and $(${x2}, ${y2})$, so its slope is $\\frac{${y2} - ${b1}}{${x2}} = \\frac{${y2 - b1}}{${x2}} = ${slope}$ and its $y$-intercept is $${b1}$. Its equation is $y = ${slope}x + ${b1}$, or $${optSame}$. A system of two linear equations has no solution when the lines are parallel and distinct, which means the second line must have slope $${slope}$ and a $y$-intercept other than $${b1}$. Subtracting $${slope}x$ from both sides of $y = ${slope}x + ${b2}$ gives $${optCorrect}$, a line with slope $${slope}$ and $y$-intercept $${b2}$, so it is parallel to the graphed line and distinct from it. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
