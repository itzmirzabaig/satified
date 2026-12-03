import { getRandomInt, getRandomNonZeroInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1247
 *
 * ORIGINAL ANALYSIS:
 * - Question type: Figure (two intersecting lines) -> Multiple Choice Text
 * - Skill: Systems of two linear equations in two variables (Hard)
 * - Intent: Solve for 3x + 3y by CLEVER ELIMINATION without finding x and y
 *   individually. The two equations are built so subtracting the second from the
 *   first collapses directly to 3x + 3y.
 *
 * MATH (re-derived symbolically over the full random ranges):
 *   Eq1:  a1*x - b1*y = c1        a1 in [5,9],  b1 in [3,8],  c1 in [1,10]
 *   Eq2:  a2*x - b2*y = c2        a2 = a1 - 3,  b2 = b1 + 3,  c2 = c1 - target
 *   Eq1 - Eq2:  (a1-a2)x - (b1-b2)y = c1 - c2
 *             =        3x     -  (-3)y = c1 - c2
 *             =        3x     +   3y   = c1 - c2  = target
 *   The system's determinant is a1*(-b2) - (-b1)*a2 = -3(a1+b1) != 0 for all
 *   draws (a1+b1 >= 8), so the lines always intersect in a unique point and the
 *   question is well posed. target is drawn nonzero so the correct answer is
 *   never 0 (which would collide with the -target distractor). Verified: for all
 *   6000 parameter combinations 3x + 3y = c1 - c2 = target exactly.
 *
 * DISTRACTORS (pairwise-distinct, guarded by a bounded retry + fallback):
 *   - -target            : subtracts in the wrong order (Eq2 - Eq1 = c2 - c1).
 *   - target +/- slip    : correct method, arithmetic slip on the constants.
 */

export const generator_1247 = {
  metadata: {
    id: "1247",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Answer-first: target IS the value of 3x + 3y (= c1 - c2). Nonzero so the
    // correct answer never collides with the -target distractor.
    const target = getRandomNonZeroInt(-10, 10);

    const a1 = getRandomInt(5, 9);
    const a2 = a1 - 3;
    const b1 = getRandomInt(3, 8);
    const b2 = b1 + 3;

    // Review fix: two of the three wrong choices used to be the answer (or its
    // negative) plus a random slip, explained only as "an arithmetic error".
    // All three are now real slips, each with its own reason:
    //   -target    subtracting in the wrong order (c2 - c1)
    //   c1 + c2    adding the right sides instead of subtracting them
    //   3*target   treating c1 - c2 as x + y and multiplying it by 3
    // c1 is redrawn until all four values are distinct (c1 + c2 = 2c1 - target
    // must avoid target, -target and 3*target, i.e. c1 != target, 2*target).
    let c1 = getRandomInt(1, 10);
    while (c1 === target || c1 === 2 * target) c1 = getRandomInt(1, 10);
    const c2 = c1 - target; // makes c1 - c2 = target = 3x + 3y

    const correctAnswer = target;
    const p = (v: number): string => (v < 0 ? `(${v})` : `${v}`);

    const optionsData = [
      { text: correctAnswer.toString(), isCorrect: true, reason: '' },
      { text: (-correctAnswer).toString(), isCorrect: false, reason: `$${-correctAnswer}$ is the result of subtracting the first equation from the second, $${c2} - ${p(c1)} = ${-correctAnswer}$, which gives the value of $-3x - 3y$, not $3x + 3y$` },
      { text: (c1 + c2).toString(), isCorrect: false, reason: `$${c1 + c2}$ is the result of adding the right sides, $${c1} + ${p(c2)} = ${c1 + c2}$, while subtracting the left sides; both sides must be subtracted` },
      { text: (3 * correctAnswer).toString(), isCorrect: false, reason: `$${3 * correctAnswer}$ is the result of treating $${correctAnswer}$ as the value of $x + y$ and multiplying it by $3$; the subtraction already gives $3x + 3y$ directly` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;

    // --- Figure: the two lines intersecting, from live coefficients ----------
    // Solve for the intersection so the drawing window is centered on it and
    // the crossing is always visible. Lines are drawn straight from the
    // question's coefficients, so the figure matches the numbers every draw.
    const det = a1 * -b2 - -b1 * a2;                 // = -3(a1 + b1), always != 0
    const ix = (c1 * -b2 - -b1 * c2) / det;
    const iy = (a1 * c2 - a2 * c1) / det;

    const W = 450, H = 300, P = 40;
    // Integer window centered on the intersection with padding on all sides.
    const pad = 4;
    const xmin = Math.floor(ix) - pad;
    const xmax = Math.ceil(ix) + pad;
    const ymin = Math.floor(iy) - pad;
    const ymax = Math.ceil(iy) + pad;
    const mx = (x: number) => P + ((x - xmin) / (xmax - xmin)) * (W - 2 * P);
    const my = (y: number) => H - P - ((y - ymin) / (ymax - ymin)) * (H - 2 * P);

    // Grid + numbered ticks (skip 0; drawn as the heavy axes instead).
    let grid = '';
    for (let x = xmin + 1; x <= xmax - 1; x++) {
      grid += `<line x1="${mx(x).toFixed(1)}" y1="${P}" x2="${mx(x).toFixed(1)}" y2="${H - P}" stroke="currentColor" stroke-width="0.4" stroke-dasharray="2,3" opacity="0.35"/>`;
      if (x !== 0) grid += `<text x="${mx(x).toFixed(1)}" y="${(my(0) + 13).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.8">${x}</text>`;
    }
    for (let y = ymin + 1; y <= ymax - 1; y++) {
      grid += `<line x1="${P}" y1="${my(y).toFixed(1)}" x2="${W - P}" y2="${my(y).toFixed(1)}" stroke="currentColor" stroke-width="0.4" stroke-dasharray="2,3" opacity="0.35"/>`;
      if (y !== 0) grid += `<text x="${(mx(0) - 6).toFixed(1)}" y="${(my(y) + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="currentColor" opacity="0.8">${y}</text>`;
    }

    // Axes (only when 0 is inside the window; it always is here, but guard anyway).
    let axes = '';
    if (ymin <= 0 && ymax >= 0) axes += `<line x1="${P}" y1="${my(0).toFixed(1)}" x2="${W - P}" y2="${my(0).toFixed(1)}" stroke="currentColor" stroke-width="1.5"/>`;
    if (xmin <= 0 && xmax >= 0) axes += `<line x1="${mx(0).toFixed(1)}" y1="${P}" x2="${mx(0).toFixed(1)}" y2="${H - P}" stroke="currentColor" stroke-width="1.5"/>`;

    // A line "A*x - B*y = C" as the segment across the window: y = (A*x - C)/B.
    const lineSeg = (A: number, B: number, C: number, color: string) => {
      const y0 = (A * xmin - C) / B;
      const y1 = (A * xmax - C) / B;
      return `<line x1="${mx(xmin).toFixed(1)}" y1="${my(y0).toFixed(1)}" x2="${mx(xmax).toFixed(1)}" y2="${my(y1).toFixed(1)}" stroke="${color}" stroke-width="2.5"/>`;
    };
    const line1 = lineSeg(a1, b1, c1, '#3b82f6');
    const line2 = lineSeg(a2, b2, c2, '#ef4444');

    // Intersection marker.
    const dot = `<circle cx="${mx(ix).toFixed(1)}" cy="${my(iy).toFixed(1)}" r="4" fill="currentColor"/>`;

    const figureCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="transparent"/>${grid}${axes}${line1}${line2}${dot}</svg></div>`;

    // --- Explanation: reasons keyed to each shuffled option ------------------
    const distractorNotes = shuffledOptions
      .filter(o => !o.isCorrect)
      .map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`)
      .join(' ');

    return {
      questionText: `The graph shows the two lines in the system of equations $${a1}x - ${b1}y = ${c1}$ and $${a2}x - ${b2}y = ${c2}$. If $(x, y)$ is the solution to this system, what is the value of $3x + 3y$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer.toString(),
      // Review fix: "x and y" were plain text and the right side always printed
      // parentheses, as in 7 - (3).
      explanation: `Choice ${correctLetter} is correct. Instead of solving for $x$ and $y$ separately, subtract the second equation from the first: $(${a1}x - ${b1}y) - (${a2}x - ${b2}y) = ${c1} - ${p(c2)}$. On the left side, $${a1}x - ${a2}x = 3x$ and $-${b1}y + ${b2}y = 3y$, so the left side simplifies to $3x + 3y$. The right side is $${c1} - ${p(c2)} = ${correctAnswer}$. Therefore, $3x + 3y = ${correctAnswer}$. ${distractorNotes}`
    };
  }
};
