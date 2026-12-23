import { getRandomNonZeroInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 797
 * 
 * ANALYSIS:
 * - Skill: Systems of Linear Equations
 * - Format: Graph -> Multiple Choice
 * - Logic: Visual intersection of two lines at (x, y)
 * - Visualization: Requires a coordinate grid showing the intersection clearly.
 */

export const generator_797 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },
  
  // Fixed (Q1268): the stem said "graphed above", no wrong choice had a reason, the explanation
  // did not use the Choice ... is correct format, and two wrong choices were sign flips with
  // random lattice points as filler when they collided. The lines were drawn past the grid
  // (overflow visible), the figure had no axis letters, and every draw had one rising and one
  // falling line. Now the slopes vary (any two different slopes from -3 to 3), the lines are
  // clipped to the grid, and each wrong choice is one real slip: the coordinates swapped, the
  // point where one line crosses the y-axis, or the point where the other line crosses the
  // x-axis, each with a reason naming its values. A redraw loop keeps all four choices distinct.
  generate: (): QuestionData => {
    const pm = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);   // "+ 5" or "- 5" after a term
    const lin = (m: number, k: number): string => {
      const mx = m === 1 ? 'x' : m === -1 ? '-x' : `${m}x`;
      if (k === 0) return mx;
      return k < 0 ? `${mx} - ${-k}` : `${mx} + ${k}`;
    };

    // STEP 1: Intersection point and two lines through it, redrawn until the y-intercept of
    // line A and the x-intercept of line B are nonzero whole numbers on the grid, so every
    // choice is distinct.
    const slopes = [-3, -2, -1, 1, 2, 3];
    let xs = 0, ys = 0, mA = 1, mB = -1, bA = 0, bB = 0, cB = 0;
    for (let guard = 0; guard < 1000; guard++) {
      xs = getRandomNonZeroInt(-5, 5);
      ys = getRandomNonZeroInt(-5, 5);
      mA = getRandomElement(slopes);
      mB = getRandomElement(slopes);
      if (mA === mB || xs === ys) continue;
      bA = ys - mA * xs;                 // y-intercept of line A
      bB = ys - mB * xs;                 // y-intercept of line B
      if (bB % mB !== 0) continue;       // x-intercept of line B must be a whole number
      cB = -bB / mB + 0;                 // x-intercept of line B (+ 0 avoids -0)
      if (bA === 0 || cB === 0 || Math.abs(bA) > 9 || Math.abs(cB) > 9 || Math.abs(bB) > 9) continue;
      break;
    }

    // STEP 2: Options. One slip per wrong choice.
    const fmt = (x: number, y: number) => `$x = ${x}, y = ${y}$`;
    const optionsData = [
      { text: fmt(xs, ys), isCorrect: true, reason: '' },
      { text: fmt(ys, xs), isCorrect: false,
        reason: `${fmt(ys, xs)} swaps the coordinates of the intersection point; the lines intersect at $(${xs}, ${ys})$, so $x = ${xs}$ and $y = ${ys}$` },
      { text: fmt(0, bA), isCorrect: false,
        reason: `${fmt(0, bA)} is the point $(0, ${bA})$, where the line $y = ${lin(mA, bA)}$ crosses the $y$-axis; this point is on only that line, not on both lines` },
      { text: fmt(cB, 0), isCorrect: false,
        reason: `${fmt(cB, 0)} is the point $(${cB}, 0)$, where the line $y = ${lin(mB, bB)}$ crosses the $x$-axis; this point is on only that line, not on both lines` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 3: Figure: unit grid from -10 to 10 on both axes, same scale, currentColor only,
    // both lines clipped to the grid square.
    const lo = -10, hi = 10, u = 18, pad = 26;
    const S = (hi - lo) * u + 2 * pad;
    const X = (x: number) => pad + (x - lo) * u;
    const Y = (y: number) => pad + (hi - y) * u;

    let grid = '';
    for (let t = lo; t <= hi; t++) {
      grid += `<line x1="${X(t)}" y1="${Y(lo)}" x2="${X(t)}" y2="${Y(hi)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
      grid += `<line x1="${X(lo)}" y1="${Y(t)}" x2="${X(hi)}" y2="${Y(t)}" stroke="currentColor" stroke-opacity="0.12" stroke-width="1"/>`;
    }
    // A tick label is left out where either line would run through it.
    const near = (m: number, b: number, ux: number, uy: number) => Math.abs(uy - (m * ux + b)) / Math.sqrt(1 + m * m) < 0.6;
    const clear = (ux: number, uy: number) => !near(mA, bA, ux, uy) && !near(mB, bB, ux, uy);
    let labels = '';
    for (let t = lo + 2; t < hi; t += 2) {
      if (t === 0) continue;
      if (clear(t, -0.6)) labels += `<text x="${X(t)}" y="${Y(0) + 14}" text-anchor="middle" font-size="10" fill="currentColor">${t}</text>`;
      if (clear(-0.6, t)) labels += `<text x="${X(0) - 5}" y="${Y(t) + 3.5}" text-anchor="end" font-size="10" fill="currentColor">${t}</text>`;
    }
    if (clear(-0.5, -0.6)) labels += `<text x="${X(0) - 5}" y="${Y(0) + 14}" text-anchor="end" font-size="10" fill="currentColor">0</text>`;
    labels += `<text x="${X(hi) + 6}" y="${Y(0) + 4}" font-size="13" font-style="italic" fill="currentColor">x</text>`;
    labels += `<text x="${X(0)}" y="${Y(hi) - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`;

    const lineSVG = (m: number, b: number) => {
      const xa = (lo - b) / m, xb = (hi - b) / m;
      const l1 = Math.max(lo, Math.min(xa, xb));
      const l2 = Math.min(hi, Math.max(xa, xb));
      return `<line x1="${X(l1).toFixed(1)}" y1="${Y(m * l1 + b).toFixed(1)}" x2="${X(l2).toFixed(1)}" y2="${Y(m * l2 + b).toFixed(1)}" stroke="currentColor" stroke-width="2.5"/>`;
    };

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${S} ${S}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">` +
      grid +
      `<line x1="${X(lo)}" y1="${Y(0)}" x2="${X(hi)}" y2="${Y(0)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${X(0)}" y1="${Y(lo)}" x2="${X(0)}" y2="${Y(hi)}" stroke="currentColor" stroke-width="1.5"/>` +
      lineSVG(mA, bA) + lineSVG(mB, bB) +
      `<circle cx="${X(xs)}" cy="${Y(ys)}" r="4" fill="currentColor"/>` +
      labels +
      `</svg></div>`;

    // STEP 4: Explanation.
    const explanation =
      `Choice ${correctOption.letter} is correct. The solution to a system of two linear equations is the point that lies on both lines, which is the point where the lines intersect. In the graph, the lines intersect at $(${xs}, ${ys})$. ` +
      `To check, one line crosses the $y$-axis at $(0, ${bA})$ and has a slope of $${mA}$, so its equation is $y = ${lin(mA, bA)}$, and $${mA}(${xs}) ${pm(bA)} = ${ys}$. ` +
      `The other line crosses the $y$-axis at $(0, ${bB})$ and has a slope of $${mB}$, so its equation is $y = ${lin(mB, bB)}$, and $${mB}(${xs}) ${pm(bB)} = ${ys}$. ` +
      `So the solution is $x = ${xs}$ and $y = ${ys}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return Data
    return {
      questionText: `A system of two linear equations is graphed in the $xy$-plane shown. What is the solution $(x, y)$ to the system?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};
