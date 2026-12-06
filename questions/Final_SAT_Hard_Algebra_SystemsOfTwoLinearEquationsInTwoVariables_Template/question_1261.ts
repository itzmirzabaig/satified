import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1261
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [No solution from graph, identifying parameter]
 * - Constraints: [a must equal slope]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Two parallel lines]
 *
 * REVIEW FIX:
 * - Wrong choices were mostly fixed numbers (-1, 0, 1) that match no slip, and the
 *   explanation gave no reason for any of them. They are now -m (sign slip), -1/m
 *   (perpendicular slope) and b1 (the y-intercept read as the slope), each with a reason.
 * - Negative choices showed a hyphen ("-3") as plain text; choices are now typeset.
 * - Figure: the "0" tick label sat on the origin, tick labels were tiny, and the axes
 *   had no x and y letters. Rebuilt with readable labels and currentColor lines.
 */

export const generator_1261 = {
  metadata: {
    id: "1261",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const slope = getRandomInt(2, 5);
    // Distinct y-intercepts: b1 > 0 > b2, so the lines are parallel but not the same line.
    // b1 must differ from the slope, since b1 is one of the wrong choices.
    let b1 = getRandomInt(1, 4);
    while (b1 === slope) b1 = getRandomInt(1, 4);
    const b2 = -getRandomInt(1, 6);

    // ── Figure (hand-made SVG) ───────────────────────────────────────────────
    const W = 460, H = 340, P = 36;
    const xMin = -4, xMax = 4;
    const lineVals = [slope * xMin + b1, slope * xMax + b1, slope * xMin + b2, slope * xMax + b2];
    const yStep = (Math.max(...lineVals) - Math.min(...lineVals)) > 40 ? 10 : 5;
    const yMin = Math.floor((Math.min(0, ...lineVals) - 1) / yStep) * yStep;
    const yMax = Math.ceil((Math.max(0, ...lineVals) + 1) / yStep) * yStep;
    const mx = (x: number) => P + (x - xMin) / (xMax - xMin) * (W - 2 * P);
    const my = (y: number) => H - P - (y - yMin) / (yMax - yMin) * (H - 2 * P);
    const f = (n: number) => n.toFixed(1);

    let grid = '';
    for (let x = xMin; x <= xMax; x++) {
      if (x === 0) continue;
      grid += `<line x1="${f(mx(x))}" y1="${P}" x2="${f(mx(x))}" y2="${H - P}" stroke="currentColor" stroke-width="0.4" opacity="0.25"/>`;
      if (x > xMin && x < xMax) {
        grid += `<text x="${f(mx(x))}" y="${f(my(0) + 15)}" text-anchor="middle" font-size="11" fill="currentColor">${x}</text>`;
      }
    }
    for (let y = yMin; y <= yMax; y += yStep) {
      if (y === 0) continue;
      grid += `<line x1="${P}" y1="${f(my(y))}" x2="${W - P}" y2="${f(my(y))}" stroke="currentColor" stroke-width="0.4" opacity="0.25"/>`;
      if (y > yMin && y < yMax) {
        grid += `<text x="${f(mx(0) - 6)}" y="${f(my(y) + 4)}" text-anchor="end" font-size="11" fill="currentColor">${y}</text>`;
      }
    }
    const axes =
      `<line x1="${P}" y1="${f(my(0))}" x2="${W - P}" y2="${f(my(0))}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${f(mx(0))}" y1="${P}" x2="${f(mx(0))}" y2="${H - P}" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${W - P + 8}" y="${f(my(0) + 4)}" font-size="13" font-style="italic" fill="currentColor">x</text>` +
      `<text x="${f(mx(0))}" y="${P - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`;
    const seg = (b: number) =>
      `<line x1="${f(mx(xMin))}" y1="${f(my(slope * xMin + b))}" x2="${f(mx(xMax))}" y2="${f(my(slope * xMax + b))}" stroke="currentColor" stroke-width="2.5"/>`;
    const figureCode =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      grid + axes + seg(b1) + seg(b2) +
      `</svg></div>`;

    // ── Choices ───────────────────────────────────────────────────────────────
    const optionsData = [
      { text: `${slope}`, isCorrect: true, reason: '' },
      { text: `-${slope}`, isCorrect: false, reason: `$-${slope}$ has the opposite sign of the slope of the first line, so a line with slope $-${slope}$ would cross the first line at one point` },
      { text: `-\\frac{1}{${slope}}`, isCorrect: false, reason: `$-\\frac{1}{${slope}}$ is the slope of a line perpendicular to the first line, and perpendicular lines intersect at one point` },
      { text: `${b1}`, isCorrect: false, reason: `$${b1}$ is the $y$-intercept of the first line, not its slope` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const eq1 = `y = ${slope}x + ${b1}`;
    const eq2 = `y = ax - ${-b2}`;

    const explanation = `Choice ${correctOption.letter} is correct. A system of two linear equations has no solution exactly when the two lines are parallel and distinct, that is, when they have the same slope and different $y$-intercepts. The first equation, $${eq1}$, is in slope-intercept form, so its line has slope $${slope}$ and $y$-intercept $${b1}$. The second equation, $${eq2}$, has slope $a$ and $y$-intercept $${b2}$. For the lines to be parallel, their slopes must be equal, so $a = ${slope}$. The $y$-intercepts $${b1}$ and $${b2}$ are different, so the lines are distinct, and the graph shows these two parallel lines that never meet. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The graph of a system of two linear equations is shown, where $a$ is a constant. $$${eq1}$$ $$${eq2}$$ If the system of equations has no solution, what is the value of $a$?`,
      figureCode,
      // Choices are wrapped in $...$ so negative values show a true minus sign
      options: shuffledOptions.map(o => ({ text: `$${o.text}$` })),
      correctAnswer: `$${correctOption.text}$`,
      explanation
    };
  }
};
